// ---------------- TEMA ESCURO ----------------
// ---------------- TEMA ESCURO ----------------
const botaoTema = document.getElementById("toggle-theme");

if (botaoTema) {
    botaoTema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            botaoTema.textContent = "☀️";
            localStorage.setItem("theme", "dark");
        } else {
            botaoTema.textContent = "🌙";
            localStorage.setItem("theme", "light");
        }
    });
}

// Carregar tema salvo
window.addEventListener("DOMContentLoaded", () => {
    if (!botaoTema) return; // <- importante

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        botaoTema.textContent = "☀️";
    } else {
        botaoTema.textContent = "🌙";
    }
});


// ---------------- CARROSSEL ----------------
document.addEventListener("DOMContentLoaded", function () {
    let currentIndex = 0;
    const slides = document.querySelectorAll(".slide");
    const totalSlides = slides.length;
    const prevButton = document.querySelector(".prev");
    const nextButton = document.querySelector(".next");
    if (!prevButton || !nextButton || totalSlides === 0) return;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove("active");
            if (i === index) slide.classList.add("active");
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        showSlide(currentIndex);
    }

    nextButton.addEventListener("click", nextSlide);
    prevButton.addEventListener("click", prevSlide);

    setInterval(nextSlide, 30000);

    showSlide(currentIndex);
});

// ---------------- BUSCA ----------------
function searchContent() {
  const input = document.getElementById("search-input");
  if (!input) return; // página não tem busca

  const term = input.value.trim().toLowerCase();
  if (!term) return;

  // remove highlights anteriores
  document.querySelectorAll(".highlight").forEach(el => {
    el.outerHTML = el.innerText;
  });

  const elements = document.body.querySelectorAll("*:not(script):not(style)");

  elements.forEach(el => {
    if (el.children.length === 0 && el.innerText.toLowerCase().includes(term)) {
      const regex = new RegExp(term, "gi");
      el.innerHTML = el.innerHTML.replace(regex, match => `<span class="highlight">${match}</span>`);
    }
  });

  const first = document.querySelector(".highlight");
  if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
}

// registra o Enter só uma vez (e só se existir o input)
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("search-input");
  if (!input) return;

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchContent();
  });
});


// ---------------- BOTÃO VOLTAR ----------------
let botaoVoltar = document.createElement("button");
botaoVoltar.innerText = "Voltar";
botaoVoltar.id = "btnVoltar";
document.body.appendChild(botaoVoltar);

botaoVoltar.addEventListener("click", function () {
    window.history.back();
});

// ---------------- PANZOOM ----------------
document.addEventListener("DOMContentLoaded", function () {
    const mapa = document.querySelector(".mapa-container");
    if (!mapa) return;

    const panzoom = Panzoom(mapa, {
        maxScale: 5,
        minScale: 1,
        contain: "outside"
    });

    mapa.parentElement.addEventListener("wheel", panzoom.zoomWithWheel);
});

//Pagina de informação

