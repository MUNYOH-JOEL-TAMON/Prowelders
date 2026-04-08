<?php
$ch = curl_init('http://localhost:8000/api/auth/register');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
$data = json_encode([
    'email' => 'client' . time() . '@example.com',
    'password' => 'Password123!',
    'first_name' => 'Alice',
    'last_name' => 'Smith',
    'role' => 'client'
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Content-Length: ' . strlen($data)
]);
$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
echo "HTTP Status: $httpcode\n";
echo "Response: $response\n";
