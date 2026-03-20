<?php

namespace App\Models;

use App\Config\Database;
use PDO;
use PDOException;

class User
{
    private PDO $db;
    
    public function __construct()
    {
        $this->db = Database::getConnection();
    }
    
    /**
     * Create a new user
     */
    public function create(array $data): ?int
    {
        $sql = "INSERT INTO users (
            email, password_hash, first_name, last_name, phone, role, 
            email_verification_token, preferred_language
        ) VALUES (
            :email, :password_hash, :first_name, :last_name, :phone, :role,
            :email_verification_token, :preferred_language
        )";
        
        try {
            $stmt = $this->db->prepare($sql);
            $stmt->execute([
                ':email' => $data['email'],
                ':password_hash' => $data['password_hash'],
                ':first_name' => $data['first_name'],
                ':last_name' => $data['last_name'],
                ':phone' => $data['phone'] ?? null,
                ':role' => $data['role'],
                ':email_verification_token' => $data['email_verification_token'],
                ':preferred_language' => $data['preferred_language'] ?? 'en'
            ]);
            
            return (int)$this->db->lastInsertId();
        } catch (PDOException $e) {
            error_log('User creation failed: ' . $e->getMessage());
            return null;
        }
    }
    
    /**
     * Find user by email
     */
    public function findByEmail(string $email): ?array
    {
        $sql = "SELECT * FROM users WHERE email = :email LIMIT 1";
        
        try {
            $stmt = $this->db->prepare($sql);
            $stmt->execute([':email' => $email]);
            $user = $stmt->fetch();
            
            return $user ?: null;
        } catch (PDOException $e) {
            error_log('User lookup failed: ' . $e->getMessage());
            return null;
        }
    }
    
    /**
     * Find user by ID
     */
    public function findById(int $id): ?array
    {
        $sql = "SELECT * FROM users WHERE id = :id LIMIT 1";
        
        try {
            $stmt = $this->db->prepare($sql);
            $stmt->execute([':id' => $id]);
            $user = $stmt->fetch();
            
            return $user ?: null;
        } catch (PDOException $e) {
            error_log('User lookup failed: ' . $e->getMessage());
            return null;
        }
    }
    
    /**
     * Update last login timestamp
     */
    public function updateLastLogin(int $userId): bool
    {
        $sql = "UPDATE users SET last_login = NOW() WHERE id = :id";
        
        try {
            $stmt = $this->db->prepare($sql);
            return $stmt->execute([':id' => $userId]);
        } catch (PDOException $e) {
            error_log('Update last login failed: ' . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Update user preferred language
     */
    public function updatePreferredLanguage(int $userId, string $language): bool
    {
        $sql = "UPDATE users SET preferred_language = :language WHERE id = :id";
        
        try {
            $stmt = $this->db->prepare($sql);
            return $stmt->execute([
                ':id' => $userId,
                ':language' => $language
            ]);
        } catch (PDOException $e) {
            error_log('Update language failed: ' . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Check if email exists
     */
    public function emailExists(string $email): bool
    {
        return $this->findByEmail($email) !== null;
    }
}
