<?php
declare(strict_types=1);
require __DIR__ . '/auth.php';
require __DIR__ . '/../db.php';

$id = (int)$_SESSION["morador_id"];

$stmt = $pdo->prepare("
  SELECT t.id, t.tipo, t.valor, t.descricao, t.created_at,
         m1.nome AS de_nome, m2.nome AS para_nome
  FROM transacoes t
  LEFT JOIN moradores m1 ON m1.id = t.de_morador_id
  LEFT JOIN moradores m2 ON m2.id = t.para_morador_id
  WHERE t.de_morador_id = ? OR t.para_morador_id = ?
  ORDER BY t.created_at DESC
  LIMIT 30
");
$stmt->execute([$id, $id]);

echo json_encode(["extrato" => $stmt->fetchAll()], JSON_UNESCAPED_UNICODE);
