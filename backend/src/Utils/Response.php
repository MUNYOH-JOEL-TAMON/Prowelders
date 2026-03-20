<?php

namespace App\Utils;

class Response
{
    /**
     * Send success response
     */
    public static function success($data = null, string $message = 'Success', int $statusCode = 200): void
    {
        http_response_code($statusCode);
        echo json_encode([
            'success' => true,
            'data' => $data,
            'message' => $message
        ]);
        exit();
    }
    
    /**
     * Send error response
     */
    public static function error(string $message, array $errors = [], int $statusCode = 400): void
    {
        http_response_code($statusCode);
        echo json_encode([
            'success' => false,
            'message' => $message,
            'errors' => $errors
        ]);
        exit();
    }
    
    /**
     * Send paginated response
     */
    public static function paginated($data, int $currentPage, int $perPage, int $total): void
    {
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'data' => $data,
            'meta' => [
                'pagination' => [
                    'current_page' => $currentPage,
                    'per_page' => $perPage,
                    'total' => $total,
                    'total_pages' => ceil($total / $perPage)
                ]
            ]
        ]);
        exit();
    }
}
