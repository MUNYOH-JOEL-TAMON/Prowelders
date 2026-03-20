<?php

namespace App\Utils;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class JWTHandler
{
    private static function getSecret(): string
    {
        return $_ENV['JWT_SECRET'] ?? 'your-secret-key-change-in-production';
    }
    
    private static function getExpiration(): int
    {
        return (int)($_ENV['JWT_EXPIRATION'] ?? 900); // 15 minutes default
    }
    
    private static function getRefreshExpiration(): int
    {
        return (int)($_ENV['REFRESH_TOKEN_EXPIRATION'] ?? 2592000); // 30 days default
    }
    
    /**
     * Generate JWT access token
     */
    public static function generateToken(array $payload): string
    {
        $issuedAt = time();
        $expiration = $issuedAt + self::getExpiration();
        
        $token = [
            'iat' => $issuedAt,
            'exp' => $expiration,
            'data' => $payload
        ];
        
        return JWT::encode($token, self::getSecret(), 'HS256');
    }
    
    /**
     * Generate refresh token
     */
    public static function generateRefreshToken(): string
    {
        return bin2hex(random_bytes(32));
    }
    
    /**
     * Get refresh token expiration timestamp
     */
    public static function getRefreshTokenExpiration(): int
    {
        return time() + self::getRefreshExpiration();
    }
    
    /**
     * Validate and decode JWT token
     */
    public static function validateToken(string $token): ?array
    {
        try {
            $decoded = JWT::decode($token, new Key(self::getSecret(), 'HS256'));
            return (array)$decoded->data;
        } catch (Exception $e) {
            error_log('JWT validation failed: ' . $e->getMessage());
            return null;
        }
    }
    
    /**
     * Extract token from Authorization header
     */
    public static function getBearerToken(): ?string
    {
        $headers = getallheaders();
        
        if (isset($headers['Authorization'])) {
            $matches = [];
            if (preg_match('/Bearer\s+(.*)$/i', $headers['Authorization'], $matches)) {
                return $matches[1];
            }
        }
        
        return null;
    }
}
