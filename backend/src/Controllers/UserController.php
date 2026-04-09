<?php

namespace App\Controllers;

use App\Models\User;
use App\Utils\Response;
use App\Utils\Validator;
use App\Middleware\AuthMiddleware;
use App\Config\Database;
use PDO;

class UserController
{
    private User $userModel;
    private PDO $db;
    
    public function __construct()
    {
        $this->userModel = new User();
        $this->db = Database::getConnection();
    }
    
    public function getProfile(): void
    {
        $userData = AuthMiddleware::authenticate();
        $userId = $userData['id'];

        $stmt = $this->db->prepare("SELECT id, email, first_name, last_name, phone, role, preferred_language, created_at FROM users WHERE id = ?");
        $stmt->execute([$userId]);
        $user = $stmt->fetch();

        if (!$user) {
            Response::error('User not found', [], 404);
        }

        $profileData = $user;

        // If welder, fetch extended profile
        if ($user['role'] === 'welder') {
            $stmt = $this->db->prepare("SELECT business_name, bio, years_of_experience, hourly_rate, address_line1, city, province, postal_code, is_mobile FROM welder_profiles WHERE user_id = ?");
            $stmt->execute([$userId]);
            $welderProfile = $stmt->fetch();
            
            if ($welderProfile) {
                // Merge data
                $profileData = array_merge($profileData, $welderProfile);
            }
        }

        Response::success(['profile' => $profileData], 'Profile retrieved successfully');
    }

    public function updateProfile(): void
    {
        $userData = AuthMiddleware::authenticate();
        $userId = $userData['id'];
        
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input) {
            Response::error('Invalid input');
        }

        // Base user update
        $firstName = Validator::sanitize($input['first_name'] ?? '');
        $lastName = Validator::sanitize($input['last_name'] ?? '');
        $phone = Validator::sanitize($input['phone'] ?? '');

        if (!$firstName || !$lastName) {
            Response::error('First name and last name are required');
        }

        try {
            $this->db->beginTransaction();

            $stmt = $this->db->prepare("UPDATE users SET first_name = ?, last_name = ?, phone = ? WHERE id = ?");
            $stmt->execute([$firstName, $lastName, $phone, $userId]);

            if ($userData['role'] === 'welder') {
                $businessName = Validator::sanitize($input['business_name'] ?? '');
                $bio = Validator::sanitize($input['bio'] ?? '');
                $yoe = (int)($input['years_of_experience'] ?? 0);
                $rate = (float)($input['hourly_rate'] ?? 0);
                $address = Validator::sanitize($input['address_line1'] ?? '');
                $city = Validator::sanitize($input['city'] ?? '');
                $province = Validator::sanitize($input['province'] ?? '');
                $postal = Validator::sanitize($input['postal_code'] ?? '');
                
                // check if welder profile exists
                $stmt = $this->db->prepare("SELECT id FROM welder_profiles WHERE user_id = ?");
                $stmt->execute([$userId]);
                if ($stmt->fetch()) {
                    $uStmt = $this->db->prepare("UPDATE welder_profiles SET business_name=?, bio=?, years_of_experience=?, hourly_rate=?, address_line1=?, city=?, province=?, postal_code=? WHERE user_id=?");
                    $uStmt->execute([$businessName, $bio, $yoe, $rate, $address, $city, $province, $postal, $userId]);
                } else {
                    $iStmt = $this->db->prepare("INSERT INTO welder_profiles (user_id, business_name, bio, years_of_experience, hourly_rate, address_line1, city, province, postal_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
                    $iStmt->execute([$userId, $businessName, $bio, $yoe, $rate, $address, $city, $province, $postal]);
                }
            }

            $this->db->commit();
            Response::success(null, 'Profile updated successfully');

        } catch (\Exception $e) {
            $this->db->rollBack();
            Response::error('Failed to update profile: ' . $e->getMessage(), [], 500);
        }
    }

    public function updateLanguage(int $userId): void
    {
        $userData = AuthMiddleware::authenticate();
        if ($userData['id'] !== $userId) {
            Response::error('Unauthorized', [], 403);
        }
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input || !isset($input['language'])) {
            Response::error('Language is required');
        }
        $language = Validator::sanitize($input['language']);
        if (!in_array($language, ['en', 'fr'])) {
            Response::error('Invalid language. Must be en or fr');
        }
        $success = $this->userModel->updatePreferredLanguage($userId, $language);
        if (!$success) {
            Response::error('Failed to update language', [], 500);
        }
        Response::success(null, 'Language updated successfully');
    }
}
