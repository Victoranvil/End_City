<?php
declare(strict_types=1);
require __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');

try {
    $raw = file_get_contents('php://input');
    $body = json_decode($raw ?: '[]', true, 512, JSON_THROW_ON_ERROR);

    $cpfAdmin = trim((string)($body['cpf_admin'] ?? ''));
    $cpfMorador = trim((string)($body['cpf_morador'] ?? ''));

    if ($cpfAdmin === '' || $cpfMorador === '') {
        http_response_code(400);
        echo json_encode(['error' => 'cpf_admin e cpf_morador são obrigatórios.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // confere admin
    $adm = $pdo->prepare("SELECT id FROM moradores WHERE cpf = ? LIMIT 1");
    $adm->execute([$cpfAdmin]);
    if (!$adm->fetch()) {
        http_response_code(403);
        echo json_encode(['error' => 'CPF admin inválido.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $stmt = $pdo->prepare("DELETE FROM moradores WHERE cpf = ? LIMIT 1");
    $stmt->execute([$cpfMorador]);

    echo json_encode(['ok' => true, 'rows' => $stmt->rowCount()], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erro ao excluir morador', 'details' => $e->getMessage()], JSON_UNESCAPED_UNICODE);
}
