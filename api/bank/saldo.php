<?php
declare(strict_types=1);
require __DIR__ . '/auth.php';
require __DIR__ . '/../db.php';

$id = (int)$_SESSION["morador_id"];

$stmt = $pdo->prepare("SELECT id, nome, saldo, salario, cpf FROM moradores WHERE id = ? LIMIT 1");
$stmt->execute([$id]);
$row = $stmt->fetch();

echo json_encode(["conta" => $row], JSON_UNESCAPED_UNICODE);
