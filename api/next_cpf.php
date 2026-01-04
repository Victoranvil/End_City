<?php
// api/next_cpf.php
declare(strict_types=1);

require __DIR__ . '/db.php';

try {
    // Pega o maior CPF (apenas dígitos) e soma 1
    $row = $pdo->query("
        SELECT MAX(CAST(REPLACE(REPLACE(REPLACE(cpf,'.',''),'-',''),' ','') AS UNSIGNED)) AS max_cpf
        FROM moradores
    ")->fetch();

    $max = isset($row["max_cpf"]) && $row["max_cpf"] !== null ? (int)$row["max_cpf"] : 0;
    $next = $max + 1;

    // garante 11 dígitos com zero à esquerda
    $digits = str_pad((string)$next, 11, "0", STR_PAD_LEFT);

    // formata: 000.000.000-00
    $cpf = substr($digits, 0, 3) . "." . substr($digits, 3, 3) . "." . substr($digits, 6, 3) . "-" . substr($digits, 9, 2);

    echo json_encode([
        "cpf_digits" => $digits,
        "cpf" => $cpf
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "Falha ao gerar próximo CPF",
        "details" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
