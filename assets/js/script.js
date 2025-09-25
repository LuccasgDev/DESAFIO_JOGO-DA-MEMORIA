const cards = document.querySelectorAll(".card");
let achouACarta = false;
let primeira_card, segunda_card;
let travaTabuleiro = false;

(function shuffle() {
  cards.forEach((card) => {
    let randomPosition = Math.floor(Math.random() * cards.length);
    card.style.order = randomPosition;
  });
})();

cards.forEach((card) => {
  card.addEventListener('click', flipCard); // mantém nome flipCard
});

function resetarTabuleiro() {
  [achouACarta, travaTabuleiro] = [false, false];
  [primeira_card, segunda_card] = [null, null];
}

function esconderCard() {
  travaTabuleiro = true;

  setTimeout(() => {
    primeira_card.classList.remove('flip');
    segunda_card.classList.remove('flip');

    resetarTabuleiro();
  }, 1500);
}

function revelarCard() {
  // Mantém as cartas viradas e remove o listener para que não possam ser clicadas de novo
  primeira_card.removeEventListener('click', flipCard);
  segunda_card.removeEventListener('click', flipCard);

  // Se quiser adicionar uma classe para marcar como "achada":
  primeira_card.classList.add('matched');
  segunda_card.classList.add('matched');

  resetarTabuleiro();
}

function verificarMatch() {
  // comparar primeira com segunda (antes estava comparando a mesma)
  if (primeira_card.dataset.card === segunda_card.dataset.card) {
    revelarCard();
    return;
  }

  esconderCard();
}

function flipCard() { // renomeado para bater com o addEventListener
  if (travaTabuleiro) return;
  if (this === primeira_card) return;

  this.classList.add("flip");

  if (!achouACarta) {
    achouACarta = true;
    primeira_card = this;
    return;
  }

  segunda_card = this;
  achouACarta = false;
  verificarMatch();
}
