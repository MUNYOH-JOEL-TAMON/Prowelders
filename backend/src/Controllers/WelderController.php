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
        $welders = $this->welderModel->findAll();
        Response::send(true, 'Welders retrieved successfully', [
            'welders' => $welders
        ]);
    }

    public function show(int $id): void
    {
        $welder = $this->welderModel->findById($id);

        if (!$welder) {
            Response::send(false, 'Welder not found', null, 404);
            return;
        }

        Response::send(true, 'Welder retrieved successfully', [
            'welder' => $welder
        ]);
    }
}
