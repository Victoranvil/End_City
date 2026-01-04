<?php
// api/areas.php
declare(strict_types=1);

require __DIR__ . '/db.php';

try {
    $stmt = $pdo->query("
        SELECT id, nome, investimento_total, arrecadacao_total
        FROM areas
        ORDER BY investimento_total DESC
    ");
    $areas = $stmt->fetchAll();

    echo json_encode([
        "areas" => array_map(function($a) {
            return [
                "id" => (int)$a["id"],
                "nome" => $a["nome"],
                "investimento_total" => (float)$a["investimento_total"],
                "arrecadacao_total" => (float)$a["arrecadacao_total"]
            ];
        }, $areas)
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "Falha ao listar áreas",
        "details" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
