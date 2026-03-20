<?php

namespace App\Middleware;

use App\Utils\JWTHandler;
use App\Utils\Response;

class AuthMiddleware
{
    /**
     * Validate JWT token and return user data
     */
    public static function authenticate(): ?array
    {
        $token = JWTHandler::getBearerToken();
        
        if (!$token) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'No token provided'
            ]);
            exit();
        }
        
        $userData = JWTHandler::validateToken($token);
        
        if (!$userData) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'Invalid or expired token'
            ]);
            exit();
        }
        
        return $userData;
    }
    
    /**
     * Check if user has required role
     */
    public static function requireRole(array $userData, array $allowedRoles): bool
    {
        if (!isset($userData['role']) || !in_array($userData['role'], $allowedRoles)) {
            http_response_code(403);
            echo json_encode([
                'success' => false,
                'message' => 'Insufficient permissions'
            ]);
            exit();
        }
        
        return true;
    }
}
