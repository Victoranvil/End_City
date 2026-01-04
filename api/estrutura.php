<?php
// api/estrutura.php
declare(strict_types=1);

require __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');

try {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(["error" => "Parâmetro id inválido"], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // Estrutura + área + planejados + reais
    $stmt = $pdo->prepare("
        SELECT
            e.id,
            e.nome,
            a.nome AS area,
            e.investimento,
            e.arrecadacao,
            e.funcionarios AS funcionarios_planejados,
            (SELECT COUNT(*) FROM moradores m WHERE m.estrutura_id = e.id) AS funcionarios_reais
        FROM estruturas e
        JOIN areas a ON a.id = e.area_id
        WHERE e.id = ?
        LIMIT 1
    ");
    $stmt->execute([$id]);
    $estrutura = $stmt->fetch();

    if (!$estrutura) {
        http_response_code(404);
        echo json_encode(["error" => "Estrutura não encontrada"], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // ✅ Lista de moradores que trabalham nessa estrutura (ignorando a Prefeitura)
    $stmt2 = $pdo->prepare("
        SELECT
            m.id,
            m.nome,
            m.idade,
            m.cargo,
            m.salario,
            m.saldo
        FROM moradores m
        WHERE m.estrutura_id = ?
          AND m.nome <> 'Prefeitura de End City'
        ORDER BY m.salario DESC, m.nome ASC
    ");
    $stmt2->execute([$id]);
    $moradores = $stmt2->fetchAll();

    echo json_encode([
        "estrutura" => $estrutura,
        "moradores" => $moradores
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "Falha ao buscar estrutura",
        "details" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
