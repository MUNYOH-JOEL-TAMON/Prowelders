<?php

require_once __DIR__ . '/vendor/autoload.php';

use App\Utils\EnvLoader;
use App\Config\Database;

EnvLoader::load(__DIR__ . '/.env');

try {
    $db = Database::getConnection();
    echo "Database connection successful!\n";
    
    // Check tables
    $stmt = $db->query("SHOW TABLES");
    $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
    echo "Found " . count($tables) . " tables:\n";
    foreach ($tables as $table) {
        echo "- $table\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
