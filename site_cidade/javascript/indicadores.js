// ================= INDICADORES / DASHBOARD (End City) =================

// ---------- Utils ----------
const formatBRL = (v) =>
  Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const setKPI = (el, value) => {
  if (!el) return;
  el.textContent = value;
};

async function fetchJSON(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Erro HTTP ${res.status} em ${url}`);
  return res.json();
}

// ---------- Charts ----------
function criarGraficoBarra(canvas, labels, data, titulo, cores, offset = 0) {
  return new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: titulo,
          data,
          backgroundColor: labels.map((_, i) => cores[(i + offset) % cores.length]),
          borderRadius: 10,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${formatBRL(ctx.parsed.y)}`,
          },
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          grid: { color: "rgba(0,0,0,0.06)" },
          ticks: { callback: (v) => Number(v).toLocaleString("pt-BR") },
        },
      },
    },
  });
}

// ---------- TOP 10 moradores (sem prefeitura) ----------
async function carregarTopMoradores() {
  const wrap = document.getElementById("top-moradores");
  if (!wrap) return;

  try {
    const data = await fetchJSON("../../api/top_moradores.php");

    const list = data.top_moradores || [];
    if (!list.length) {
      wrap.innerHTML = "<p>Sem dados.</p>";
      return;
    }

    wrap.innerHTML = list
      .map(
        (m, idx) => `
        <div class="rank-row">
          <div><strong>#${idx + 1}</strong> ${m.nome}</div>
          <div>${formatBRL(m.saldo)}</div>
        </div>
      `
      )
      .join("");
  } catch (e) {
    console.error("Erro top moradores:", e);
    wrap.innerHTML = "<p>Erro ao carregar ranking.</p>";
  }
}

// ---------- Main ----------
async function carregarDashboardIndicadores() {
  // Roda apenas na página de indicadores
  const canvasInv = document.getElementById("graficoInvestimentoArea");
  const canvasArr = document.getElementById("graficoArrecadacaoArea");
  if (!canvasInv || !canvasArr) return;

  // ---------- KPIs (todos juntos) ----------
  const kpi = {
    investimento: document.getElementById("kpi-investimento"),
    arrecadacao: document.getElementById("kpi-arrecadacao"),
    populacao: document.getElementById("kpi-populacao"),
    idadeMedia: document.getElementById("kpi-idade-media"),
    maisRico: document.getElementById("kpi-mais-rico"),
    massaSalarial: document.getElementById("kpi-massa-salarial"),
    salarioMedio: document.getElementById("kpi-salario-medio"),
    maiorSalario: document.getElementById("kpi-maior-salario"),
  };

  // ---------- Indicadores gerais ----------
  const indicadores = await fetchJSON("../../api/indicadores.php");
  

  setKPI(kpi.investimento, formatBRL(indicadores.investimento_total));
  setKPI(kpi.arrecadacao, formatBRL(indicadores.arrecadacao_total));
  setKPI(kpi.populacao, (indicadores.populacao ?? 0).toLocaleString("pt-BR"));
  setKPI(
    kpi.idadeMedia,
    indicadores.idade_media != null ? `${indicadores.idade_media} anos` : "—"
  );

  setKPI(
    kpi.maisRico,
    indicadores.morador_mais_rico
      ? `${indicadores.morador_mais_rico.nome} — ${formatBRL(
          indicadores.morador_mais_rico.patrimonio
        )}`
      : "—"
  );

  // Esses 3 só aparecem se você já adicionou no indicadores.php
  if (kpi.massaSalarial)
    setKPI(kpi.massaSalarial, formatBRL(indicadores.massa_salarial_total));
  if (kpi.salarioMedio)
    setKPI(
      kpi.salarioMedio,
      indicadores.salario_medio != null ? formatBRL(indicadores.salario_medio) : "—"
    );
  if (kpi.maiorSalario)
    setKPI(
      kpi.maiorSalario,
      indicadores.morador_maior_salario
        ? `${indicadores.morador_maior_salario.nome} — ${formatBRL(
            indicadores.morador_maior_salario.salario
          )}`
        : "—"
    );

  // ---------- TOP MORADORES (agora roda de verdade) ----------
  await carregarTopMoradores();

  // ---------- Áreas ----------
  const areasResp = await fetchJSON("../../api/areas.php");
  const areas = areasResp.areas || [];

  const labels = areas.map((a) => a.nome);
  const investimentos = areas.map((a) => Number(a.investimento_total) || 0);
  const arrecadacoes = areas.map((a) => Number(a.arrecadacao_total) || 0);

  const cores = [
    "#00a0ac",
    "#2ecc71",
    "#f1c40f",
    "#e67e22",
    "#e74c3c",
    "#9b59b6",
    "#3498db",
    "#1abc9c",
    "#34495e",
    "#7f8c8d",
  ];

  if (canvasInv._chart) canvasInv._chart.destroy();
  if (canvasArr._chart) canvasArr._chart.destroy();

  canvasInv._chart = criarGraficoBarra(
    canvasInv,
    labels,
    investimentos,
    "Investimento (R$)",
    cores,
    0
  );

  canvasArr._chart = criarGraficoBarra(
    canvasArr,
    labels,
    arrecadacoes,
    "Arrecadação (R$)",
    cores,
    3
  );

  // ---------- Ranking Áreas ----------
  const rankingAreasEl = document.getElementById("ranking-areas");
  if (rankingAreasEl) {
    const ordenadas = [...areas].sort(
      (a, b) => (Number(b.investimento_total) || 0) - (Number(a.investimento_total) || 0)
    );
    const maxInv = Math.max(...ordenadas.map((a) => Number(a.investimento_total) || 0), 1);

    rankingAreasEl.innerHTML = ordenadas
      .map((a, i) => {
        const inv = Number(a.investimento_total) || 0;
        const pct = Math.round((inv / maxInv) * 100);
        return `
          <div class="linha-ranking">
            <div class="rk-top">
              <strong>#${i + 1} ${a.nome}</strong>
              <span>${formatBRL(inv)}</span>
            </div>
            <div class="rk-bar">
              <div class="rk-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // ---------- Ranking Estruturas ----------
  const estResp = await fetchJSON("../../api/estruturas.php");
  const estruturas = (estResp.estruturas || []).slice(0, 10);

  const rankingEstrEl = document.getElementById("ranking-estruturas");
  if (rankingEstrEl) {
    rankingEstrEl.innerHTML = estruturas
      .map(
        (e, i) => `
        <div class="linha-ranking">
          <strong>#${i + 1}</strong>
          ${e.nome} <em>(${e.area})</em> — ${formatBRL(e.investimento)}
        </div>
      `
      )
      .join("");
  }
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  carregarDashboardIndicadores().catch((err) => {
    console.error("Erro no dashboard:", err);
    alert("Erro ao carregar o dashboard. Veja o Console (F12).");
  });
});
