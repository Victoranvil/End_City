<?php
declare(strict_types=1);
session_start();
header("Content-Type: application/json; charset=utf-8");

require __DIR__ . '/../db.php';

$nome = trim($_POST["nome"] ?? "");
$cpf  = trim($_POST["cpf"] ?? "");

if ($nome === "" || $cpf === "") {
  http_response_code(400);
  echo json_encode(["error" => "Informe nome e CPF"], JSON_UNESCAPED_UNICODE);
  exit;
}

$stmt = $pdo->prepare("SELECT id, nome FROM moradores WHERE nome = ? AND cpf = ? LIMIT 1");
$stmt->execute([$nome, $cpf]);
$user = $stmt->fetch();

if (!$user) {
  http_response_code(401);
  echo json_encode(["error" => "Login inválido"], JSON_UNESCAPED_UNICODE);
  exit;
}

$_SESSION["morador_id"] = (int)$user["id"];
$_SESSION["morador_nome"] = $user["nome"];

echo json_encode(["ok" => true, "nome" => $user["nome"]], JSON_UNESCAPED_UNICODE);
