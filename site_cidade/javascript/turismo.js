// turismo.js — simulador de passagens (não é compra real)

function brl(v) {
  return Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function daysBetween(d1, d2) {
  const a = new Date(d1);
  const b = new Date(d2);
  const ms = b - a;
  return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)));
}

function baseByOrigin(origem) {
  // valores base apenas para simulação
  if (!origem) return 0;
  if (origem.includes("Lisboa")) return 5400;
  if (origem.includes("Nova York")) return 6900;
  if (origem.includes("São Paulo")) return 4200;
  if (origem.includes("Rio")) return 4300;
  if (origem.includes("Belo Horizonte")) return 4100;
  if (origem.includes("Curitiba")) return 4000;
  if (origem.includes("Porto Alegre")) return 4150;
  return 4200;
}

function classMultiplier(classe) {
  if (classe === "premium") return 1.25;
  if (classe === "business") return 1.65;
  return 1.0;
}

function makeFlights({ origem, ida, volta, passageiros, classe }) {
  const base = baseByOrigin(origem);
  const dur = daysBetween(ida, volta);
  const mult = classMultiplier(classe);

  // taxa “temporada” fake: quanto mais dias, maior leve
  const season = 1 + Math.min(0.12, dur * 0.005);

  const perPassenger = base * mult * season;

  const options = [
    { companhia: "EndAir", escala: "1 escala", horario: "06:40 → 23:10", extra: 0.00 },
    { companhia: "PacificLink", escala: "direto", horario: "09:20 → 20:50", extra: 0.18 },
    { companhia: "Aurora Wings", escala: "1 escala", horario: "13:05 → 03:10", extra: 0.07 },
  ];

  return options.map((o, idx) => {
    const price = perPassenger * (1 + o.extra) * passageiros;
    return {
      id: idx + 1,
      ...o,
      passageiros,
      classe,
      price
    };
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => (toast.style.display = "none"), 3500);
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-voo");
  const lista = document.getElementById("lista-voos");
  const btnLimpar = document.getElementById("btn-limpar-voos");

  if (!form || !lista) return;

  btnLimpar?.addEventListener("click", () => {
    form.reset();
    lista.innerHTML = "";
    showToast("Formulário limpo.");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const origem = document.getElementById("origem")?.value || "";
    const destino = document.getElementById("destino")?.value || "End City (ECY)";
    const ida = document.getElementById("ida")?.value || "";
    const volta = document.getElementById("volta")?.value || "";
    const passageiros = Number(document.getElementById("passageiros")?.value || 1);
    const classe = document.getElementById("classe")?.value || "economy";
    const email = document.getElementById("email")?.value || "";

    if (!origem || !ida || !volta || !email) {
      showToast("Preencha origem, datas e email.");
      return;
    }
    if (new Date(volta) <= new Date(ida)) {
      showToast("A data de volta precisa ser depois da ida.");
      return;
    }

    const flights = makeFlights({ origem, ida, volta, passageiros, classe });

    lista.innerHTML = flights.map(f => `
      <div class="flight">
        <div class="meta">
          <strong>${f.companhia} • ${f.horario}</strong>
          <small>${origem} → ${destino} • ${f.escala} • ${passageiros} passageiro(s) • ${classe}</small>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">
          <div class="price">${brl(f.price)}</div>
          <button class="btn sec" data-reservar="${f.id}">Reservar</button>
        </div>
      </div>
    `).join("");

    lista.querySelectorAll("[data-reservar]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-reservar"));
        const chosen = flights.find(x => x.id === id);
        if (!chosen) return;

        const reserva = {
          origem, destino, ida, volta, passageiros, classe, email,
          companhia: chosen.companhia,
          horario: chosen.horario,
          escala: chosen.escala,
          total: chosen.price,
          createdAt: new Date().toISOString()
        };

        const key = "endcity_reservas";
        const arr = JSON.parse(localStorage.getItem(key) || "[]");
        arr.unshift(reserva);
        localStorage.setItem(key, JSON.stringify(arr));

        showToast("Reserva registrada com sucesso! (Simulação)");
      });
    });

    showToast("Voos encontrados! Escolha uma opção para reservar.");
  });
});
