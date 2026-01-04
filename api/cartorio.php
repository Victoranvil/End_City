<?php
declare(strict_types=1);

require __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');

try {
    $stmt = $pdo->query("
        SELECT
            m.id,
            m.nome,
            m.cpf,
            m.idade,
            m.cargo,
            m.residencia,
            m.salario,
            m.saldo,
            e.nome AS estrutura,
            a.nome AS area
        FROM moradores m
        LEFT JOIN estruturas e ON e.id = m.estrutura_id
        LEFT JOIN areas a ON a.id = e.area_id
        WHERE m.nome <> 'Prefeitura de End City'
        ORDER BY a.nome ASC, e.nome ASC, m.nome ASC
    ");

    $moradores = $stmt->fetchAll();

    echo json_encode([
        'moradores' => $moradores
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Erro ao carregar cartório',
        'details' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
