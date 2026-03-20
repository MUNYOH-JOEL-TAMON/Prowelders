<?php

namespace App\Models;

use App\Config\Database;
use PDO;
use PDOException;

class RefreshToken
{
    private PDO $db;
    
    public function __construct()
    {
        $this->db = Database::getConnection();
    }
    
    /**
     * Store refresh token
     */
    public function store(int $userId, string $token, int $expiresAt): bool
    {
        $sql = "INSERT INTO refresh_tokens (user_id, token, expires_at) 
                VALUES (:user_id, :token, FROM_UNIXTIME(:expires_at))";
        
        try {
            $stmt = $this->db->prepare($sql);
            return $stmt->execute([
                ':user_id' => $userId,
                ':token' => $token,
                ':expires_at' => $expiresAt
            ]);
        } catch (PDOException $e) {
            error_log('Refresh token storage failed: ' . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Validate refresh token
     */
    public function validate(string $token): ?array
    {
        $sql = "SELECT * FROM refresh_tokens 
                WHERE token = :token 
                AND expires_at > NOW() 
                LIMIT 1";
        
        try {
            $stmt = $this->db->prepare($sql);
            $stmt->execute([':token' => $token]);
            $result = $stmt->fetch();
            
            return $result ?: null;
        } catch (PDOException $e) {
            error_log('Refresh token validation failed: ' . $e->getMessage());
            return null;
        }
    }
    
    /**
     * Delete refresh token
     */
    public function delete(string $token): bool
    {
        $sql = "DELETE FROM refresh_tokens WHERE token = :token";
        
        try {
            $stmt = $this->db->prepare($sql);
            return $stmt->execute([':token' => $token]);
        } catch (PDOException $e) {
            error_log('Refresh token deletion failed: ' . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Delete all tokens for a user
     */
    public function deleteByUserId(int $userId): bool
    {
        $sql = "DELETE FROM refresh_tokens WHERE user_id = :user_id";
        
        try {
            $stmt = $this->db->prepare($sql);
            return $stmt->execute([':user_id' => $userId]);
        } catch (PDOException $e) {
            error_log('Refresh token deletion failed: ' . $e->getMessage());
            return false;
        }
    }
    
    /**
     * Delete expired tokens
     */
    public function deleteExpired(): int
    {
        $sql = "DELETE FROM refresh_tokens WHERE expires_at < NOW()";
        
        try {
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            return $stmt->rowCount();
        } catch (PDOException $e) {
            error_log('Expired token cleanup failed: ' . $e->getMessage());
            return 0;
        }
    }
}
