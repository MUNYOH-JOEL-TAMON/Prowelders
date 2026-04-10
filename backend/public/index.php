<?php

require_once __DIR__ . '/../vendor/autoload.php';

use App\Utils\EnvLoader;
use App\Middleware\CorsMiddleware;
use App\Controllers\AuthController;
use App\Controllers\UserController;
use App\Controllers\WelderController;
use App\Controllers\DashboardController;
use App\Controllers\PortfolioController;
use App\Controllers\ReviewController;

// Load environment variables
EnvLoader::load(__DIR__ . '/../.env');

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

// Strip subfolder prefix — keep only from 'api/' onwards
// This allows the backend to run anywhere under htdocs
if (preg_match('#(api/.*)$#', $uri, $m)) {
    $uri = $m[1];
}

// Initialize controllers
$authController = new AuthController();
$userController = new UserController();
$welderController = new WelderController();
$dashboardController = new DashboardController();
$portfolioController = new PortfolioController();
$reviewController = new ReviewController();

// Define routes
$routes = [
    'GET' => [
        'api/health' => function() {
            echo json_encode([
                'success' => true,
                'message' => 'ProWelders API is running',
                'timestamp' => date('Y-m-d H:i:s')
            ]);
        },
        'api/dashboard' => [$dashboardController, 'index'],
        'api/profile' => [$userController, 'getProfile'],
        'api/welders' => [$welderController, 'index'],
        'api/welders/user/(\d+)' => [$welderController, 'show'], // just an example if needed
        'api/welders/(\d+)' => [$welderController, 'show'],
        'api/portfolio' => [$portfolioController, 'index']
    ],
    'POST' => [
        'api/auth/register' => [$authController, 'register'],
        'api/auth/login' => [$authController, 'login'],
        'api/auth/logout' => [$authController, 'logout'],
        'api/auth/refresh' => [$authController, 'refresh'],
        'api/portfolio' => [$portfolioController, 'store'],
        'api/welders/(\d+)/reviews' => [$reviewController, 'store']
    ],
    'PUT' => [
        'api/profile' => [$userController, 'updateProfile'],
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
    foreach ($routes[$method] as $route => $handler) {
        $pattern = '#^' . str_replace('/', '\/', $route) . '$#';
        
        if (preg_match($pattern, $uri, $matches)) {
            array_shift($matches); // Remove full match
            
            if (is_callable($handler)) {
                call_user_func_array($handler, $matches);
            } elseif (is_array($handler) && count($handler) === 2) {
                call_user_func_array($handler, $matches);
            }
            return;
        }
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
