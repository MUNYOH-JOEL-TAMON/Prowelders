<?php

namespace App\Controllers;

use App\Models\User;
use App\Models\RefreshToken;
use App\Utils\Validator;
use App\Utils\Response;
use App\Utils\JWTHandler;

class AuthController
{
    private User $userModel;
    private RefreshToken $refreshTokenModel;
    
    public function __construct()
    {
        $this->userModel = new User();
        $this->refreshTokenModel = new RefreshToken();
    }
    
    /**
     * Register a new user
     */
    public function register(): void
    {
        // Get JSON input
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input) {
            Response::error('Invalid JSON data');
        }
        
        // Validate required fields
        $requiredFields = ['email', 'password', 'first_name', 'last_name', 'role'];
        $errors = Validator::validateRequired($input, $requiredFields);
        
        if (!empty($errors)) {
            Response::error('Validation failed', $errors);
        }
        
        // Sanitize inputs
        $email = Validator::sanitize($input['email']);
        $password = $input['password'];
        $firstName = Validator::sanitize($input['first_name']);
        $lastName = Validator::sanitize($input['last_name']);
        $phone = isset($input['phone']) ? Validator::sanitize($input['phone']) : null;
        $role = Validator::sanitize($input['role']);
        
        // Validate email
        if (!Validator::validateEmail($email)) {
            Response::error('Validation failed', ['email' => ['Invalid email format']]);
        }
        
        // Check if email already exists
        if ($this->userModel->emailExists($email)) {
            Response::error('Validation failed', ['email' => ['Email is already registered']]);
        }
        
        // Validate password strength
        $passwordErrors = Validator::validatePassword($password);
        if (!empty($passwordErrors)) {
            Response::error('Validation failed', ['password' => $passwordErrors]);
        }
        
        // Validate phone if provided
        if ($phone && !Validator::validatePhone($phone)) {
            Response::error('Validation failed', ['phone' => ['Invalid phone number format']]);
        }
        
        // Validate role
        if (!in_array($role, ['client', 'welder'])) {
            Response::error('Validation failed', ['role' => ['Role must be either client or welder']]);
        }
        
        // Determine if we're in production (HTTPS) or development (HTTP)
        $isProduction = ($_ENV['APP_ENV'] ?? 'development') === 'production';

        // Hash password with bcrypt cost factor 12
        $passwordHash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
        
        // Generate email verification token
        $verificationToken = bin2hex(random_bytes(32));
        
        // Create user
        $userData = [
            'email' => $email,
            'password_hash' => $passwordHash,
            'first_name' => $firstName,
            'last_name' => $lastName,
            'phone' => $phone,
            'role' => $role,
            'email_verification_token' => $verificationToken,
            'preferred_language' => $input['preferred_language'] ?? 'en'
        ];
        
        $userId = $this->userModel->create($userData);
        
        if (!$userId) {
            Response::error('Registration failed', [], 500);
        }
        
        // Generate tokens
        $tokenPayload = [
            'id' => $userId,
            'email' => $email,
            'role' => $role
        ];
        
        $jwtToken = JWTHandler::generateToken($tokenPayload);
        $refreshToken = JWTHandler::generateRefreshToken();
        $refreshExpiration = JWTHandler::getRefreshTokenExpiration();
        
        // Store refresh token
        $this->refreshTokenModel->store($userId, $refreshToken, $refreshExpiration);
        
        // Set refresh token as httpOnly cookie
        setcookie(
            'refresh_token',
            $refreshToken,
            [
                'expires' => $refreshExpiration,
                'path' => '/',
                'httponly' => true,
                'secure' => $isProduction,
                'samesite' => $isProduction ? 'Strict' : 'Lax'
            ]
        );
        
        // Return response
        Response::success([
            'token' => $jwtToken,
            'user' => [
                'id' => $userId,
                'email' => $email,
                'first_name' => $firstName,
                'last_name' => $lastName,
                'role' => $role,
                'preferred_language' => $userData['preferred_language']
            ]
        ], 'Registration successful', 201);
    }

    /**
     * User login
     */
    public function login(): void
    {
        // Get JSON input
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input) {
            Response::error('Invalid JSON data');
        }
        
        // Validate required fields
        $requiredFields = ['email', 'password'];
        $errors = Validator::validateRequired($input, $requiredFields);
        
        if (!empty($errors)) {
            Response::error('Validation failed', $errors);
        }
        
        $email = Validator::sanitize($input['email']);
        $password = $input['password'];
        
        // Find user by email
        $user = $this->userModel->findByEmail($email);
        
        if (!$user) {
            Response::error('Invalid credentials', [], 401);
        }
        
        // Verify password
        if (!password_verify($password, $user['password_hash'])) {
            Response::error('Invalid credentials', [], 401);
        }
        
        // Check if account is active
        if (!$user['is_active']) {
            Response::error('Account is deactivated', [], 403);
        }
        
        // Determine if we're in production (HTTPS) or development (HTTP)
        $isProduction = ($_ENV['APP_ENV'] ?? 'development') === 'production';

        // Update last login
        $this->userModel->updateLastLogin($user['id']);
        
        // Generate tokens
        $tokenPayload = [
            'id' => $user['id'],
            'email' => $user['email'],
            'role' => $user['role']
        ];
        
        $jwtToken = JWTHandler::generateToken($tokenPayload);
        $refreshToken = JWTHandler::generateRefreshToken();
        $refreshExpiration = JWTHandler::getRefreshTokenExpiration();
        
        // Store refresh token
        $this->refreshTokenModel->store($user['id'], $refreshToken, $refreshExpiration);
        
        // Set refresh token as httpOnly cookie
        setcookie(
            'refresh_token',
            $refreshToken,
            [
                'expires' => $refreshExpiration,
                'path' => '/',
                'httponly' => true,
                'secure' => $isProduction,
                'samesite' => $isProduction ? 'Strict' : 'Lax'
            ]
        );
        
        // Return response
        Response::success([
            'token' => $jwtToken,
            'user' => [
                'id' => $user['id'],
                'email' => $user['email'],
                'first_name' => $user['first_name'],
                'last_name' => $user['last_name'],
                'role' => $user['role'],
                'profile_image' => $user['profile_image'],
                'preferred_language' => $user['preferred_language']
            ]
        ], 'Login successful');
    }
    
    /**
     * User logout
     */
    public function logout(): void
    {
        // Get refresh token from cookie
        $refreshToken = $_COOKIE['refresh_token'] ?? null;
        
        if ($refreshToken) {
            // Delete refresh token from database
            $this->refreshTokenModel->delete($refreshToken);
        }
        
        // Clear refresh token cookie
        setcookie(
            'refresh_token',
            '',
            [
                'expires' => time() - 3600,
                'path' => '/',
                'httponly' => true,
                'secure' => true,
                'samesite' => 'Strict'
            ]
        );
        
        Response::success(null, 'Logout successful');
    }
    
    /**
     * Refresh JWT token
     */
    public function refresh(): void
    {
        // Get refresh token from cookie
        $refreshToken = $_COOKIE['refresh_token'] ?? null;
        
        if (!$refreshToken) {
            Response::error('No refresh token provided', [], 401);
        }
        
        // Validate refresh token
        $tokenData = $this->refreshTokenModel->validate($refreshToken);
        
        if (!$tokenData) {
            Response::error('Invalid or expired refresh token', [], 401);
        }
        
        // Get user data
        $user = $this->userModel->findById($tokenData['user_id']);
        
        if (!$user || !$user['is_active']) {
            Response::error('User not found or inactive', [], 401);
        }
        
        // Generate new JWT token
        $tokenPayload = [
            'id' => $user['id'],
            'email' => $user['email'],
            'role' => $user['role']
        ];
        
        $jwtToken = JWTHandler::generateToken($tokenPayload);
        
        // Implement refresh token rotation for security
        // Delete old refresh token
        $this->refreshTokenModel->delete($refreshToken);
        
        // Generate new refresh token
        $newRefreshToken = JWTHandler::generateRefreshToken();
        $refreshExpiration = JWTHandler::getRefreshTokenExpiration();
        
        // Store new refresh token
        $this->refreshTokenModel->store($user['id'], $newRefreshToken, $refreshExpiration);
        
        // Set new refresh token cookie
        setcookie(
            'refresh_token',
            $newRefreshToken,
            [
                'expires' => $refreshExpiration,
                'path' => '/',
                'httponly' => true,
                'secure' => true,
                'samesite' => 'Strict'
            ]
        );
        
        // Return new JWT token
        Response::success([
            'token' => $jwtToken
        ], 'Token refreshed successfully');
    }
}
