<?php
// api/moradores_create.php
declare(strict_types=1);

require __DIR__ . '/db.php';
header('Content-Type: application/json; charset=utf-8');

function respond(int $code, array $payload): void {
  http_response_code($code);
  echo json_encode($payload, JSON_UNESCAPED_UNICODE);
  exit;
}

function readInput(): array {
  $raw = file_get_contents('php://input');
  if ($raw) {
    $json = json_decode($raw, true);
    if (is_array($json)) return $json;
  }
  return $_POST ?: [];
}

function isValidCPFFormat(string $cpf): bool {
  return (bool)preg_match('/^\d{3}\.\d{3}\.\d{3}-\d{2}$/', $cpf);
}

try {
  $in = readInput();

  $cpfAdmin = trim((string)($in['cpf_admin'] ?? ''));
  $nome     = trim((string)($in['nome'] ?? ''));
  $cpf      = trim((string)($in['cpf'] ?? ''));
  $idade    = $in['idade'] ?? null;

  $estruturaId = $in['estrutura_id'] ?? null;
  $salario     = $in['salario'] ?? null;
  $saldo       = $in['saldo'] ?? null;
  $patrimonio  = $in['patrimonio'] ?? null;

  $cargo      = trim((string)($in['cargo'] ?? ''));
  $residencia = trim((string)($in['residencia'] ?? ''));

  // Admin check (Prefeitura)
  if ($cpfAdmin !== '000.000.000-00') {
    respond(401, ['error' => 'CPF admin inválido (Prefeitura).']);
  }

  // Obrigatórios
  if ($nome === '' || $cpf === '' || $cargo === '' || $residencia === '') {
    respond(422, ['error' => 'Preencha todos os campos.']);
  }

  if (!isValidCPFFormat($cpf)) {
    respond(422, ['error' => 'CPF inválido. Use o formato 000.000.000-00.']);
  }

  if (!is_numeric($idade) || (int)$idade <= 0) {
    respond(422, ['error' => 'Idade inválida.']);
  }
  $idade = (int)$idade;

  // Numéricos obrigatórios
  foreach (['salario' => $salario, 'saldo' => $saldo, 'patrimonio' => $patrimonio] as $k => $v) {
    if ($v === null || $v === '' || !is_numeric($v)) {
      respond(422, ['error' => "Preencha {$k} corretamente."]);
    }
  }
  $salario    = (float)$salario;
  $saldo      = (float)$saldo;
  $patrimonio = (float)$patrimonio;

  // Estrutura pode ser nula
  if ($estruturaId === '' || $estruturaId === null) {
    $estruturaId = null;
  } else {
    if (!is_numeric($estruturaId)) respond(422, ['error' => 'estrutura_id inválido.']);
    $estruturaId = (int)$estruturaId;
  }

  // CPF único
  $stmt = $pdo->prepare("SELECT 1 FROM moradores WHERE cpf = ? LIMIT 1");
  $stmt->execute([$cpf]);
  if ($stmt->fetchColumn()) {
    respond(409, ['error' => 'Já existe um morador com esse CPF.']);
  }

  // Insert
  $ins = $pdo->prepare("
    INSERT INTO moradores (nome, cpf, idade, patrimonio, estrutura_id, salario, saldo, cargo, residencia)
    VALUES (:nome, :cpf, :idade, :patrimonio, :estrutura_id, :salario, :saldo, :cargo, :residencia)
  ");

  $ins->execute([
    ':nome'        => $nome,
    ':cpf'         => $cpf,
    ':idade'       => $idade,
    ':patrimonio'  => $patrimonio,
    ':estrutura_id'=> $estruturaId,
    ':salario'     => $salario,
    ':saldo'       => $saldo,
    ':cargo'       => $cargo,
    ':residencia'  => $residencia,
  ]);

  respond(201, [
    'ok' => true,
    'id' => (int)$pdo->lastInsertId(),
    'message' => 'Morador criado com sucesso.'
  ]);

} catch (Throwable $e) {
  respond(500, [
    'error' => 'Erro ao criar morador',
    'details' => $e->getMessage()
  ]);
}
