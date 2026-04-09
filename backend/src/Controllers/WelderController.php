<?php

namespace App\Controllers;

use App\Models\Welder;
use App\Utils\Response;

class WelderController
{
    private Welder $welderModel;

    public function __construct()
    {
        $this->welderModel = new Welder();
    }

    public function index(): void
    {
        // Support query-string filters: search, city, min_rate, max_rate
        $filters = [
            'search'   => $_GET['search']   ?? '',
            'city'     => $_GET['city']     ?? '',
            'min_rate' => $_GET['min_rate'] ?? '',
            'max_rate' => $_GET['max_rate'] ?? '',
        ];

        // Remove empty values
        $filters = array_filter($filters, fn($v) => $v !== '');

        $welders = $this->welderModel->findAll($filters);

        Response::success([
            'welders' => $welders,
            'total'   => count($welders),
        ], 'Welders retrieved successfully');
    }

    public function show(int $id): void
    {
        $welder = $this->welderModel->findById($id);

        if (!$welder) {
            Response::error('Welder not found', [], 404);
            return;
        }

        Response::success(['welder' => $welder], 'Welder retrieved successfully');
    }
}
