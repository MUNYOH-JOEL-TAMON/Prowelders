<?php

namespace App\Controllers;

use App\Config\Database;
use App\Utils\Response;
use App\Middleware\AuthMiddleware;
use PDO;

class DashboardController
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getConnection();
    }

    public function index(): void
    {
        // Authenticate user
        $userData = AuthMiddleware::authenticate();
        $userId = $userData['id'];
        $role = $userData['role'];

        $data = [];

        switch ($role) {
            case 'client':
                $data = $this->getClientDashboard($userId);
                break;
            case 'welder':
                $data = $this->getWelderDashboard($userId);
                break;
            case 'admin':
                $data = $this->getAdminDashboard();
                break;
            default:
                Response::error('Invalid user role', [], 403);
        }

        Response::success($data, 'Dashboard data retrieved successfully');
    }

    private function getClientDashboard(int $userId): array
    {
        // 1. Stats
        $stmt = $this->db->prepare("SELECT COUNT(*) FROM projects WHERE client_id = ? AND status != 'completed' AND status != 'cancelled'");
        $stmt->execute([$userId]);
        $activeProjects = $stmt->fetchColumn();

        $stmt = $this->db->prepare("SELECT SUM(bid_amount) FROM bids b JOIN projects p ON b.project_id = p.id WHERE p.client_id = ? AND b.status = 'accepted'");
        $stmt->execute([$userId]);
        $totalSpent = $stmt->fetchColumn() ?: 0;

        $stmt = $this->db->prepare("SELECT COUNT(DISTINCT b.welder_profile_id) FROM bids b JOIN projects p ON b.project_id = p.id WHERE p.client_id = ? AND b.status = 'accepted'");
        $stmt->execute([$userId]);
        $weldersHired = $stmt->fetchColumn();

        $stmt = $this->db->prepare("SELECT COUNT(*) FROM bids b JOIN projects p ON b.project_id = p.id WHERE p.client_id = ? AND b.status = 'pending'");
        $stmt->execute([$userId]);
        $pendingBids = $stmt->fetchColumn();

        // 2. Recent Projects
        $stmt = $this->db->prepare("SELECT id, title, status, budget_max as budget, created_at, (SELECT COUNT(*) FROM bids WHERE project_id = projects.id) as bids_count FROM projects WHERE client_id = ? ORDER BY created_at DESC LIMIT 3");
        $stmt->execute([$userId]);
        $recentProjects = $stmt->fetchAll();

        // 3. Messages
        $stmt = $this->db->prepare("SELECT m.id, u.first_name as `from`, m.subject as preview, m.created_at, m.is_read FROM messages m JOIN users u ON m.sender_id = u.id WHERE m.recipient_id = ? ORDER BY m.created_at DESC LIMIT 3");
        $stmt->execute([$userId]);
        $messages = $stmt->fetchAll();

        // Map data to match the expected format
        foreach ($recentProjects as &$p) {
            $p['date'] = date('M j, Y', strtotime($p['created_at']));
            $p['budget'] = '$' . number_format((float)$p['budget']);
            $p['bids'] = (int)$p['bids_count'];
        }

        foreach ($messages as &$m) {
            $m['time'] = date('M j, Y', strtotime($m['created_at']));
            $m['unread'] = $m['is_read'] ? false : true;
        }

        return [
            'stats' => [
                'activeProjects' => $activeProjects,
                'totalSpent' => '$' . number_format((float)$totalSpent),
                'weldersHired' => $weldersHired,
                'pendingBids' => $pendingBids,
            ],
            'recentProjects' => $recentProjects,
            'messages' => $messages,
        ];
    }

    private function getWelderDashboard(int $userId): array
    {
        // First get the welder profile ID
        $stmt = $this->db->prepare("SELECT id FROM welder_profiles WHERE user_id = ?");
        $stmt->execute([$userId]);
        $welderProfileId = $stmt->fetchColumn();

        if (!$welderProfileId) {
             return [
                 'stats' => ['activeBids' => 0, 'jobsCompleted' => 0, 'totalEarned' => '$0', 'profileViews' => 0],
                 'recentBids' => [],
                 'messages' => []
             ];
        }

        // 1. Stats
        $stmt = $this->db->prepare("SELECT COUNT(*) FROM bids WHERE welder_profile_id = ? AND status = 'pending'");
        $stmt->execute([$welderProfileId]);
        $activeBids = $stmt->fetchColumn();

        $stmt = $this->db->prepare("SELECT COUNT(*) FROM bids b JOIN projects p ON b.project_id = p.id WHERE b.welder_profile_id = ? AND p.status = 'completed'");
        $stmt->execute([$welderProfileId]);
        $jobsCompleted = $stmt->fetchColumn();

        $stmt = $this->db->prepare("SELECT SUM(bid_amount) FROM bids WHERE welder_profile_id = ? AND status = 'accepted'");
        $stmt->execute([$welderProfileId]);
        $totalEarned = $stmt->fetchColumn() ?: 0;
        
        $profileViews = 0; // TBD if we add a views table

        // 2. Recent Bids
        $stmt = $this->db->prepare("
            SELECT b.id, p.title as project, u.first_name as client, b.bid_amount as amount, b.status, b.created_at
            FROM bids b 
            JOIN projects p ON b.project_id = p.id 
            JOIN users u ON p.client_id = u.id
            WHERE b.welder_profile_id = ? 
            ORDER BY b.created_at DESC LIMIT 3
        ");
        $stmt->execute([$welderProfileId]);
        $recentBids = $stmt->fetchAll();

        // 3. Messages
        $stmt = $this->db->prepare("SELECT m.id, u.first_name as `from`, m.subject as preview, m.created_at, m.is_read FROM messages m JOIN users u ON m.sender_id = u.id WHERE m.recipient_id = ? ORDER BY m.created_at DESC LIMIT 3");
        $stmt->execute([$userId]);
        $messages = $stmt->fetchAll();

        // Formatting
        foreach ($recentBids as &$b) {
            $b['date'] = date('M j, Y', strtotime($b['created_at']));
            $b['amount'] = '$' . number_format((float)$b['amount']);
        }

        foreach ($messages as &$m) {
            $m['time'] = date('M j, Y', strtotime($m['created_at']));
            $m['unread'] = $m['is_read'] ? false : true;
        }

        return [
            'stats' => [
                'activeBids' => $activeBids,
                'jobsCompleted' => $jobsCompleted,
                'totalEarned' => '$' . number_format((float)$totalEarned),
                'profileViews' => $profileViews,
            ],
            'recentBids' => $recentBids,
            'messages' => $messages,
        ];
    }

    private function getAdminDashboard(): array
    {
        // 1. Stats
        $stmt = $this->db->query("SELECT COUNT(*) FROM users");
        $totalUsers = $stmt->fetchColumn();

        $stmt = $this->db->query("SELECT COUNT(*) FROM projects WHERE status = 'open' OR status = 'in_progress'");
        $activeJobs = $stmt->fetchColumn();

        $stmt = $this->db->query("SELECT SUM(bid_amount) FROM bids WHERE status = 'accepted'");
        $revenue = $stmt->fetchColumn() ?: 0;

        $openDisputes = 0; // TBD if dispute table is added

        // 2. Recent Users
        $stmt = $this->db->query("SELECT id, first_name as name, role, is_active, created_at FROM users ORDER BY created_at DESC LIMIT 4");
        $recentUsers = $stmt->fetchAll();

        // 3. Recent Projects
        $stmt = $this->db->query("SELECT id, title, status, budget_max as budget, created_at, (SELECT COUNT(*) FROM bids WHERE project_id = projects.id) as bids_count FROM projects ORDER BY created_at DESC LIMIT 3");
        $recentProjects = $stmt->fetchAll();

        foreach ($recentUsers as &$u) {
            $u['joined'] = date('M j, Y', strtotime($u['created_at']));
            $u['status'] = $u['is_active'] ? 'Active' : 'Pending';
            $u['jobs'] = 0; // Mock until query is ready
        }
        
        foreach ($recentProjects as &$p) {
            $p['date'] = date('M j, Y', strtotime($p['created_at']));
            $p['budget'] = '$' . number_format((float)$p['budget']);
            $p['bids'] = (int)$p['bids_count'];
        }

        return [
            'stats' => [
                'totalUsers' => number_format((float)$totalUsers),
                'activeJobs' => $activeJobs,
                'revenue' => '$' . number_format((float)$revenue),
                'openDisputes' => $openDisputes,
            ],
            'recentUsers' => $recentUsers,
            'recentProjects' => $recentProjects,
        ];
    }
}
