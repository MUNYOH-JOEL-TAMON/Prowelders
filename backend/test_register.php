<?php
require_once __DIR__ . '/vendor/autoload.php';
ini_set('display_errors', 1);
error_reporting(E_ALL);
use App\Utils\EnvLoader;
use App\Models\User;
EnvLoader::load(__DIR__ . '/.env');
$user = new User();
try {
    $result = $user->create([
        'email' => 'test' . time() . '@example.com',
        'password_hash' => 'hash',
        'first_name' => 'John',
        'last_name' => 'Doe',
        'phone' => '123456',
        'role' => 'client',
        'email_verification_token' => 'abc',
        'preferred_language' => 'en'
    ]);
    if ($result) {
        echo "User registered with ID: $result\n";
    } else {
        echo "User registration failed. No exception thrown.\n";
    }
} catch (\Exception $e) {
    echo "Exception: " . $e->getMessage() . "\n";
}
