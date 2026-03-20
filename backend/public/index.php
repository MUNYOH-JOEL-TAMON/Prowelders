<?php

require_once __DIR__ . '/../vendor/autoload.php';

use App\Middleware\CorsMiddleware;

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

// Basic routing
$routes = [
    'GET' => [],
    'POST' => [],
    'PUT' => [],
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
        $handler();
        return;
    }
    
    // Route not found
    http_response_code(404);
    echo json_encode([
        'success' => false,
        'message' => 'Route not found'
    ]);
}

// Health check endpoint
$routes['GET']['api/health'] = function() {
    echo json_encode([
        'success' => true,
        'message' => 'ProWelders API is running',
        'timestamp' => date('Y-m-d H:i:s')
    ]);
};

// Handle the request
handleRoute($method, $uri, $routes);
