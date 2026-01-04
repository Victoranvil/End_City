// ================= CARTÓRIO (Tabela + Admin) =================

// ---------- Utils ----------
function formatBRL(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function normalizarTexto(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function setMsg(id, text, ok = true) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.style.color = ok ? "green" : "crimson";
}

function setMsgAutoClear(id, text, ok = true, ms = 2000) {
  setMsg(id, text, ok);
  if (ms > 0) {
    setTimeout(() => setMsg(id, ""), ms);
  }
}


function v(id) {
  return (document.getElementById(id)?.value ?? "").toString();
}

function setv(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  el.value = value;
}

// ---------- API base automática ----------
function getApiBase() {
  const p = window.location.pathname;

  // /site_cidade/paginas_site/cartorio.html
  if (p.includes("/paginas_site/")) return "../../api/";

  // /site_cidade/sites_estruturas/.../cartorio.html
  if (p.includes("/sites_estruturas/")) return "../../../api/";

  // fallback
  return "../api/";
}
const API = getApiBase();

// ---------- Residências (rua + número prontas) ----------
const RESIDENCIAS = [
  "Av. Central (Principal), 10",
  "Av. Central (Principal), 55",
  "Av. Central (Principal), 120",
  "Av. da Integração, 18",
  "Av. da Integração, 90",
  "Rua das Palmeiras, 7",
  "Rua das Palmeiras, 44",
  "Rua do Lago, 12",
  "Rua do Lago, 101",
  "Rua Peixeira, 90",
  "Rua Peixeira, 152",
  "Rua do Mercado, 5",
  "Rua do Mercado, 63",
  "Rua do Estádio, 20",
  "Rua do Estádio, 88",
];

function preencherSelectResidencias() {
  const selectCreate = document.getElementById("create-residencia");
  const selectEdit = document.getElementById("edit-residencia");

  const preencher = (sel) => {
    if (!sel) return;
    // evita duplicar
    const jaTem = sel.querySelectorAll("option").length > 1;
    if (jaTem) return;

    RESIDENCIAS.forEach((r) => {
      const opt = document.createElement("option");
      opt.value = r;
      opt.textContent = r;
      sel.appendChild(opt);
    });
  };

  preencher(selectCreate);
  preencher(selectEdit);
}

// ---------- Fetch JSON seguro (ACEITA OPTIONS!) ----------
async function fetchJSONSafe(url, options = undefined) {
  const res = await fetch(url, { cache: "no-store", ...(options || {}) });
  const raw = await res.text();

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    console.error("Resposta não-JSON em:", url, "\nResposta bruta:\n", raw);
    throw new Error("Resposta inválida do servidor (não é JSON).");
  }

  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

// ---------- Next CPF (auto-preencher só no CPF do MORADOR) ----------
async function fetchNextCPF() {
  const data = await fetchJSONSafe(`${API}next_cpf.php`);
  const cpf = data.cpf || data.next_cpf || data.proximo_cpf || "";
  if (!cpf) throw new Error("next_cpf.php não retornou o CPF.");
  return cpf;
}

async function preencherNextCPFNoCreate({ force = false } = {}) {
  const inp = document.getElementById("create-cpf");
  if (!inp) return;

  if (!force && String(inp.value || "").trim()) return;

  try {
    const cpf = await fetchNextCPF();
    inp.value = cpf;
  } catch (e) {
    // não quebra o sistema se falhar
    console.warn(e.message);
  }
}

// ---------- Estado da tabela ----------
let moradoresCache = [];
let moradoresVisiveis = [];
let ordemAtual = "cpf"; // "cpf" | "nome"

// paginação
let paginaAtual = 1;
const TAM_PAGINA = 50;

// ---------- Fetch ----------
async function fetchMoradores() {
  const data = await fetchJSONSafe(`${API}cartorio.php`);
  return data.moradores || [];
}

async function fetchEstruturas() {
  try {
    const data = await fetchJSONSafe(`${API}estruturas_lista.php`);
    return data.estruturas || [];
  } catch {
    return [];
  }
}

// ---------- Ordenação ----------
function ordenarMoradores() {
  if (ordemAtual === "cpf") {
    moradoresCache.sort((a, b) =>
      normalizarTexto(a.cpf).localeCompare(normalizarTexto(b.cpf), "pt-BR")
    );
  } else {
    moradoresCache.sort((a, b) =>
      normalizarTexto(a.nome).localeCompare(normalizarTexto(b.nome), "pt-BR")
    );
  }
}

// ---------- UI (paginação) ----------
function atualizarPaginacaoUI(total) {
  const totalPaginas = Math.max(1, Math.ceil(total / TAM_PAGINA));

  const info = document.getElementById("pagina-info");
  const prev = document.getElementById("btn-prev");
  const next = document.getElementById("btn-next");

  if (info)
    info.textContent = `Página ${paginaAtual} de ${totalPaginas} (${total} registros)`;
  if (prev) prev.disabled = paginaAtual <= 1;
  if (next) next.disabled = paginaAtual >= totalPaginas;
}

// ---------- Render da tabela ----------
function renderTabela(moradores) {
  const tbody = document.getElementById("tabela-cartorio-body");
  if (!tbody) return;

  moradoresVisiveis = moradores;

  const total = moradoresVisiveis.length;
  const totalPaginas = Math.max(1, Math.ceil(total / TAM_PAGINA));
  if (paginaAtual > totalPaginas) paginaAtual = totalPaginas;

  const ini = (paginaAtual - 1) * TAM_PAGINA;
  const fim = ini + TAM_PAGINA;
  const pagina = moradoresVisiveis.slice(ini, fim);

  if (!pagina.length) {
    tbody.innerHTML = `<tr><td colspan="10">Nenhum morador encontrado</td></tr>`;
    atualizarPaginacaoUI(total);
    return;
  }

  tbody.innerHTML = pagina
    .map(
      (m, idx) => `
      <tr>
        <td class="col-idx">${ini + idx + 1}</td>
        <td><strong>${m.nome ?? "—"}</strong></td>
        <td class="col-cpf">${m.cpf ?? "—"}</td>
        <td>${m.idade ?? "—"}</td>
        <td>${m.cargo ?? "—"}</td>
        <td>${m.residencia ?? "—"}</td>
        <td>${m.area ?? "—"}</td>
        <td>${m.estrutura ?? "—"}</td>
        <td class="col-money">${formatBRL(m.salario)}</td>
        <td class="col-money">${formatBRL(m.saldo)}</td>
      </tr>
    `
    )
    .join("");

  atualizarPaginacaoUI(total);
}

// ---------- Recarregar ----------
async function recarregarTabela() {
  moradoresCache = await fetchMoradores();
  ordenarMoradores();
  paginaAtual = 1;
  renderTabela(moradoresCache);
}

// ---------- Filtro ----------
function aplicarFiltro() {
  const termo = normalizarTexto(v("filtro-cartorio")).trim();
  paginaAtual = 1;

  if (!termo) return renderTabela(moradoresCache);

  const filtrados = moradoresCache.filter((m) => {
    const nome = normalizarTexto(m.nome);
    const cpf = normalizarTexto(m.cpf);
    const cargo = normalizarTexto(m.cargo);
    const residencia = normalizarTexto(m.residencia);
    const area = normalizarTexto(m.area);
    const estrutura = normalizarTexto(m.estrutura);

    return (
      nome.includes(termo) ||
      cpf.includes(termo) ||
      cargo.includes(termo) ||
      residencia.includes(termo) ||
      area.includes(termo) ||
      estrutura.includes(termo)
    );
  });

  renderTabela(filtrados);
}

// ---------- Limpar formulários ----------
function limparCreate({ manterCpf = true, manterCpfAdmin = true } = {}) {
  const cpfAtual = v("create-cpf");
  const adminAtual = v("admin-cpf-create");

  setv("create-nome", "");
  setv("create-idade", "");
  setv("create-estrutura", "");
  setv("create-salario", "");
  setv("create-saldo", "");
  setv("create-patrimonio", "");
  setv("create-cargo", "");
  setv("create-residencia", "");

  setMsg("msg-create", "");

  if (manterCpf) setv("create-cpf", cpfAtual);
  else setv("create-cpf", "");

  if (manterCpfAdmin) setv("admin-cpf-create", adminAtual);
  else setv("admin-cpf-create", "");
}

function limparEdit({ manterCpfAdmin = true } = {}) {
  const adminAtual = v("admin-cpf-edit");

  setv("edit-cpf", "");
  setv("edit-nome", "");
  setv("edit-idade", "");
  setv("edit-estrutura", "");
  setv("edit-salario", "");
  setv("edit-saldo", "");
  setv("edit-patrimonio", "");
  setv("edit-cargo", "");
  setv("edit-residencia", "");

  setMsg("msg-edit", "");

  if (manterCpfAdmin) setv("admin-cpf-edit", adminAtual);
  else setv("admin-cpf-edit", "");
}

function limparDelete({ manterCpfAdmin = true } = {}) {
  const adminAtual = v("admin-cpf-delete");

  setv("delete-cpf", "");
  setMsg("msg-delete", "");

  if (manterCpfAdmin) setv("admin-cpf-delete", adminAtual);
  else setv("admin-cpf-delete", "");
}

// ---------- Admin (CRUD) ----------
function setupAdmin() {
  const btnCriar = document.getElementById("btn-criar-morador");
  const btnEditar = document.getElementById("btn-editar-morador");
  const btnExcluir = document.getElementById("btn-excluir-morador");
  const btnLimparCreate = document.getElementById("btn-limpar-create");

  // Limpar (CREATE)
  if (btnLimparCreate) {
    btnLimparCreate.addEventListener("click", async () => {
      limparCreate({ manterCpf: true, manterCpfAdmin: true });
      await preencherNextCPFNoCreate(); // mantém o CPF preenchido
    });
  }

  // Criar (obrigatório todos os campos)
  if (btnCriar) {
    btnCriar.addEventListener("click", async () => {
      setMsg("msg-create", "Enviando...", true);

      // CPF do morador pode ser auto-preenchido, mas sem mexer no admin
      await preencherNextCPFNoCreate();

      const payload = {
        cpf_admin: v("admin-cpf-create").trim(),
        nome: v("create-nome").trim(),
        cpf: v("create-cpf").trim(),
        idade: v("create-idade").trim(),
        estrutura_id: v("create-estrutura").trim(), // pode ser ""
        salario: v("create-salario").trim(),
        saldo: v("create-saldo").trim(),
        patrimonio: v("create-patrimonio").trim(),
        cargo: v("create-cargo").trim(),
        residencia: v("create-residencia").trim(),
      };

      const obrigatorios = [
        payload.cpf_admin,
        payload.nome,
        payload.cpf,
        payload.idade,
        payload.salario,
        payload.saldo,
        payload.patrimonio,
        payload.cargo,
        payload.residencia,
      ];

      if (obrigatorios.some((x) => !x)) {
        setMsg("msg-create", "❌ Preencha todos os campos.", false);
        return;
      }

      try {
        await fetchJSONSafe(`${API}moradores_create.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        setMsgAutoClear("msg-create", "✅ Morador criado com sucesso!", true, 2500);

        await recarregarTabela();

        // limpa tudo, mas mantém CPF admin
        limparCreate({ manterCpf: false, manterCpfAdmin: true });

        // pega o próximo CPF pro próximo cadastro
        await preencherNextCPFNoCreate({ force: true });
      } catch (e) {
        console.error(e);
        setMsg("msg-create", `❌ ${e.message}`, false);
      }
    });
  }

  // Editar (mantém dados se campo vier vazio — seu PHP já faz isso)
  if (btnEditar) {
    btnEditar.addEventListener("click", async () => {
      setMsg("msg-edit", "Salvando...", true);

      const cpfAdmin = v("admin-cpf-edit").trim();
      const cpfMorador = v("edit-cpf").trim();

      if (!cpfAdmin || !cpfMorador) {
        setMsg("msg-edit", "❌ Preencha o CPF admin e o CPF do morador.", false);
        return;
      }

      const payload = {
        cpf_admin: cpfAdmin,
        cpf: cpfMorador, // ✅ exatamente como moradores_update.php espera

        nome: v("edit-nome").trim(),
        idade: v("edit-idade").trim(),
        estrutura_id: v("edit-estrutura").trim(),
        salario: v("edit-salario").trim(),
        saldo: v("edit-saldo").trim(),
        patrimonio: v("edit-patrimonio").trim(),
        cargo: v("edit-cargo").trim(),
        residencia: v("edit-residencia").trim(),
      };

      // seu HTML tem a opção "NULL" para “sem estrutura”
      if (payload.estrutura_id === "NULL") payload.estrutura_id = null;

      try {
        const data = await fetchJSONSafe(`${API}moradores_update.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        setMsgAutoClear("msg-edit", data.message ? `✅ ${data.message}` : "✅ Alterações salvas!", true, 2500);

        await recarregarTabela();

        // limpa formulário de editar (mantém CPF admin)
        limparEdit({ manterCpfAdmin: true });
      } catch (e) {
        console.error(e);
        setMsg("msg-edit", `❌ ${e.message}`, false);
      }
    });
  }

  // Excluir
  if (btnExcluir) {
    btnExcluir.addEventListener("click", async () => {
      setMsg("msg-delete", "Excluindo...", true);

      const cpfAdmin = v("admin-cpf-delete").trim();
      const cpfMorador = v("delete-cpf").trim();

      if (!cpfAdmin || !cpfMorador) {
        setMsg("msg-delete", "❌ Preencha o CPF admin e o CPF do morador.", false);
        return;
      }

      const payload = {
        cpf_admin: cpfAdmin,
        cpf: cpfMorador,
        cpf_morador: cpfMorador, // compatibilidade caso seu delete use esse nome
      };

      try {
        const data = await fetchJSONSafe(`${API}moradores_delete.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        setMsgAutoClear("msg-delete", data.message ? `✅ ${data.message}` : "✅ Morador excluído!", true, 2500);

        await recarregarTabela();

        // limpa formulário de excluir (mantém CPF admin)
        limparDelete({ manterCpfAdmin: true });

        // atualiza próximo CPF para CREATE (se quiser)
        await preencherNextCPFNoCreate({ force: true });
      } catch (e) {
        console.error(e);
        setMsg("msg-delete", `❌ ${e.message}`, false);
      }
    });
  }
}

// ---------- Init ----------
async function carregarCartorio() {
  const tbody = document.getElementById("tabela-cartorio-body");
  if (!tbody) return;

  try {
    // carrega tabela
    await recarregarTabela();

    // busca (digitando)
    const filtro = document.getElementById("filtro-cartorio");
    if (filtro) filtro.addEventListener("input", aplicarFiltro);

    // botões buscar/limpar
    const btnBuscar = document.getElementById("btn-buscar-cartorio");
    const btnLimpar = document.getElementById("btn-limpar-cartorio");

    if (btnBuscar) btnBuscar.addEventListener("click", aplicarFiltro);

    if (btnLimpar) {
      btnLimpar.addEventListener("click", () => {
        if (filtro) filtro.value = "";
        paginaAtual = 1;
        renderTabela(moradoresCache);
      });
    }

    // paginação
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");

    if (btnPrev) {
      btnPrev.addEventListener("click", () => {
        paginaAtual = Math.max(1, paginaAtual - 1);
        renderTabela(moradoresVisiveis);
      });
    }

    if (btnNext) {
      btnNext.addEventListener("click", () => {
        const totalPaginas = Math.max(1, Math.ceil(moradoresVisiveis.length / TAM_PAGINA));
        paginaAtual = Math.min(totalPaginas, paginaAtual + 1);
        renderTabela(moradoresVisiveis);
      });
    }

    // ordenar
    const btnNome = document.getElementById("ordem-nome");
    const btnCpf = document.getElementById("ordem-cpf");

    if (btnNome) {
      btnNome.addEventListener("click", () => {
        ordemAtual = "nome";
        ordenarMoradores();
        aplicarFiltro();
      });
    }

    if (btnCpf) {
      btnCpf.addEventListener("click", () => {
        ordemAtual = "cpf";
        ordenarMoradores();
        aplicarFiltro();
      });
    }

    // estruturas nos selects
    const estruturas = await fetchEstruturas();
    const selectEdit = document.getElementById("edit-estrutura");
    const selectCreate = document.getElementById("create-estrutura");

    const preencherEstruturas = (sel) => {
      if (!sel) return;

      // evita duplicar se recarregar
      const idsExistentes = new Set([...sel.querySelectorAll("option")].map((o) => o.value));

      estruturas.forEach((e) => {
        if (idsExistentes.has(String(e.id))) return;
        const opt = document.createElement("option");
        opt.value = e.id;
        opt.textContent = `${e.area} — ${e.nome} (ID ${e.id})`;
        sel.appendChild(opt);
      });
    };

    preencherEstruturas(selectEdit);
    preencherEstruturas(selectCreate);

    // residências (select)
    preencherSelectResidencias();

    // prepara CPF do morador pro CREATE (não mexe no CPF admin)
    await preencherNextCPFNoCreate({ force: false });

    // crud
    setupAdmin();
  } catch (e) {
    console.error("Erro no cartório:", e);
    tbody.innerHTML = `<tr><td colspan="10">Erro ao carregar dados</td></tr>`;
  }

  // ✅ Botão Limpar (delegação - funciona sempre)
document.addEventListener("click", async (e) => {
  if (e.target && e.target.id === "btn-limpar-create") {
    e.preventDefault();

    // mantém CPF do morador e CPF admin
    limparCreate({ manterCpf: true, manterCpfAdmin: true });

    // garante CPF preenchido (se estiver vazio por algum motivo)
    await preencherNextCPFNoCreate();
  }
});

}

document.addEventListener("DOMContentLoaded", carregarCartorio);
