/**
 * 复古打地鼠 - 游戏逻辑
 */
(function () {
  const HOLES = 9;
  const GAME_DURATION = 30; // 秒
  const MOLE_SHOW_MIN = 400;
  const MOLE_SHOW_MAX = 900;
  const BOMB_CHANCE = 0.15; // 15% 概率出现炸弹

  let score = 0;
  let timeLeft = GAME_DURATION;
  let highScore = parseInt(localStorage.getItem('whackHighScore') || '0', 10);
  let timerId = null;
  let moleTimerId = null;
  let isPlaying = false;
  let lastHole = -1;

  const holesEl = document.getElementById('holes');
  const scoreEl = document.getElementById('score');
  const timerEl = document.getElementById('timer');
  const highScoreEl = document.getElementById('highScore');
  const startBtn = document.getElementById('startBtn');
  const gameOverEl = document.getElementById('gameOver');
  const finalScoreEl = document.getElementById('finalScore');
  const restartBtn = document.getElementById('restartBtn');

  function createBoard() {
    holesEl.innerHTML = '';
    for (let i = 0; i < HOLES; i++) {
      const hole = document.createElement('div');
      hole.className = 'hole';
      hole.dataset.index = i;
      const inner = document.createElement('div');
      inner.className = 'mole';
      inner.dataset.type = 'mole'; // mole | bomb
      hole.appendChild(inner);
      holesEl.appendChild(hole);
    }
  }

  function randomHole() {
    let idx = Math.floor(Math.random() * HOLES);
    if (idx === lastHole) {
      idx = (idx + 1) % HOLES;
    }
    lastHole = idx;
    return idx;
  }

  function randomTime(min, max) {
    return Math.round(Math.random() * (max - min) + min);
  }

  function showMole() {
    if (!isPlaying) return;
    const idx = randomHole();
    const hole = holesEl.children[idx];
    const mole = hole.querySelector('.mole');
    const isBomb = Math.random() < BOMB_CHANCE;
    mole.dataset.type = isBomb ? 'bomb' : 'mole';
    mole.classList.add('up');
    const delay = randomTime(MOLE_SHOW_MIN, MOLE_SHOW_MAX);
    setTimeout(() => {
      mole.classList.remove('up');
      if (isPlaying) moleTimerId = setTimeout(showMole, randomTime(200, 500));
    }, delay);
  }

  function tick() {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
    else timerId = setTimeout(tick, 1000);
  }

  function startGame() {
    if (isPlaying) return;
    isPlaying = true;
    score = 0;
    timeLeft = GAME_DURATION;
    scoreEl.textContent = score;
    timerEl.textContent = timeLeft;
    highScoreEl.textContent = highScore;
    gameOverEl.classList.add('hidden');
    startBtn.disabled = true;
    startBtn.textContent = '游戏中...';
    document.querySelectorAll('.mole.up').forEach(m => m.classList.remove('up'));
    moleTimerId = setTimeout(showMole, 500);
    timerId = setTimeout(tick, 1000);
  }

  function endGame() {
    isPlaying = false;
    if (timerId) clearTimeout(timerId);
    if (moleTimerId) clearTimeout(moleTimerId);
    timerId = moleTimerId = null;
    startBtn.disabled = false;
    startBtn.textContent = '开始游戏';
    document.querySelectorAll('.mole.up').forEach(m => m.classList.remove('up'));
    if (score > highScore) {
      highScore = score;
      localStorage.setItem('whackHighScore', String(highScore));
      highScoreEl.textContent = highScore;
    }
    finalScoreEl.textContent = score;
    gameOverEl.classList.remove('hidden');
  }

  holesEl.addEventListener('click', (e) => {
    if (!isPlaying) return;
    const mole = e.target.closest('.mole');
    if (!mole || !mole.classList.contains('up')) return;
    const type = mole.dataset.type;
    mole.classList.remove('up');
    if (type === 'bomb') {
      score = Math.max(0, score - 5);
      scoreEl.textContent = score;
      document.body.classList.add('shake');
      setTimeout(() => document.body.classList.remove('shake'), 300);
    } else {
      score += 10;
      scoreEl.textContent = score;
    }
  });

  startBtn.addEventListener('click', startGame);
  restartBtn.addEventListener('click', startGame);

  highScoreEl.textContent = highScore;
  createBoard();
})();
