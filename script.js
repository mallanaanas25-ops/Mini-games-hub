const gamesGrid = document.getElementById('gamesGrid');
const cards = [...document.querySelectorAll('.game-card')];
const searchInput = document.getElementById('searchInput');
const filters = document.getElementById('filters');
const gameCount = document.getElementById('gameCount');
const emptyState = document.getElementById('emptyState');
let activeCategory = 'all';

document.getElementById('year').textContent = new Date().getFullYear();

function filterGames() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesText = card.dataset.name.includes(query);
    const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
    const show = matchesText && matchesCategory;
    card.hidden = !show;
    if (show) visible++;
  });
  gameCount.textContent = visible;
  emptyState.hidden = visible !== 0;
}
searchInput.addEventListener('input', filterGames);
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button));
  filterGames();
});
document.querySelectorAll('.category-card').forEach(button => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.pick;
    document.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item.dataset.category === activeCategory));
    document.getElementById('games').scrollIntoView({behavior:'smooth'});
    filterGames();
  });
});

const modal = document.getElementById('gameModal');
const board = document.getElementById('memoryBoard');
const movesEl = document.getElementById('moves');
const pairsEl = document.getElementById('pairs');
const messageEl = document.getElementById('gameMessage');
const symbols = ['🍉','🚀','🎧','🌟','🍀','🐼'];
let firstCard = null, lockBoard = false, moves = 0, pairs = 0, matched = 0;

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function startGame() {
  firstCard = null; lockBoard = false; moves = 0; pairs = 0; matched = 0;
  movesEl.textContent = '0'; pairsEl.textContent = '0 / 6';
  messageEl.textContent = 'Good luck! Find the matching pairs.';
  board.innerHTML = '';
  shuffle([...symbols, ...symbols]).forEach((symbol, index) => {
    const button = document.createElement('button');
    button.className = 'memory-card';
    button.type = 'button';
    button.dataset.symbol = symbol;
    button.dataset.index = index;
    button.textContent = '?';
    button.setAttribute('aria-label', 'Hidden card');
    button.addEventListener('click', () => flipCard(button));
    board.appendChild(button);
  });
}
function flipCard(card) {
  if (lockBoard || card.classList.contains('flipped') || card.classList.contains('matched')) return;
  card.classList.add('flipped');
  card.textContent = card.dataset.symbol;
  card.setAttribute('aria-label', card.dataset.symbol);
  if (!firstCard) { firstCard = card; return; }
  moves++;
  movesEl.textContent = moves;
  if (firstCard.dataset.symbol === card.dataset.symbol) {
    firstCard.classList.add('matched'); card.classList.add('matched');
    firstCard = null; pairs++; matched += 2;
    pairsEl.textContent = `${pairs} / 6`;
    if (pairs === 6) messageEl.textContent = `You did it in ${moves} moves! Great memory!`;
    return;
  }
  lockBoard = true;
  const previous = firstCard;
  firstCard = null;
  window.setTimeout(() => {
    previous.classList.remove('flipped'); card.classList.remove('flipped');
    previous.textContent = '?'; card.textContent = '?';
    previous.setAttribute('aria-label','Hidden card'); card.setAttribute('aria-label','Hidden card');
    lockBoard = false;
  }, 850);
}
function openGame() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
  startGame();
}
function closeGame() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
document.querySelectorAll('.play-btn').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.game === 'memory') {
      openGame();
    } else if (button.dataset.game === 'bubble-shooter') {
      window.location.href = 'bubble-shooter.html';
    } else {
      showToast('This game is coming soon. Stay tuned!');
    }
  });
});

document.getElementById('restartGame').addEventListener('click', startGame);
document.getElementById('closeModal').addEventListener('click', closeGame);
modal.addEventListener('click', event => { if (event.target.dataset.close) closeGame(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeGame(); });

let toastTimer;
function showToast(text) {
  const toast = document.getElementById('toast');
  toast.textContent = text; toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
}
// Tic Tac Toe Game Navigation
const gamePages = {
  'bubble-shooter': 'bubble-shooter.html',
  'tictactoe': 'tic-tac-toe.html',
  'number-slide': 'number-slide.html'
};

document.querySelectorAll('.play-btn').forEach(button => {
  button.addEventListener('click', () => {
    const game = button.dataset.game;
    if (game === 'memory') {
      openGame();
    } else if (gamePages[game]) {
      window.location.href = gamePages[game];
    } else {
      showToast('This game is coming soon. Stay tuned!');
    }
  });
});
