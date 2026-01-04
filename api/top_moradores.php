<?php
declare(strict_types=1);
require __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');

try {
  $stmt = $pdo->query("
    SELECT id, nome, saldo
    FROM moradores
    WHERE nome <> 'Prefeitura de End City'
    ORDER BY saldo DESC
    LIMIT 10
  ");
  $rows = $stmt->fetchAll();

  echo json_encode(["top_moradores" => $rows], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode([
    "error" => "Falha ao buscar top moradores",
    "details" => $e->getMessage()
  ], JSON_UNESCAPED_UNICODE);
}
