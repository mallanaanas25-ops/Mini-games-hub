(function () {
  'use strict';

  var css = `
.ns-overlay{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(5,6,14,.78);backdrop-filter:blur(6px);font-family:Inter,system-ui,sans-serif}
.ns-overlay.open{display:flex}
.ns-panel{position:relative;width:100%;max-width:420px;max-height:96vh;overflow:auto;background:#12152a;border:1px solid rgba(255,255,255,.1);border-radius:24px;padding:24px 20px 20px;color:#fff;box-shadow:0 30px 80px rgba(0,0,0,.55)}
.ns-close{position:absolute;top:12px;right:14px;width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#fff;font-size:24px;line-height:1;cursor:pointer}
.ns-eyebrow{font-size:11px;font-weight:700;letter-spacing:.12em;color:#8e9bff}
.ns-title{margin:4px 0 2px;font-size:26px;font-weight:800}
.ns-intro{margin:0 0 14px;font-size:14px;color:#aab0d0}
.ns-sizes{display:flex;gap:8px;margin-bottom:12px}
.ns-size{flex:1;padding:9px 0;border:1px solid rgba(255,255,255,.14);border-radius:12px;background:transparent;color:#cfd3ee;font:600 14px Inter,sans-serif;cursor:pointer}
.ns-size.active{background:#7c5cff;border-color:#7c5cff;color:#fff}
.ns-stats{display:flex;align-items:center;gap:14px;margin-bottom:12px;font-size:14px;color:#aab0d0}
.ns-stats b{color:#fff}
.ns-stats .ns-restart{margin-left:auto;padding:8px 14px;border:0;border-radius:10px;background:rgba(255,255,255,.1);color:#fff;font:600 13px Inter,sans-serif;cursor:pointer}
.ns-board{display:grid;gap:8px;padding:10px;border-radius:18px;background:#0b0d1d;touch-action:manipulation;aspect-ratio:1/1;width:100%;box-sizing:border-box}
.ns-tile{border:0;border-radius:12px;background:linear-gradient(145deg,#6f7cff,#7c5cff);color:#fff;font-weight:800;font-family:Inter,sans-serif;font-size:clamp(20px,7vw,32px);cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.28);transition:transform .12s ease,background .2s ease;padding:0}
.ns-tile:active{transform:scale(.95)}
.ns-tile.ok{background:linear-gradient(145deg,#2bc48a,#1f9d9d)}
.ns-tile.empty{background:transparent;box-shadow:none;cursor:default;pointer-events:none}
.ns-msg{min-height:22px;margin:12px 0 0;text-align:center;font-size:14px;color:#aab0d0}
.ns-msg.win{color:#4ee3a8;font-weight:700}
.ns-hint{margin:6px 0 0;text-align:center;font-size:12px;color:#7a81a8}
`;

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var size = 3, tiles = [], moves = 0, seconds = 0;
  var timer = null, running = false, solved = false;
  var overlay, board, movesEl, timeEl, bestEl, msgEl;

  function bestKey() { return 'ns-best-' + size; }
  function getBest() {
    try { return parseInt(localStorage.getItem(bestKey()), 10) || 0; } catch (e) { return 0; }
  }
  function setBest(v) {
    try { localStorage.setItem(bestKey(), String(v)); } catch (e) {}
  }

  function build() {
    overlay = document.createElement('div');
    overlay.className = 'ns-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <section class="ns-panel" role="dialog" aria-modal="true" aria-labelledby="nsTitle">
        <button class="ns-close" aria-label="Close game">×</button>
        <div class="ns-eyebrow">MINI GAMES HUB ORIGINAL</div>
        <h2 class="ns-title" id="nsTitle">Number Slide</h2>
        <p class="ns-intro">Tiles ko slide karke 1 se shuru karke order mein lagao.</p>
        <div class="ns-sizes">
          <button class="ns-size active" data-size="3">3 × 3</button>
          <button class="ns-size" data-size="4">4 × 4</button>
        </div>
        <div class="ns-stats">
          <span>Moves <b class="ns-moves">0</b></span>
          <span>Time <b class="ns-time">0:00</b></span>
          <span>Best <b class="ns-best">—</b></span>
          <button class="ns-restart">Shuffle ↻</button>
        </div>
        <div class="ns-board" aria-label="Number slide board"></div>
        <p class="ns-msg" aria-live="polite"></p>
        <p class="ns-hint">Tile par tap karo, ya keyboard ke arrow keys use karo.</p>
      </section>`;
    document.body.appendChild(overlay);

    board = overlay.querySelector('.ns-board');
    movesEl = overlay.querySelector('.ns-moves');
    timeEl = overlay.querySelector('.ns-time');
    bestEl = overlay.querySelector('.ns-best');
    msgEl = overlay.querySelector('.ns-msg');

    overlay.querySelector('.ns-close').addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    overlay.querySelector('.ns-restart').addEventListener('click', newGame);
    overlay.querySelectorAll('.ns-size').forEach(function (b) {
      b.addEventListener('click', function () {
        size = parseInt(b.dataset.size, 10);
        overlay.querySelectorAll('.ns-size').forEach(function (x) {
          x.classList.toggle('active', x === b);
        });
        newGame();
      });
    });
    board.addEventListener('click', function (e) {
      var t = e.target.closest('.ns-tile');
      if (t) tryMove(parseInt(t.dataset.index, 10));
    });
    document.addEventListener('keydown', onKey);
  }

  function solvedState() {
    var arr = [];
    for (var i = 1; i < size * size; i++) arr.push(i);
    arr.push(0);
    return arr;
  }

  function neighbors(e) {
    var r = Math.floor(e / size), c = e % size, list = [];
    if (r > 0) list.push(e - size);
    if (r < size - 1) list.push(e + size);
    if (c > 0) list.push(e - 1);
    if (c < size - 1) list.push(e + 1);
    return list;
  }

  function isSolved() {
    for (var i = 0; i < tiles.length - 1; i++) if (tiles[i] !== i + 1) return false;
    return tiles[tiles.length - 1] === 0;
  }

  function shuffle() {
    tiles = solvedState();
    var empty = tiles.length - 1, prev = -1;
    for (var s = 0; s < size * size * 40; s++) {
      var opts = neighbors(empty).filter(function (n) { return n !== prev; });
      var pick = opts[Math.floor(Math.random() * opts.length)];
      tiles[empty] = tiles[pick];
      tiles[pick] = 0;
      prev = empty;
      empty = pick;
    }
    if (isSolved()) shuffle();
  }

  function fmt(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function stopTimer() { clearInterval(timer); timer = null; running = false; }
  function startTimer() {
    if (running) return;
    running = true;
    timer = setInterval(function () { seconds++; timeEl.textContent = fmt(seconds); }, 1000);
  }

  function render() {
    board.style.gridTemplateColumns = 'repeat(' + size + ',1fr)';
    board.style.gridTemplateRows = 'repeat(' + size + ',1fr)';
    board.innerHTML = '';
    tiles.forEach(function (v, i) {
      var b = document.createElement('button');
      b.className = 'ns-tile' + (v === 0 ? ' empty' : '') + (v !== 0 && v === i + 1 ? ' ok' : '');
      b.dataset.index = i;
      if (v === 0) { b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); }
      else { b.textContent = v; b.setAttribute('aria-label', 'Tile ' + v); }
      board.appendChild(b);
    });
    movesEl.textContent = moves;
    timeEl.textContent = fmt(seconds);
    var best = getBest();
    bestEl.textContent = best ? best : '—';
  }

  function newGame() {
    stopTimer();
    moves = 0; seconds = 0; solved = false;
    msgEl.textContent = '';
    msgEl.className = 'ns-msg';
    shuffle();
    render();
  }

  function tryMove(idx) {
    if (solved) return;
    var empty = tiles.indexOf(0);
    if (neighbors(empty).indexOf(idx) === -1) return;
    tiles[empty] = tiles[idx];
    tiles[idx] = 0;
    moves++;
    startTimer();
    render();
    if (isSolved()) win();
  }

  function win() {
    solved = true;
    stopTimer();
    var best = getBest();
    var record = !best || moves < best;
    if (record) { setBest(moves); bestEl.textContent = moves; }
    msgEl.className = 'ns-msg win';
    msgEl.textContent = '🎉 Shabash! ' + moves + ' moves, ' + fmt(seconds) + (record ? ' — naya best!' : '');
  }

  function onKey(e) {
    if (!overlay || !overlay.classList.contains('open')) return;
    if (e.key === 'Escape') { close(); return; }
    var empty = tiles.indexOf(0), r = Math.floor(empty / size), c = empty % size, target = -1;
    if (e.key === 'ArrowUp' && r < size - 1) target = empty + size;
    else if (e.key === 'ArrowDown' && r > 0) target = empty - size;
    else if (e.key === 'ArrowLeft' && c < size - 1) target = empty + 1;
    else if (e.key === 'ArrowRight' && c > 0) target = empty - 1;
    if (target > -1) { e.preventDefault(); tryMove(target); }
  }

  function open() {
    if (!overlay) build();
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    newGame();
  }

  function close() {
    stopTimer();
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-game="number-slide"]');
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    open();
  }, true);
})();
