// ================= BANKEND (Público + App) =================

const API_BASE = "../../api";
const BANK_API = `${API_BASE}/bank`;

const formatBRL = (v) =>
  Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

async function postForm(url, data) {
  const body = new URLSearchParams(data);
  const res = await fetch(url, { method: "POST", body, credentials: "include" });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || `Erro HTTP ${res.status}`);
  return json;
}

async function getJSON(url) {
  const res = await fetch(url, { credentials: "include", cache: "no-store" });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || `Erro HTTP ${res.status}`);
  return json;
}

async function carregarAreasSelect() {
  const sel = document.getElementById("inv-area");
  if (!sel) return;

  const areas = await getJSON(`${API_BASE}/areas.php`);
  sel.innerHTML = (areas.areas || [])
    .map(a => `<option value="${a.id}">${a.nome}</option>`)
    .join("");
}

function initPublico() {
  const btnEntrar = document.getElementById("btn-entrar");
  const btnInvestir = document.getElementById("btn-investir");
  const boxLogin = document.getElementById("box-login");
  const boxInvestir = document.getElementById("box-investir");

  if (btnEntrar) {
    btnEntrar.addEventListener("click", () => {
      boxLogin.style.display = "block";
      boxInvestir.style.display = "none";
      window.scrollTo({ top: boxLogin.offsetTop - 20, behavior: "smooth" });
    });
  }

  if (btnInvestir) {
    btnInvestir.addEventListener("click", async () => {
      boxInvestir.style.display = "block";
      boxLogin.style.display = "none";
      await carregarAreasSelect();
      window.scrollTo({ top: boxInvestir.offsetTop - 20, behavior: "smooth" });
    });
  }

  // Login
  const btnLogin = document.getElementById("btn-login");
  if (btnLogin) {
    btnLogin.addEventListener("click", async () => {
      const nome = document.getElementById("login-nome").value.trim();
      const cpf = document.getElementById("login-cpf").value.trim();
      const msg = document.getElementById("login-msg");
      msg.textContent = "Entrando...";

      try {
        await postForm(`${BANK_API}/login.php`, { nome, cpf });
        msg.textContent = "Login OK! Abrindo app...";
        window.location.href = "bankend_app.html";
      } catch (e) {
        msg.textContent = `Erro: ${e.message}`;
      }
    });
  }

  // Investir
  const btnEnviarInv = document.getElementById("btn-enviar-invest");
  if (btnEnviarInv) {
    btnEnviarInv.addEventListener("click", async () => {
      const area_id = document.getElementById("inv-area").value;
      const valor = document.getElementById("inv-valor").value;
      const msg = document.getElementById("inv-msg");
      msg.textContent = "Enviando investimento...";

      try {
        await postForm(`${API_BASE}/investir.php`, { area_id, valor });
        msg.textContent = "✅ Investimento registrado! Atualize o dashboard para ver o novo total.";
      } catch (e) {
        msg.textContent = `Erro: ${e.message}`;
      }
    });
  }
}

async function initApp() {
  // Detecta se estamos no app (tem id app-saldo)
  const elSaldo = document.getElementById("app-saldo");
  if (!elSaldo) return;

  // Se não estiver logado, volta pro público
  let conta;
  try {
    const res = await getJSON(`${BANK_API}/saldo.php`);
    conta = res.conta;
  } catch (e) {
    alert("Você precisa fazer login.");
    window.location.href = "bankend.html";
    return;
  }

  // Preenche
  document.getElementById("app-boasvindas").textContent = `Olá, ${conta.nome}`;
  elSaldo.textContent = formatBRL(conta.saldo);
  document.getElementById("app-salario").textContent = formatBRL(conta.salario);

  const imposto = Math.round((Number(conta.salario) * 0.05) * 100) / 100;
  document.getElementById("app-imposto-prev").textContent = formatBRL(imposto);

  // Extrato
  await carregarExtrato();

  // Transferir
  const btnTr = document.getElementById("btn-transferir");
  if (btnTr) {
    btnTr.addEventListener("click", async () => {
      const cpf_destino = document.getElementById("tr-cpf").value.trim();
      const valor = document.getElementById("tr-valor").value;
      const msg = document.getElementById("tr-msg");
      msg.textContent = "Transferindo...";

      try {
        const r = await postForm(`${BANK_API}/transferir.php`, { cpf_destino, valor });
        msg.textContent = `✅ Transferência OK para ${r.para}`;
        await atualizarSaldo();
        await carregarExtrato();
      } catch (e) {
        msg.textContent = `Erro: ${e.message}`;
      }
    });
  }

  // Pagar imposto
  const btnImp = document.getElementById("btn-pagar-imposto");
  if (btnImp) {
    btnImp.addEventListener("click", async () => {
      const msg = document.getElementById("imposto-msg");
      msg.textContent = "Pagando imposto...";

      try {
        const r = await postForm(`${BANK_API}/pagar_imposto.php`, {});
        msg.textContent = `✅ Imposto pago: ${formatBRL(r.valor)}`;
        await atualizarSaldo();
        await carregarExtrato();
      } catch (e) {
        msg.textContent = `Erro: ${e.message}`;
      }
    });
  }

  async function atualizarSaldo() {
    const r = await getJSON(`${BANK_API}/saldo.php`);
    const c = r.conta;
    document.getElementById("app-saldo").textContent = formatBRL(c.saldo);
    document.getElementById("app-salario").textContent = formatBRL(c.salario);
    const imposto2 = Math.round((Number(c.salario) * 0.05) * 100) / 100;
    document.getElementById("app-imposto-prev").textContent = formatBRL(imposto2);
  }

  async function carregarExtrato() {
    const box = document.getElementById("app-extrato");
    box.textContent = "Carregando...";
    const r = await getJSON(`${BANK_API}/extrato.php`);
    const lista = r.extrato || [];

    if (lista.length === 0) {
      box.innerHTML = "<em>Sem movimentações ainda.</em>";
      return;
    }

    box.innerHTML = lista.map(t => {
      const data = new Date(t.created_at).toLocaleString("pt-BR");
      const val = formatBRL(t.valor);
      const de = t.de_nome ? `de <strong>${t.de_nome}</strong>` : "";
      const para = t.para_nome ? `para <strong>${t.para_nome}</strong>` : "";
      return `<div style="padding:10px 0;border-bottom:1px solid #eee;">
        <div><strong>${t.tipo}</strong> • ${val}</div>
        <div style="font-size:12px;opacity:.85;">${de} ${para} • ${data}</div>
        <div style="font-size:12px;opacity:.85;">${t.descricao || ""}</div>
      </div>`;
    }).join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initPublico();
  initApp();
});
