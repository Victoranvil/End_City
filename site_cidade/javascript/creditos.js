// creditos.js — animação leve (não interfere no resto do projeto)
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".member");
  if (!cards.length) return;

  // anima em cascata
  cards.forEach((card, i) => {
    setTimeout(() => card.classList.add("show"), 120 * i);
  });
});
