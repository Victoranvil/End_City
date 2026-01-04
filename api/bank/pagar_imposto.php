<?php
declare(strict_types=1);
require __DIR__ . '/auth.php';
require __DIR__ . '/../db.php';

$moradorId = (int)$_SESSION["morador_id"];

$pref = $pdo->query("SELECT id FROM moradores WHERE cpf='000.000.000-00' LIMIT 1")->fetch();
$prefId = (int)$pref["id"];

$pdo->beginTransaction();
try {
  // lock morador
  $st = $pdo->prepare("SELECT salario, saldo FROM moradores WHERE id = ? FOR UPDATE");
  $st->execute([$moradorId]);
  $m = $st->fetch();

  $salario = (float)$m["salario"];
  $saldo   = (float)$m["saldo"];

  $valor = round($salario * 0.05, 2);

  if ($valor <= 0) throw new RuntimeException("Salário inválido para imposto");
  if ($saldo < $valor) throw new RuntimeException("Saldo insuficiente para pagar imposto");

  // atualiza saldos
  $pdo->prepare("UPDATE moradores SET saldo = saldo - ? WHERE id = ?")->execute([$valor, $moradorId]);
  $pdo->prepare("UPDATE moradores SET saldo = saldo + ? WHERE id = ?")->execute([$valor, $prefId]);

  // log
  $pdo->prepare("
    INSERT INTO transacoes(tipo, de_morador_id, para_morador_id, valor, descricao)
    VALUES('IMPOSTO', ?, ?, ?, ?)
  ")->execute([$moradorId, $prefId, $valor, "Imposto 5% (salário)"]);

  $pdo->commit();
  echo json_encode(["ok" => true, "valor" => $valor], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
  $pdo->rollBack();
  http_response_code(400);
  echo json_encode(["error" => $e->getMessage()], JSON_UNESCAPED_UNICODE);
}
