<?php

namespace App\Models;

use App\Config\Database;
use PDO;
use PDOException;

class Welder
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getConnection();
    }

    public function findAll(array $filters = []): array
    {
        $where = ['u.is_active = 1'];
        $params = [];

        if (!empty($filters['city'])) {
            $where[] = 'wp.city LIKE :city';
            $params[':city'] = '%' . $filters['city'] . '%';
        }

        if (!empty($filters['max_rate'])) {
            $where[] = 'wp.hourly_rate <= :max_rate';
            $params[':max_rate'] = (float)$filters['max_rate'];
        }

        if (!empty($filters['min_rate'])) {
            $where[] = 'wp.hourly_rate >= :min_rate';
            $params[':min_rate'] = (float)$filters['min_rate'];
        }

        if (!empty($filters['search'])) {
            $where[] = '(u.first_name LIKE :search OR u.last_name LIKE :search OR wp.business_name LIKE :search OR wp.city LIKE :search OR wp.bio LIKE :search)';
            $params[':search'] = '%' . $filters['search'] . '%';
        }

        $whereClause = 'WHERE ' . implode(' AND ', $where);
        $orderBy = 'ORDER BY wp.is_verified DESC, wp.average_rating DESC, wp.total_reviews DESC';

        $sql = "
            SELECT 
                wp.id, wp.user_id, wp.business_name, wp.bio, wp.years_of_experience,
                wp.hourly_rate, wp.city, wp.province, wp.country,
                wp.is_mobile, wp.is_verified, wp.average_rating, wp.total_reviews,
                wp.total_projects_completed, wp.service_radius,
                u.first_name, u.last_name, u.email, u.profile_image,
                GROUP_CONCAT(DISTINCT ws_names.name_en ORDER BY ws_names.name_en SEPARATOR ',') AS specializations
            FROM welder_profiles wp
            JOIN users u ON wp.user_id = u.id
            LEFT JOIN welder_specializations ws ON ws.welder_profile_id = wp.id
            LEFT JOIN welding_specializations ws_names ON ws.specialization_id = ws_names.id
            $whereClause
            GROUP BY wp.id
            $orderBy
        ";

        try {
            $stmt = $this->db->prepare($sql);
            $stmt->execute($params);
            $rows = $stmt->fetchAll();
            foreach ($rows as &$row) {
                $row['specializations'] = $row['specializations']
                    ? explode(',', $row['specializations'])
                    : [];
            }
            return $rows;
        } catch (PDOException $e) {
            error_log('Welder findAll failed: ' . $e->getMessage());
            return [];
        }
    }

    public function findById(int $id): ?array
    {
        $sql = "
            SELECT 
                wp.*, u.first_name, u.last_name, u.email, u.profile_image,
                GROUP_CONCAT(DISTINCT ws_names.name_en ORDER BY ws_names.name_en SEPARATOR ',') AS specializations
            FROM welder_profiles wp
            JOIN users u ON wp.user_id = u.id
            LEFT JOIN welder_specializations ws ON ws.welder_profile_id = wp.id
            LEFT JOIN welding_specializations ws_names ON ws.specialization_id = ws_names.id
            WHERE wp.id = :id
            GROUP BY wp.id
        ";

        try {
            $stmt = $this->db->prepare($sql);
            $stmt->execute([':id' => $id]);
            $result = $stmt->fetch();
            if ($result) {
                $result['specializations'] = $result['specializations']
                    ? explode(',', $result['specializations'])
                    : [];
            }
            return $result ?: null;
        } catch (PDOException $e) {
            error_log('Welder findById failed: ' . $e->getMessage());
            return null;
        }
    }
}
