<?php
declare(strict_types=1);
header("Content-Type: application/json; charset=utf-8");
require __DIR__ . "/auth.php";
echo json_encode([
  "morador_id" => $_SESSION["morador_id"],
  "nome" => $_SESSION["morador_nome"]
], JSON_UNESCAPED_UNICODE);
