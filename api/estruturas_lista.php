<?php
declare(strict_types=1);

require __DIR__ . '/db.php';
header('Content-Type: application/json; charset=utf-8');

try {
    $stmt = $pdo->query("
        SELECT e.id, e.nome, a.nome AS area
        FROM estruturas e
        JOIN areas a ON a.id = e.area_id
        ORDER BY a.nome ASC, e.nome ASC
    ");
    echo json_encode(["estruturas" => $stmt->fetchAll()], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(["error" => "Erro ao listar estruturas"], JSON_UNESCAPED_UNICODE);
}
