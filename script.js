const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restartBtn");

const cardData = [
  { suit: "♥", rank: "2", class: "hearts" },
  { suit: "♥", rank: "3", class: "hearts" },
  { suit: "♥", rank: "4", class: "hearts" },
  { suit: "♥", rank: "5", class: "hearts" },
  { suit: "♠", rank: "6", class: "spades" },
  { suit: "♠", rank: "7", class: "spades" },
  { suit: "♠", rank: "8", class: "spades" },
  { suit: "♠", rank: "9", class: "spades" },
];

let cards = [...cardData, ...cardData];
let flippedCards = [];
let matchedPairs = [];

function shuffleCards() {
  cards.sort(() => Math.random() - 0.5);
}

function createBoard() {
  gameBoard.innerHTML = "";
  flippedCards = [];
  matchedPairs = [];
  shuffleCards();

  cards.forEach((cardData, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.card = JSON.stringify(cardData);
    card.dataset.index = index;

    card.innerHTML = `
          <div class="card-inner">
            <div class="card-front">?</div>
            <div class="card-back ${cardData.class}">${cardData.rank}${cardData.suit}</div>
          </div>
        `;

    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}

function flipCard(e) {
  const card = e.currentTarget;

  if (card.classList.contains("flip")) return;
  if (flippedCards.length === 2) return;
  if (matchedPairs.includes(card.dataset.index)) return;

  card.classList.add("flip");
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  const data1 = JSON.parse(card1.dataset.card);
  const data2 = JSON.parse(card2.dataset.card);

  const isMatch = data1.rank === data2.rank && data1.suit === data2.suit;

  if (isMatch) {
    matchedPairs.push(card1.dataset.index, card2.dataset.index);
    flippedCards = [];

    if (matchedPairs.length === cards.length) {
      setTimeout(() => alert("🎉 You won! You found all pairs!"), 300);
    }
  } else {
    setTimeout(() => {
      card1.classList.remove("flip");
      card2.classList.remove("flip");
      flippedCards = [];
    }, 1000);
  }
}

restartBtn.addEventListener("click", createBoard);
createBoard();
