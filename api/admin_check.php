<?php
declare(strict_types=1);

require __DIR__ . '/db.php';

function admin_autorizado(PDO $pdo, string $cpfAdmin): bool {
    $cpfAdmin = trim($cpfAdmin);
    if ($cpfAdmin === '') return false;

    $stmt = $pdo->prepare("SELECT 1 FROM moradores WHERE nome = 'Prefeitura de End City' AND cpf = ? LIMIT 1");
    $stmt->execute([$cpfAdmin]);
    return (bool)$stmt->fetchColumn();
}
