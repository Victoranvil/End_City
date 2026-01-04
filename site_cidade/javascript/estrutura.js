// ================= ESTRUTURA (Detalhes + Funcionários) =================

// ---------- Utils ----------
function formatBRL(v) {
  return Number(v || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

// ---------- Main ----------
async function carregarEstrutura() {
  // Procura a section que tem o data-estrutura-id
  const root = document.querySelector("[data-estrutura-id]");
  if (!root) return;

  const estruturaId = root.getAttribute("data-estrutura-id");
  if (!estruturaId) return;

  try {
    // Caminho relativo a partir de sites_estruturas/area/arquivo.html
    const res = await fetch(
      `../../../api/estrutura.php?id=${estruturaId}`,
      { cache: "no-store" }
    );

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    // ---------- Dados da estrutura ----------
    const e = data.estrutura;

    setText("db-area", e.area);
    setText("db-investimento", formatBRL(e.investimento));
    setText("db-arrecadacao", formatBRL(e.arrecadacao));
    setText("db-func-planejados", e.funcionarios_planejados);
    setText("db-func-reais", e.funcionarios_reais);

    // Status simples
    let status = "✅ Operação normal";
    if (e.funcionarios_planejados > 0) {
      const ratio = e.funcionarios_reais / e.funcionarios_planejados;
      if (ratio < 0.5) status = "⚠️ Equipe abaixo do ideal";
      else if (ratio < 0.8) status = "🟡 Operação parcial";
    }
    setText("db-status", status);

    // ---------- Moradores que trabalham na estrutura ----------
    const lista = document.getElementById("lista-moradores-estrutura");
    if (lista) {
      const moradores = data.moradores || [];

      if (!moradores.length) {
        lista.innerHTML =
          "<p>Nenhum morador alocado nesta estrutura no momento.</p>";
      } else {

        lista.innerHTML = moradores
          .map(
            (m) => `
              <div class="morador-item">
                <div class="morador-info">
                  <strong>${m.nome}</strong>
                  <small>${m.idade} anos • ${m.cargo || "Cargo não informado"}</small>
                </div>
                <div class="morador-salario">${formatBRL(m.salario)} / mês</div>
              </div>
            `
          )
          .join("");
      }
    }
  } catch (err) {
    console.error("Erro ao carregar estrutura:", err);
    const status = document.getElementById("db-status");
    if (status) status.textContent = "❌ Erro ao carregar dados";
  }
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", carregarEstrutura);
