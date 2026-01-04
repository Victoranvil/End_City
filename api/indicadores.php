<?php
// api/indicadores.php
declare(strict_types=1);

require __DIR__ . '/db.php';

try {
    // Totais da cidade (a partir das áreas)
    $totais = $pdo->query("
        SELECT
            COALESCE(SUM(investimento_total), 0) AS investimento_total,
            COALESCE(SUM(arrecadacao_total), 0) AS arrecadacao_total
        FROM areas
    ")->fetch();

    // População / idade média (a partir de moradores)
    $pop = $pdo->query("
        SELECT
            COUNT(*) AS populacao,
            ROUND(AVG(idade), 1) AS idade_media
        FROM moradores
    ")->fetch();

    // Morador mais rico (por patrimônio)
    $rico = $pdo->query("
        SELECT nome, patrimonio
        FROM moradores
        ORDER BY patrimonio DESC
        LIMIT 1
    ")->fetch();

    // Salários (massa e média)
    $sal = $pdo->query("
        SELECT
            COALESCE(SUM(salario), 0) AS massa_salarial_total,
            ROUND(AVG(salario), 2) AS salario_medio
        FROM moradores
    ")->fetch();

    // Morador com maior salário
    $topSal = $pdo->query("
        SELECT nome, salario
        FROM moradores
        ORDER BY salario DESC
        LIMIT 1
    ")->fetch();

    echo json_encode([
        "investimento_total" => (float)$totais["investimento_total"],
        "arrecadacao_total"  => (float)$totais["arrecadacao_total"],

        "populacao"          => (int)$pop["populacao"],
        "idade_media"        => $pop["idade_media"] !== null ? (float)$pop["idade_media"] : null,

        "morador_mais_rico"  => $rico ? [
            "nome" => $rico["nome"],
            "patrimonio" => (float)$rico["patrimonio"]
        ] : null,

        "massa_salarial_total" => (float)$sal["massa_salarial_total"],
        "salario_medio"        => $sal["salario_medio"] !== null ? (float)$sal["salario_medio"] : null,

        "morador_maior_salario" => $topSal ? [
            "nome" => $topSal["nome"],
            "salario" => (float)$topSal["salario"]
        ] : null


        
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "Falha ao gerar indicadores",
        "details" => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}

