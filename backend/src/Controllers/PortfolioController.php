<?php

namespace App\Controllers;

use App\Config\Database;
use App\Utils\Response;
use App\Middleware\AuthMiddleware;
use PDO;
use Exception;

class PortfolioController
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getConnection();
    }

    /**
     * Get the authenticated welder's profile ID.
     */
    private function getWelderProfileId(int $userId): int
    {
        $stmt = $this->db->prepare("SELECT id FROM welder_profiles WHERE user_id = ?");
        $stmt->execute([$userId]);
        $profileId = $stmt->fetchColumn();

        if (!$profileId) {
            $stmtInsert = $this->db->prepare("INSERT INTO welder_profiles (user_id) VALUES (?)");
            $stmtInsert->execute([$userId]);
            $profileId = $this->db->lastInsertId();
        }

        return (int)$profileId;
    }

    public function index(): void
    {
        $userData = AuthMiddleware::authenticate();
        
        if ($userData['role'] !== 'welder') {
            Response::error('Unauthorized. Only welders can access their portfolio.', [], 403);
            return;
        }

        $profileId = $this->getWelderProfileId($userData['id']);

        $stmt = $this->db->prepare("SELECT * FROM portfolio_items WHERE welder_profile_id = ? ORDER BY created_at DESC");
        $stmt->execute([$profileId]);
        $items = $stmt->fetchAll();

        Response::success(['items' => $items], 'Portfolio items retrieved successfully');
    }

    public function store(): void
    {
        $userData = AuthMiddleware::authenticate();
        
        if ($userData['role'] !== 'welder') {
            Response::error('Unauthorized. Only welders can add to portfolio.', [], 403);
            return;
        }

        $profileId = $this->getWelderProfileId($userData['id']);

        // Since we are handling file uploads, we need to read from $_POST instead of php://input JSON
        $title = $_POST['title'] ?? '';
        $description = $_POST['description'] ?? '';
        $imageUrlLink = $_POST['image_url'] ?? '';

        if (empty($title)) {
            Response::error('Validation failed', ['title' => ['Title is required']]);
            return;
        }

        $finalImageUrl = '';

        // Check if an actual file was uploaded
        if (isset($_FILES['image_file']) && $_FILES['image_file']['error'] === UPLOAD_ERR_OK) {
            $tmpName = $_FILES['image_file']['tmp_name'];
            $fileName = basename($_FILES['image_file']['name']);
            $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

            $allowedExts = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
            if (!in_array($fileExt, $allowedExts)) {
                Response::error('Invalid file type', ['image_file' => ['Only JPG, PNG, GIF, and WEBP are allowed.']]);
                return;
            }

            // Create uploads dir if it doesn't exist
            $uploadDir = __DIR__ . '/../../../frontend/public/uploads';
            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0755, true);
            }

            // Generate unique filename
            $newFileName = uniqid('portfolio_') . '.' . $fileExt;
            $destination = $uploadDir . '/' . $newFileName;

            if (move_uploaded_file($tmpName, $destination)) {
                // Determine the front-facing URL
                // We map to /uploads/filename.ext so React accesses it from public
                $finalImageUrl = '/uploads/' . $newFileName;
            } else {
                Response::error('Failed to save uploaded file.', [], 500);
                return;
            }
        } else if (!empty($imageUrlLink)) {
            // Alternatively, they provided an image link
            if (!filter_var($imageUrlLink, FILTER_VALIDATE_URL)) {
                Response::error('Validation failed', ['image_url' => ['Invalid URL format']]);
                return;
            }
            $finalImageUrl = $imageUrlLink;
        } else {
            Response::error('Validation failed', ['image' => ['Please upload an image file or provide an image link.']]);
            return;
        }

        // Insert into DB
        $stmt = $this->db->prepare("
            INSERT INTO portfolio_items (welder_profile_id, title, description, image_url, created_at, updated_at) 
            VALUES (?, ?, ?, ?, NOW(), NOW())
        ");

        try {
            $stmt->execute([$profileId, $title, $description, $finalImageUrl]);
            $itemId = $this->db->lastInsertId();

            Response::success([
                'id' => $itemId,
                'title' => $title,
                'description' => $description,
                'image_url' => $finalImageUrl
            ], 'Portfolio item aded successfully', 201);
            
        } catch (Exception $e) {
            Response::error('Failed to add portfolio item.', [], 500);
        }
    }
}
