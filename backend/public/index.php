<?php

require_once __DIR__ . '/../vendor/autoload.php';

use App\Utils\EnvLoader;
use App\Middleware\CorsMiddleware;
use App\Controllers\AuthController;

// Load environment variables
EnvLoader::load(__DIR__ . '/../.env');
use App\Controllers\UserController;

// Enable error reporting for development
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set JSON content type
header('Content-Type: application/json');

// Handle CORS
CorsMiddleware::handle();

// Get request method and URI
$method = $_SERVER['REQUEST_METHOD'];
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = trim($uri, '/');

// Initialize controllers
$authController = new AuthController();
$userController = new UserController();

// Define routes
$routes = [
    'GET' => [
        'api/health' => function() {
            echo json_encode([
                'success' => true,
                'message' => 'ProWelders API is running',
                'timestamp' => date('Y-m-d H:i:s')
            ]);
        }
    ],
    'POST' => [
        'api/auth/register' => [$authController, 'register'],
        'api/auth/login' => [$authController, 'login'],
        'api/auth/logout' => [$authController, 'logout'],
        'api/auth/refresh' => [$authController, 'refresh']
    ],
    'PUT' => [
        'api/users/language' => function() use ($userController) {
            // Extract user ID from auth token
            $userData = \App\Middleware\AuthMiddleware::authenticate();
            $userController->updateLanguage($userData['id']);
        }
    ],
    'DELETE' => []
];

// Route handler
function handleRoute(string $method, string $uri, array $routes): void
{
    if (!isset($routes[$method])) {
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Method not allowed'
        ]);
        return;
    }
    
    // Check if route exists
    if (isset($routes[$method][$uri])) {
        $handler = $routes[$method][$uri];
        
        if (is_callable($handler)) {
            $handler();
        } elseif (is_array($handler) && count($handler) === 2) {
            call_user_func($handler);
        }
        return;
    }
    
    // Route not found
    http_response_code(404);
    echo json_encode([
        'success' => false,
        'message' => 'Route not found'
    ]);
}

// Handle the request
handleRoute($method, $uri, $routes);
