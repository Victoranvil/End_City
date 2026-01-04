<?php
// api/estruturas.php
declare(strict_types=1);

require __DIR__ . '/db.php';

try {
    $stmt = $pdo->query("
        SELECT
            e.id, e.nome, a.nome AS area,
            e.investimento, e.arrecadacao,
            e.funcionarios AS funcionarios_planejados,
            (SELECT COUNT(*) FROM moradores m WHERE m.estrutura_id = e.id) AS funcionarios_reais
        FROM estruturas e
        JOIN areas a ON a.id = e.area_id
        ORDER BY e.investimento DESC
    ");
    $rows = $stmt->fetchAll();

    echo json_encode(["estruturas" => $rows], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "Falha ao listar estruturas",
        "details" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
