<?php
declare(strict_types=1);
header("Content-Type: application/json; charset=utf-8");
require __DIR__ . '/db.php';

$area_id = (int)($_POST["area_id"] ?? 0);
$valor   = (float)($_POST["valor"] ?? 0);

if ($area_id <= 0 || $valor <= 0) {
  http_response_code(400);
  echo json_encode(["error" => "Área e valor válidos são obrigatórios"], JSON_UNESCAPED_UNICODE);
  exit;
}

$pdo->beginTransaction();
try {
  // atualiza investimento da área
  $stmt = $pdo->prepare("UPDATE areas SET investimento_total = investimento_total + ? WHERE id = ?");
  $stmt->execute([$valor, $area_id]);

  // opcional: logar como transação (sem morador)
  $pdo->prepare("
    INSERT INTO transacoes(tipo, de_morador_id, para_morador_id, valor, descricao)
    VALUES('INVESTIMENTO_CIDADE', NULL, NULL, ?, ?)
  ")->execute([$valor, "Investimento público na cidade (área_id={$area_id})"]);

  $pdo->commit();
  echo json_encode(["ok" => true], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
  $pdo->rollBack();
  http_response_code(500);
  echo json_encode(["error" => $e->getMessage()], JSON_UNESCAPED_UNICODE);
}
