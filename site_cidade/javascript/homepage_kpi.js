function formatBRL(v) {
  return Number(v || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

async function carregarKPIsHome() {
  // Se o KPI não existir na página, não faz nada
  const investimentoEl = document.getElementById("kpi-investimento");
  if (!investimentoEl) return;

  try {
    // homepage: /endcity/site_cidade/homepage.html
    // api:      /endcity/api/indicadores.php
    const res = await fetch("../api/indicadores.php", { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);

    const data = await res.json();

    // KPIs principais
    document.getElementById("kpi-investimento").textContent = formatBRL(data.investimento_total);
    document.getElementById("kpi-arrecadacao").textContent = formatBRL(data.arrecadacao_total);
    document.getElementById("kpi-populacao").textContent = (data.populacao ?? 0).toLocaleString("pt-BR");
    document.getElementById("kpi-idade-media").textContent =
      data.idade_media != null ? `${data.idade_media} anos` : "—";


  } catch (err) {
    console.error("Erro KPIs Home:", err);
    [
      "kpi-investimento",
      "kpi-arrecadacao",
      "kpi-populacao",
      "kpi-idade-media",
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "Erro";
    });
  }
}

document.addEventListener("DOMContentLoaded", carregarKPIsHome);
