<?php
// api/moradores_update.php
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

/**
 * Aceita:
 * - "000.000.000-00"
 * - "00000000000"
 * Retorna no formato "000.000.000-00" ou string vazia se inválido.
 */
function normalizeCPF(string $cpf): string {
  $digits = preg_replace('/\D+/', '', $cpf);
  if (strlen($digits) !== 11) return '';
  return substr($digits, 0, 3) . "." . substr($digits, 3, 3) . "." . substr($digits, 6, 3) . "-" . substr($digits, 9, 2);
}

try {
  $in = readInput();

  // CPF admin
  $cpfAdmin = trim((string)($in['cpf_admin'] ?? ''));
  $cpfAdmin = normalizeCPF($cpfAdmin);

  if ($cpfAdmin !== '000.000.000-00') {
    respond(401, ['error' => 'CPF admin inválido (Prefeitura).']);
  }

  // CPF do morador (compatível com: cpf OU cpf_morador)
  $cpfMoradorRaw = (string)($in['cpf_morador'] ?? ($in['cpf'] ?? ''));
  $cpfMorador = normalizeCPF(trim($cpfMoradorRaw));

  if ($cpfMorador === '') {
    respond(422, ['error' => 'CPF do morador inválido.']);
  }

  // Buscar morador atual (garante que existe)
  $cur = $pdo->prepare("SELECT * FROM moradores WHERE cpf = ? LIMIT 1");
  $cur->execute([$cpfMorador]);
  $current = $cur->fetch();
  if (!$current) {
    respond(404, ['error' => 'Morador não encontrado.']);
  }

  // Proteção opcional: não editar prefeitura por aqui
  if (($current['nome'] ?? '') === 'Prefeitura de End City') {
    respond(400, ['error' => 'Não é permitido editar a Prefeitura aqui.']);
  }

  $sets = [];
  $params = [];

  // ------- Compatibilidade com seu JS atual -------
  // JS manda: novo_nome, nova_idade, nova_estrutura_id, novo_salario, novo_saldo, novo_patrimonio, novo_cargo, nova_residencia
  // Também aceita os nomes antigos: nome, idade, estrutura_id, salario, saldo, patrimonio, cargo, residencia

  $nome = trim((string)($in['novo_nome'] ?? ($in['nome'] ?? '')));
  if ($nome !== '') {
    $sets[] = "nome = :nome";
    $params[':nome'] = $nome;
  }

  $idadeRaw = $in['nova_idade'] ?? ($in['idade'] ?? null);
  if ($idadeRaw !== '' && $idadeRaw !== null) {
    if (!is_numeric($idadeRaw) || (int)$idadeRaw <= 0) {
      respond(422, ['error' => 'Idade inválida.']);
    }
    $sets[] = "idade = :idade";
    $params[':idade'] = (int)$idadeRaw;
  }

  $eid = $in['nova_estrutura_id'] ?? ($in['estrutura_id'] ?? null);
  // Se vier vazio, NÃO ALTERA
  if ($eid !== '' && $eid !== null) {
    if (!is_numeric($eid)) respond(422, ['error' => 'estrutura_id inválido.']);
    $sets[] = "estrutura_id = :estrutura_id";
    $params[':estrutura_id'] = (int)$eid;
  }

  foreach ([
    'salario'    => ['novo_salario', 'salario'],
    'saldo'      => ['novo_saldo', 'saldo'],
    'patrimonio' => ['novo_patrimonio', 'patrimonio'],
  ] as $field => $keys) {
    $v = null;
    foreach ($keys as $k) {
      if (array_key_exists($k, $in)) { $v = $in[$k]; break; }
    }

    // Se veio vazio, NÃO ALTERA (não vira 0)
    if ($v !== '' && $v !== null) {
      if (!is_numeric($v)) respond(422, ['error' => "{$field} inválido."]);
      $sets[] = "{$field} = :{$field}";
      $params[":{$field}"] = (float)$v;
    }
  }

  $cargo = trim((string)($in['novo_cargo'] ?? ($in['cargo'] ?? '')));
  if ($cargo !== '') {
    $sets[] = "cargo = :cargo";
    $params[':cargo'] = $cargo;
  }

  $residencia = trim((string)($in['nova_residencia'] ?? ($in['residencia'] ?? '')));
  if ($residencia !== '') {
    $sets[] = "residencia = :residencia";
    $params[':residencia'] = $residencia;
  }

  if (!$sets) {
    respond(422, ['error' => 'Nenhum campo preenchido para atualizar.']);
  }

  $sql = "UPDATE moradores SET " . implode(", ", $sets) . " WHERE cpf = :cpf";
  $params[':cpf'] = $cpfMorador;

  $upd = $pdo->prepare($sql);
  $upd->execute($params);

  respond(200, [
    'ok' => true,
    'message' => 'Alterações salvas!'
  ]);

} catch (Throwable $e) {
  respond(500, [
    'error' => 'Erro ao editar morador',
    'details' => $e->getMessage()
  ]);
}
