<?php

namespace App\Middleware;

class CorsMiddleware
{
    public static function handle(): void
    {
        // Get the frontend origin from environment or use default
        $allowedOrigin = $_ENV['FRONTEND_URL'] ?? 'http://localhost:5173';
        
        // Set CORS headers
        header("Access-Control-Allow-Origin: $allowedOrigin");
        header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
        header("Access-Control-Allow-Headers: Content-Type, Authorization");
        header("Access-Control-Allow-Credentials: true");
        header("Access-Control-Max-Age: 3600");
        
        // Handle preflight OPTIONS request
        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(200);
            exit();
        }
    }
}
