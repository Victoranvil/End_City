<?php
declare(strict_types=1);
require __DIR__ . '/auth.php';
require __DIR__ . '/../db.php';

$deId = (int)$_SESSION["morador_id"];
$cpfDestino = trim($_POST["cpf_destino"] ?? "");
$valor = (float)($_POST["valor"] ?? 0);

if ($cpfDestino === "" || $valor <= 0) {
  http_response_code(400);
  echo json_encode(["error" => "CPF destino e valor válidos são obrigatórios"], JSON_UNESCAPED_UNICODE);
  exit;
}

$pdo->beginTransaction();
try {
  // destino
  $st = $pdo->prepare("SELECT id, nome FROM moradores WHERE cpf = ? LIMIT 1");
  $st->execute([$cpfDestino]);
  $dest = $st->fetch();
  if (!$dest) throw new RuntimeException("Destino não encontrado");

  $paraId = (int)$dest["id"];
  if ($paraId === $deId) throw new RuntimeException("Não pode transferir para você mesmo");

  // saldo do remetente (lock)
  $st = $pdo->prepare("SELECT saldo FROM moradores WHERE id = ? FOR UPDATE");
  $st->execute([$deId]);
  $saldoDe = (float)$st->fetch()["saldo"];

  if ($saldoDe < $valor) throw new RuntimeException("Saldo insuficiente");

  // atualiza saldos
  $pdo->prepare("UPDATE moradores SET saldo = saldo - ? WHERE id = ?")->execute([$valor, $deId]);
  $pdo->prepare("UPDATE moradores SET saldo = saldo + ? WHERE id = ?")->execute([$valor, $paraId]);

  // log
  $pdo->prepare("
    INSERT INTO transacoes(tipo, de_morador_id, para_morador_id, valor, descricao)
    VALUES('TRANSFERENCIA', ?, ?, ?, ?)
  ")->execute([$deId, $paraId, $valor, "Transferência BankEnd"]);

  $pdo->commit();
  echo json_encode(["ok" => true, "para" => $dest["nome"]], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
  $pdo->rollBack();
  http_response_code(400);
  echo json_encode(["error" => $e->getMessage()], JSON_UNESCAPED_UNICODE);
}
