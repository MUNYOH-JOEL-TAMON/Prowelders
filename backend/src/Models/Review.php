<?php

namespace App\Models;

use App\Config\Database;
use PDO;
use PDOException;

class Review
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getConnection();
    }

    public function create(array $data): bool
    {
        try {
            $this->db->beginTransaction();

            $sql = "INSERT INTO reviews (welder_profile_id, client_id, rating, created_at) 
                    VALUES (:welder_profile_id, :client_id, :rating, NOW())";
            
            $stmt = $this->db->prepare($sql);
            $stmt->execute([
                ':welder_profile_id' => $data['welder_profile_id'],
                ':client_id'         => $data['client_id'],
                ':rating'            => $data['rating']
            ]);

            // Now recalculate the average and total reviews
            $this->recalculateWelderRating($data['welder_profile_id']);

            $this->db->commit();
            return true;
        } catch (PDOException $e) {
            $this->db->rollBack();
            error_log('Failed to create review: ' . $e->getMessage());
            return false;
        }
    }

    private function recalculateWelderRating(int $welderProfileId): void
    {
        // Calculate
        $sqlCalc = "SELECT IFNULL(AVG(rating), 0) as avg_rating, COUNT(id) as total 
                    FROM reviews 
                    WHERE welder_profile_id = :id";
        $stmtCalc = $this->db->prepare($sqlCalc);
        $stmtCalc->execute([':id' => $welderProfileId]);
        $stats = $stmtCalc->fetch();

        $avg = round((float)$stats['avg_rating'], 2);
        $total = (int)$stats['total'];

        // Update welder profile
        $sqlUpdate = "UPDATE welder_profiles 
                      SET average_rating = :avg, total_reviews = :total 
                      WHERE id = :id";
        $stmtUpdate = $this->db->prepare($sqlUpdate);
        $stmtUpdate->execute([
            ':avg'   => $avg,
            ':total' => $total,
            ':id'    => $welderProfileId
        ]);
    }
}
