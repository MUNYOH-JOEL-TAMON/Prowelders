<?php

namespace App\Controllers;

use App\Models\User;
use App\Utils\Response;
use App\Utils\Validator;
use App\Middleware\AuthMiddleware;

class UserController
{
    private User $userModel;
    
    public function __construct()
    {
        $this->userModel = new User();
    }
    
    /**
     * Update user preferred language
     */
    public function updateLanguage(int $userId): void
    {
        // Authenticate user
        $userData = AuthMiddleware::authenticate();
        
        // Check if user is updating their own language
        if ($userData['id'] !== $userId) {
            Response::error('Unauthorized', [], 403);
        }
        
        // Get JSON input
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input || !isset($input['language'])) {
            Response::error('Language is required');
        }
        
        $language = Validator::sanitize($input['language']);
        
        // Validate language
        if (!in_array($language, ['en', 'fr'])) {
            Response::error('Invalid language. Must be en or fr');
        }
        
        // Update language
        $success = $this->userModel->updatePreferredLanguage($userId, $language);
        
        if (!$success) {
            Response::error('Failed to update language', [], 500);
        }
        
        Response::success(null, 'Language updated successfully');
    }
}
