<?php
declare(strict_types=1);
session_start();

if (!isset($_SESSION["morador_id"])) {
  http_response_code(401);
  echo json_encode(["error" => "Não autenticado"], JSON_UNESCAPED_UNICODE);
  exit;
}
