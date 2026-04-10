<?php

namespace App\Controllers;

use App\Models\Review;
use App\Models\Welder;
use App\Utils\Response;
use App\Middleware\AuthMiddleware;

class ReviewController
{
    private Review $reviewModel;
    private Welder $welderModel;

    public function __construct()
    {
        $this->reviewModel = new Review();
        $this->welderModel = new Welder();
    }

    public function store(int $welderProfileId): void
    {
        // Authenticate client
        $userData = AuthMiddleware::authenticate();
        if (!$userData) {
            return; // AuthMiddleware already handles sending 401
        }

        // Check if welder profile exists
        $welder = $this->welderModel->findById($welderProfileId);
        if (!$welder) {
            Response::error('Welder profile not found', [], 404);
            return;
        }

        // Prevent welder from rating themselves
        if ((int)$welder['user_id'] === (int)$userData['id']) {
            Response::error('You cannot rate your own profile', [], 403);
            return;
        }

        // Get Input Data
        $input = json_decode(file_get_contents('php://input'), true);
        $rating = isset($input['rating']) ? (int)$input['rating'] : 0;

        if ($rating < 1 || $rating > 5) {
            Response::error('Rating must be between 1 and 5', [], 400);
            return;
        }

        // Create the rating
        $success = $this->reviewModel->create([
            'welder_profile_id' => $welderProfileId,
            'client_id'         => $userData['id'],
            'rating'            => $rating
        ]);

        if ($success) {
            Response::success([], 'Rating submitted successfully', 201);
        } else {
            Response::error('Failed to submit rating', [], 500);
        }
    }
}
