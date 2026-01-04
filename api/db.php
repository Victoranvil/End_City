<?php
// api/db.php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$DB_HOST = '127.0.0.1';
$DB_PORT = 3307;
$DB_NAME = 'end_city';
$DB_USER = 'root';
$DB_PASS = ''; // padrão do XAMPP geralmente é vazio

try {
    $pdo = new PDO(
        "mysql:host={$DB_HOST};port={$DB_PORT};dbname={$DB_NAME};charset=utf8mb4",
        $DB_USER,
        $DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "Falha ao conectar no banco",
        "details" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
    exit;
}
