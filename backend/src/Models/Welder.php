<?php

namespace App\Models;

use App\Config\Database;
use PDO;

class Welder
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getConnection();
    }

    public function findAll(): array
    {
        $stmt = $this->db->query("
            SELECT w.id, w.user_id, w.company_name, w.years_experience, w.hourly_rate, 
                   u.first_name, u.last_name, u.email, w.status
            FROM welders w
            JOIN users u ON w.user_id = u.id
            WHERE w.status = 'active'
        ");
        return $stmt->fetchAll();
    }

    public function findById(int $id): ?array
    {
        $stmt = $this->db->prepare("
            SELECT w.*, u.first_name, u.last_name, u.email 
            FROM welders w
            JOIN users u ON w.user_id = u.id
            WHERE w.id = ?
        ");
        $stmt->execute([$id]);
        $result = $stmt->fetch();
        return $result ?: null;
    }
}
