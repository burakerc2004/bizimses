(function () {
  // === ORTAK SES SENTEZLEYİCİ (Tek AudioContext - Sıfır Donma) ===
  let sharedAudioCtx = null;
  function getAudio() {
    if (!sharedAudioCtx) {
      sharedAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  function playNote(freq, duration = 0.22, type = 'triangle', volume = 0.14) {
    try {
      const ctx = getAudio();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {}
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => setTimeout(() => playNote(f, 0.28, 'triangle', 0.15), i * 110));
  }

  function playBuzz() {
    playNote(135, 0.16, 'sawtooth', 0.09);
  }

  function isTyping() {
    const el = document.activeElement;
    return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT');
  }

  // === OYUN YÖNETİCİSİ ===
  let currentCleanup = null;
  let activeGameKey = null;

  function stopCurrent() {
    if (currentCleanup) {
      try { currentCleanup(); } catch (e) {}
      currentCleanup = null;
    }
    activeGameKey = null;
  }

  function getContainer() {
    return document.getElementById('gamesContainer');
  }

  function openHub() {
    stopCurrent();
    const root = getContainer();
    if (!root) return;

    root.innerHTML = `
      <div class="games-banner">
        <div>
          <h3>🎄 Yılbaşı Etkinliği Oyun Merkezi</h3>
          <p>Oyun oynarken sesli sohbetin kesilmez. Tombala odadaki arkadaşlarınla canlı senkronize çalışır!</p>
        </div>
        <div style="font-size:34px;">🎅❄️🎁</div>
      </div>

      <div class="games-grid">
        <div class="game-card" onclick="window.GameCenter.launch('tombala')">
          <div>
            <div class="game-icon">🎱</div>
            <h4>1. Yılbaşı Tombalası</h4>
            <p>Klasik 90 taşlı tombala! Odadaki arkadaşlarınla aynı taşları çek, 1. Çinko, 2. Çinko ve Tombala yap.</p>
          </div>
          <span class="game-badge badge-p2p">👥 Oda ile Ortak / Tekli</span>
        </div>

        <div class="game-card" onclick="window.GameCenter.launch('snake')">
          <div>
            <div class="game-icon">🐍</div>
            <h4>2. Yılbaşı Yılanı</h4>
            <p>Hediye paketlerini ve altın yıldızları topla, şeker kamışı yılanını büyüt ve rekor kır.</p>
          </div>
          <span class="game-badge badge-kb">⌨️ Ok Tuşları / WASD</span>
        </div>

        <div class="game-card" onclick="window.GameCenter.launch('jumper')">
          <div>
            <div class="game-icon">🏔️</div>
            <h4>3. Kuzey Kutbu Tırmanışı</h4>
            <p>Karlı, hareketli ve zıplatan platformlardan en tepeye tırman! Çatlak buzlara dikkat et.</p>
          </div>
          <span class="game-badge badge-kb">⌨️ Sol-Sağ / A-D</span>
        </div>

        <div class="game-card" onclick="window.GameCenter.launch('rhythm')">
          <div>
            <div class="game-icon">🎵</div>
            <h4>4. Yılbaşı Ritim</h4>
            <p>Kayan ok tuşlarına tam zamanında bas, Jingle Bells ve yılbaşı ezgileri kesilmeden çalmaya devam etsin!</p>
          </div>
          <span class="game-badge badge-kb">⌨️ Ok Tuşları (← ↓ ↑ →)</span>
        </div>

        <div class="game-card" onclick="window.GameCenter.launch('snowball')">
          <div>
            <div class="game-icon">🎯</div>
            <h4>5. Kar Topu Panayırı</h4>
            <p>45 saniyede kardan adamları ve altın hediyeleri kar topuyla vur, kömür bombalarından sakın!</p>
          </div>
          <span class="game-badge badge-mouse">🖱️ Fare ile Nişan Al</span>
        </div>
      </div>
    `;
  }

  function launch(gameKey) {
    stopCurrent();
    activeGameKey = gameKey;
    if (gameKey === 'tombala') startTombala();
    else if (gameKey === 'snake') startSnake();
    else if (gameKey === 'jumper') startJumper();
    else if (gameKey === 'rhythm') startRhythm();
    else if (gameKey === 'snowball') startSnowball();
  }

  // =========================================================================
  // 1. OYUN: YILBAŞI TOMBALASI (P2P ODA SENKRONİZASYONLU)
  // =========================================================================
  function generateTombalaCard() {
    // Her sütun en az 1, en fazla 3 sayı; toplam 15 sayı
    const colCounts = [1, 1, 1, 1, 1, 1, 1, 1, 1];
    let extra = 6;
    while (extra > 0) {
      const idx = Math.floor(Math.random() * 9);
      if (colCounts[idx] < 3) {
        colCounts[idx]++;
        extra--;
      }
    }

    // Her satırın tam 5 sayı almasını garanti eden dağıtım
    const grid = [
      Array(9).fill(null),
      Array(9).fill(null),
      Array(9).fill(null)
    ];
    const rowCounts = [0, 0, 0];
    const colsOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8].sort((a, b) => colCounts[b] - colCounts[a]);

    for (const c of colsOrder) {
      const cnt = colCounts[c];
      const rows = [0, 1, 2].sort((a, b) => (rowCounts[a] - rowCounts[b]) || (Math.random() - 0.5));
      const chosenRows = rows.slice(0, cnt).sort((a, b) => a - b);

      const minVal = c === 0 ? 1 : c * 10;
      const maxVal = c === 8 ? 90 : c * 10 + 9;
      const pool = [];
      for (let n = minVal; n <= maxVal; n++) pool.push(n);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const picked = pool.slice(0, cnt).sort((a, b) => a - b);

      chosenRows.forEach((r, idx) => {
        grid[r][c] = picked[idx];
        rowCounts[r]++;
      });
    }
    return grid;
  }

  const tombalaState = {
    drawn: [],
    card: generateTombalaCard(),
    marked: new Set(),
    cinko1: false,
    cinko2: false,
    tombala: false,
    log: ['🎄 Tombala masası hazır! "Taş Çek" butonuna basarak başlayabilirsin.']
  };

  function addTombalaLog(msg) {
    tombalaState.log.unshift(msg);
    if (tombalaState.log.length > 25) tombalaState.log.pop();
  }

  // Odadaki diğer oyunculardan gelen Tombala olaylarını işle
  window.onRemoteGameEvent = function (payload, senderName) {
    if (!payload || !payload.game) return;
    if (payload.game === 'tombala') {
      if (payload.action === 'reset') {
        tombalaState.drawn = [];
        tombalaState.card = generateTombalaCard();
        tombalaState.marked = new Set();
        tombalaState.cinko1 = false;
        tombalaState.cinko2 = false;
        tombalaState.tombala = false;
        addTombalaLog(`🔄 ${senderName} yeni ortak Tombala oyunu başlattı!`);
        playNote(523.25, 0.18, 'sine', 0.1);
      } else if (payload.action === 'draw') {
        if (!tombalaState.drawn.includes(payload.num)) {
          tombalaState.drawn.push(payload.num);
          addTombalaLog(`🎱 ${senderName} taş çekti: ${payload.num}`);
          playNote(660, 0.12, 'triangle', 0.1);
        }
      } else if (payload.action === 'announce') {
        addTombalaLog(`🏆 ${senderName}: ${payload.text}`);
        playFanfare();
      }
      if (activeGameKey === 'tombala') renderTombalaUI();
    }
  };

  function drawTombalaStone() {
    if (tombalaState.drawn.length >= 90) {
      addTombalaLog('⚠️ Torbada taş kalmadı! Yeni oyun başlatın.');
      renderTombalaUI();
      return;
    }
    const remaining = [];
    for (let i = 1; i <= 90; i++) {
      if (!tombalaState.drawn.includes(i)) remaining.push(i);
    }
    const num = remaining[Math.floor(Math.random() * remaining.length)];
    tombalaState.drawn.push(num);
    const me = window.getMyUsername ? window.getMyUsername() : 'Sen';
    addTombalaLog(`🎱 ${me} taş çekti: ${num}`);
    playNote(740, 0.15, 'triangle', 0.12);

    if (window.broadcastGameEvent) {
      window.broadcastGameEvent({ game: 'tombala', action: 'draw', num });
    }
    renderTombalaUI();
  }

  function resetSharedTombala() {
    tombalaState.drawn = [];
    tombalaState.card = generateTombalaCard();
    tombalaState.marked = new Set();
    tombalaState.cinko1 = false;
    tombalaState.cinko2 = false;
    tombalaState.tombala = false;
    const me = window.getMyUsername ? window.getMyUsername() : 'Sen';
    addTombalaLog(`🔄 ${me} yeni ortak Tombala oyunu başlattı!`);
    playNote(523.25, 0.18, 'sine', 0.1);

    if (window.broadcastGameEvent) {
      window.broadcastGameEvent({ game: 'tombala', action: 'reset' });
    }
    renderTombalaUI();
  }

  function swapMyTombalaCard() {
    tombalaState.card = generateTombalaCard();
    tombalaState.marked = new Set();
    tombalaState.cinko1 = false;
    tombalaState.cinko2 = false;
    tombalaState.tombala = false;
    addTombalaLog('🃏 Yeni tombala kartı aldın.');
    renderTombalaUI();
  }

  function toggleTombalaCell(num) {
    if (!tombalaState.drawn.includes(num)) {
      playBuzz();
      addTombalaLog(`❌ ${num} henüz torbadan çekilmedi!`);
      renderTombalaUI();
      return;
    }
    if (tombalaState.marked.has(num)) return;
    tombalaState.marked.add(num);
    playNote(880, 0.1, 'sine', 0.1);

    // Çinko & Tombala kontrolü
    let doneRows = 0;
    for (let r = 0; r < 3; r++) {
      const nums = tombalaState.card[r].filter(x => x !== null);
      if (nums.every(x => tombalaState.marked.has(x))) doneRows++;
    }
    const me = window.getMyUsername ? window.getMyUsername() : 'Sen';

    if (doneRows >= 1 && !tombalaState.cinko1) {
      tombalaState.cinko1 = true;
      const msg = '1. ÇİNKO YAPTI! 🎉';
      addTombalaLog(`🏆 ${me}: ${msg}`);
      playFanfare();
      if (window.broadcastGameEvent) window.broadcastGameEvent({ game: 'tombala', action: 'announce', text: msg });
    }
    if (doneRows >= 2 && !tombalaState.cinko2) {
      tombalaState.cinko2 = true;
      const msg = '2. ÇİNKO YAPTI! 🔥';
      addTombalaLog(`🏆 ${me}: ${msg}`);
      playFanfare();
      if (window.broadcastGameEvent) window.broadcastGameEvent({ game: 'tombala', action: 'announce', text: msg });
    }
    if (doneRows === 3 && !tombalaState.tombala) {
      tombalaState.tombala = true;
      const msg = 'TOMBALA YAPTI! 🎄👑';
      addTombalaLog(`🏆 ${me}: ${msg}`);
      playFanfare();
      if (window.broadcastGameEvent) window.broadcastGameEvent({ game: 'tombala', action: 'announce', text: msg });
    }
    renderTombalaUI();
  }

  function renderTombalaUI() {
    const stage = document.getElementById('tombalaStage');
    if (!stage) return;

    const latest = tombalaState.drawn.length ? tombalaState.drawn[tombalaState.drawn.length - 1] : '?';
    const recent = tombalaState.drawn.slice(-12).reverse();

    let cellsHtml = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 9; c++) {
        const val = tombalaState.card[r][c];
        if (val === null) {
          cellsHtml += `<div class="t-cell empty"></div>`;
        } else {
          const isMarked = tombalaState.marked.has(val);
          cellsHtml += `<div class="t-cell num ${isMarked ? 'marked' : ''}" data-num="${val}">${val}</div>`;
        }
      }
    }

    stage.innerHTML = `
      <div class="tombala-wrap">
        <div class="tombala-top">
          <div style="display:flex; align-items:center; gap:14px;">
            <div class="stone-ball">${latest}</div>
            <div>
              <div style="font-size:12px; color:#94a3b8;">Çekilen Taş (${tombalaState.drawn.length} / 90)</div>
              <div style="font-size:15px; font-weight:700; color:#fde047; margin-top:2px;">
                ${tombalaState.tombala ? '👑 TOMBALA!' : tombalaState.cinko2 ? '🔥 2. Çinko Tamam' : tombalaState.cinko1 ? '🎉 1. Çinko Tamam' : 'Kartındaki çıkan sayılara tıkla!'}
              </div>
            </div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button style="background:#059669;" id="btnDrawStone">🎱 Taş Çek</button>
            <button style="background:#3b82f6;" id="btnSwapCard">🃏 Kart Değiştir</button>
            <button style="background:#d97706;" id="btnResetTombala">🔄 Yeni Ortak Oyun</button>
          </div>
        </div>

        <div class="tombala-card">
          <div class="tombala-grid">${cellsHtml}</div>
        </div>

        <div>
          <div style="font-size:11px; color:#94a3b8; margin-bottom:5px;">Son Çıkan Taşlar (En yeni solda):</div>
          <div class="tombala-history">
            ${recent.length ? recent.map((n, i) => `<span class="mini-stone ${i === 0 ? 'latest' : ''}">${n}</span>`).join('') : '<span style="font-size:12px; color:#64748b;">Henüz taş çekilmedi</span>'}
          </div>
        </div>

        <div class="tombala-log">
          ${tombalaState.log.map(line => `<div>${line}</div>`).join('')}
        </div>
      </div>
    `;

    document.getElementById('btnDrawStone').onclick = drawTombalaStone;
    document.getElementById('btnSwapCard').onclick = swapMyTombalaCard;
    document.getElementById('btnResetTombala').onclick = resetSharedTombala;
    stage.querySelectorAll('.t-cell.num').forEach(el => {
      el.onclick = () => toggleTombalaCell(Number(el.dataset.num));
    });
  }

  function startTombala() {
    const root = getContainer();
    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#fde047;">🎱 Yılbaşı Tombalası (Oda ile Canlı)</div>
        <div style="font-size:12px; color:#94a3b8;">Aynı odadaki herkes ortak torbadan oynar</div>
      </div>
      <div class="game-stage" id="tombalaStage"></div>
    `;
    renderTombalaUI();
    currentCleanup = () => {};
  }

  // =========================================================================
  // 2. OYUN: YILBAŞI YILANI (SNAKE)
  // =========================================================================
  function startSnake() {
    const root = getContainer();
    let best = Number(localStorage.getItem('bizimses_snake_best') || 0);

    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#34d399;">🐍 Yılbaşı Yılanı</div>
        <button style="background:#2563eb; padding:6px 12px; font-size:12px;" id="snakeRestartBtn">🔄 Yeniden Başlat</button>
      </div>
      <div class="game-stage">
        <div class="game-hud">
          <span class="hud-pill" id="snakeScore">Skor: 0</span>
          <span class="hud-pill" id="snakeBest">🏆 Rekor: ${best}</span>
        </div>
        <canvas id="snakeCanvas" class="game-canvas" width="520" height="400"></canvas>
        <div class="game-controls-hint">Yön Tuşları veya <b>W A S D</b> ile yönlendir • <b>Boşluk (Space)</b> ile duraklat / yeniden başlat</div>
      </div>
    `;

    const canvas = document.getElementById('snakeCanvas');
    const ctx = canvas.getContext('2d');
    const CELL = 20, COLS = 26, ROWS = 20;

    let snake, dir, dirQueue, food, bonus, bonusTimer, score, gameOver, paused, acc, lastTime, rafId;

    function spawnCell(exclude) {
      while (true) {
        const p = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
        if (!exclude.some(s => s && s.x === p.x && s.y === p.y)) return p;
      }
    }

    function reset() {
      snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
      dir = { x: 1, y: 0 };
      dirQueue = [];
      food = spawnCell(snake);
      bonus = null;
      bonusTimer = 0;
      score = 0;
      gameOver = false;
      paused = false;
      acc = 0;
      document.getElementById('snakeScore').textContent = 'Skor: 0';
    }

    function onKeyDown(e) {
      if (isTyping()) return;
      const key = e.key;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(key)) e.preventDefault();

      if (key === ' ') {
        if (gameOver) reset();
        else paused = !paused;
        return;
      }

      let next = null;
      if (key === 'ArrowUp' || key === 'w' || key === 'W') next = { x: 0, y: -1 };
      else if (key === 'ArrowDown' || key === 's' || key === 'S') next = { x: 0, y: 1 };
      else if (key === 'ArrowLeft' || key === 'a' || key === 'A') next = { x: -1, y: 0 };
      else if (key === 'ArrowRight' || key === 'd' || key === 'D') next = { x: 1, y: 0 };

      if (next) {
        const lastPlanned = dirQueue.length ? dirQueue[dirQueue.length - 1] : dir;
        if (lastPlanned.x + next.x !== 0 || lastPlanned.y + next.y !== 0) {
          if (dirQueue.length < 2) dirQueue.push(next);
        }
      }
    }

    function step() {
      if (dirQueue.length) dir = dirQueue.shift();
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

      // Duvar veya kendine çarpma
      if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS || snake.some(s => s.x === head.x && s.y === head.y)) {
        gameOver = true;
        playBuzz();
        return;
      }

      snake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        score += 10;
        playNote(660, 0.11, 'sine', 0.12);
        food = spawnCell([...snake, bonus]);
        if (!bonus && Math.random() < 0.28) {
          bonus = spawnCell([...snake, food]);
          bonusTimer = 55;
        }
      } else if (bonus && head.x === bonus.x && head.y === bonus.y) {
        score += 30;
        playFanfare();
        bonus = null;
      } else {
        snake.pop();
      }

      if (bonus) {
        bonusTimer--;
        if (bonusTimer <= 0) bonus = null;
      }

      document.getElementById('snakeScore').textContent = `Skor: ${score}`;
      if (score > best) {
        best = score;
        localStorage.setItem('bizimses_snake_best', String(best));
        document.getElementById('snakeBest').textContent = `🏆 Rekor: ${best}`;
      }
    }

    function draw() {
      ctx.fillStyle = '#07131c';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Hafif ızgara
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= COLS; x++) {
        ctx.beginPath(); ctx.moveTo(x * CELL, 0); ctx.lineTo(x * CELL, canvas.height); ctx.stroke();
      }
      for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath(); ctx.moveTo(0, y * CELL); ctx.lineTo(canvas.width, y * CELL); ctx.stroke();
      }

      // Hediye paketi (yem)
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(food.x * CELL + 2, food.y * CELL + 2, CELL - 4, CELL - 4);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(food.x * CELL + 8, food.y * CELL + 2, 4, CELL - 4);
      ctx.fillRect(food.x * CELL + 2, food.y * CELL + 8, CELL - 4, 4);

      // Bonus altın yıldız
      if (bonus) {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(bonus.x * CELL + CELL / 2, bonus.y * CELL + CELL / 2, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = '12px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText('★', bonus.x * CELL + CELL / 2, bonus.y * CELL + 14);
      }

      // Şeker kamışı desenli yılbaşı yılanı
      snake.forEach((seg, i) => {
        ctx.fillStyle = i === 0 ? '#10b981' : (i % 2 === 0 ? '#22c55e' : '#dc2626');
        ctx.beginPath();
        ctx.roundRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2, 5);
        ctx.fill();
        if (i === 0) {
          ctx.fillStyle = '#fff';
          ctx.fillRect(seg.x * CELL + 5, seg.y * CELL + 5, 3, 3);
          ctx.fillRect(seg.x * CELL + 12, seg.y * CELL + 5, 3, 3);
        }
      });

      if (paused || gameOver) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = gameOver ? '#f87171' : '#fde047';
        ctx.font = 'bold 28px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(gameOver ? 'OYUN BİTTİ!' : 'DURAKLATILDI', canvas.width / 2, canvas.height / 2 - 10);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '15px Segoe UI';
        ctx.fillText(gameOver ? `Skorun: ${score} — Tekrar oynamak için Boşluk'a bas` : 'Devam etmek için Boşluk tuşuna bas', canvas.width / 2, canvas.height / 2 + 22);
      }
    }

    let running = true;
    function loop(now) {
      if (!running) return;
      const deltaMs = Math.min(now - lastTime, 100);
      lastTime = now;

      if (!paused && !gameOver) {
        const stepMs = Math.max(68, 125 - Math.floor(score / 40) * 5);
        acc += deltaMs;
        while (acc >= stepMs) {
          step();
          acc -= stepMs;
          if (gameOver) break;
        }
      }
      draw();
      rafId = requestAnimationFrame(loop);
    }

    reset();
    lastTime = performance.now();
    window.addEventListener('keydown', onKeyDown);
    document.getElementById('snakeRestartBtn').onclick = reset;
    rafId = requestAnimationFrame(loop);

    currentCleanup = () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }

  // =========================================================================
  // 3. OYUN: KUZEY KUTBU TIRMANIŞI (PLATFORM ZIPLAMA)
  // =========================================================================
  function startJumper() {
    const root = getContainer();
    let best = Number(localStorage.getItem('bizimses_jump_best') || 0);

    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#93c5fd;">🏔️ Kuzey Kutbu Tırmanışı</div>
        <button style="background:#2563eb; padding:6px 12px; font-size:12px;" id="jumpRestartBtn">🔄 Yeniden Başlat</button>
      </div>
      <div class="game-stage">
        <div class="game-hud">
          <span class="hud-pill" id="jumpScore">Yükseklik: 0m</span>
          <span class="hud-pill" id="jumpBest">🏆 Rekor: ${best}m</span>
        </div>
        <canvas id="jumpCanvas" class="game-canvas" width="420" height="480"></canvas>
        <div class="game-controls-hint"><b>← / →</b> veya <b>A / D</b> ile sağa-sola kay • Altın yaylı platformlar süper zıplatır, çatlak buz kırılır!</div>
      </div>
    `;

    const canvas = document.getElementById('jumpCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const keys = { left: false, right: false };

    let player, platforms, totalClimb, score, gameOver, lastWasFragile, lastTime, rafId;

    function makePlatform(y, forceNormal = false) {
      let type = 'normal';
      if (!forceNormal) {
        const r = Math.random();
        if (r < 0.14) type = 'spring';
        else if (r < 0.34 && score > 15) type = 'moving';
        else if (r < 0.50 && !lastWasFragile && score > 10) type = 'fragile';
      }
      lastWasFragile = (type === 'fragile');
      const pw = type === 'spring' ? 66 : 74;
      return {
        x: Math.random() * (W - pw - 16) + 8,
        y,
        w: pw,
        h: 13,
        type,
        vx: type === 'moving' ? (Math.random() < 0.5 ? 1.8 : -1.8) : 0,
        broken: false
      };
    }

    function reset() {
      player = { x: W / 2 - 16, y: H - 80, w: 32, h: 36, vx: 0, vy: -11.5 };
      platforms = [];
      totalClimb = 0;
      score = 0;
      gameOver = false;
      lastWasFragile = false;

      // Başlangıç güvenli tabanı
      platforms.push({ x: W / 2 - 55, y: H - 30, w: 110, h: 14, type: 'normal', vx: 0, broken: false });
      let y = H - 95;
      while (y > -40) {
        platforms.push(makePlatform(y, y > H - 220));
        y -= 62 + Math.random() * 28;
      }
      document.getElementById('jumpScore').textContent = 'Yükseklik: 0m';
    }

    function onKeyDown(e) {
      if (isTyping()) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); keys.left = true; }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); keys.right = true; }
      if (e.key === ' ' && gameOver) { e.preventDefault(); reset(); }
    }
    function onKeyUp(e) {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    }

    function update(dt) {
      if (gameOver) return;

      // Yatay hareket
      if (keys.left) player.vx = -5.6;
      else if (keys.right) player.vx = 5.6;
      else player.vx *= Math.pow(0.78, dt);

      player.x += player.vx * dt;
      if (player.x + player.w < 0) player.x = W;
      if (player.x > W) player.x = -player.w;

      // Hareketli platformlar
      for (const p of platforms) {
        if (p.type === 'moving') {
          p.x += p.vx * dt;
          if (p.x < 6 || p.x + p.w > W - 6) p.vx *= -1;
        }
      }

      const prevBottom = player.y + player.h;
      player.vy += 0.42 * dt;
      player.y += player.vy * dt;
      const currBottom = player.y + player.h;

      // Düşerken platforma basma kontrolü
      if (player.vy > 0) {
        for (const p of platforms) {
          if (p.broken) continue;
          const withinX = (player.x + player.w - 6 > p.x) && (player.x + 6 < p.x + p.w);
          const crossedTop = (prevBottom <= p.y + 10) && (currBottom >= p.y);
          if (withinX && crossedTop) {
            if (p.type === 'spring') {
              player.vy = -17.8;
              playNote(784, 0.2, 'sine', 0.14);
            } else {
              player.vy = -11.6;
              playNote(440, 0.09, 'triangle', 0.1);
            }
            if (p.type === 'fragile') p.broken = true;
            break;
          }
        }
      }

      // Yukarı tırmandıkça kamerayı kaydır
      if (player.y < H * 0.42) {
        const diff = H * 0.42 - player.y;
        player.y = H * 0.42;
        totalClimb += diff;
        for (const p of platforms) p.y += diff;

        score = Math.floor(totalClimb / 12);
        document.getElementById('jumpScore').textContent = `Yükseklik: ${score}m`;
        if (score > best) {
          best = score;
          localStorage.setItem('bizimses_jump_best', String(best));
          document.getElementById('jumpBest').textContent = `🏆 Rekor: ${best}m`;
        }
      }

      // Eski platformları temizle ve üste yenilerini ekle
      platforms = platforms.filter(p => p.y < H + 30 && !p.broken);
      let highestY = platforms.reduce((min, p) => Math.min(min, p.y), H);
      while (highestY > -30) {
        const gap = 58 + Math.random() * 34;
        highestY -= gap;
        platforms.push(makePlatform(highestY));
      }

      // Aşağı düşme
      if (player.y > H + 20) {
        gameOver = true;
        playBuzz();
      }
    }

    function draw() {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#020617');
      grad.addColorStop(1, '#1e3a5f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Platformlar
      for (const p of platforms) {
        if (p.type === 'normal') ctx.fillStyle = '#e2e8f0';
        else if (p.type === 'moving') ctx.fillStyle = '#34d399';
        else if (p.type === 'spring') ctx.fillStyle = '#fbbf24';
        else if (p.type === 'fragile') ctx.fillStyle = '#7dd3fc';

        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.fill();

        if (p.type === 'spring') {
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(p.x + p.w / 2 - 10, p.y - 5, 20, 5);
        } else if (p.type === 'fragile') {
          ctx.strokeStyle = '#0369a1';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.x + 15, p.y + 2);
          ctx.lineTo(p.x + p.w / 2, p.y + 10);
          ctx.lineTo(p.x + p.w - 15, p.y + 3);
          ctx.stroke();
        }
      }

      // Noel Baba / Kardan Adam karakteri
      const px = player.x, py = player.y;
      // Gövde
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.roundRect(px + 4, py + 14, 24, 22, 8);
      ctx.fill();
      // Kemer
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px + 4, py + 24, 24, 4);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(px + 13, py + 23, 6, 6);
      // Kafa
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(px + 16, py + 11, 9, 0, Math.PI * 2);
      ctx.fill();
      // Şapka
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(px + 6, py + 7);
      ctx.lineTo(px + 16, py - 5);
      ctx.lineTo(px + 26, py + 7);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillRect(px + 6, py + 5, 20, 3);
      ctx.beginPath();
      ctx.arc(px + 16, py - 5, 3, 0, Math.PI * 2);
      ctx.fill();

      if (gameOver) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#f87171';
        ctx.font = 'bold 28px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText('DÜŞTÜN!', W / 2, H / 2 - 14);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '16px Segoe UI';
        ctx.fillText(`Ulaştığın Yükseklik: ${score}m`, W / 2, H / 2 + 16);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '13px Segoe UI';
        ctx.fillText('Tekrar tırmanmak için Boşluk tuşuna bas', W / 2, H / 2 + 44);
      }
    }

    let running = true;
    function loop(now) {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 16.6667, 2.2);
      lastTime = now;
      update(dt);
      draw();
      rafId = requestAnimationFrame(loop);
    }

    reset();
    lastTime = performance.now();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    document.getElementById('jumpRestartBtn').onclick = reset;
    rafId = requestAnimationFrame(loop);

    currentCleanup = () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }

  // =========================================================================
  // 4. OYUN: YILBAŞI RİTİM (OK TUŞLARINA BASARAK ŞARKIYI DEVAM ETTİR)
  // =========================================================================
  function startRhythm() {
    const root = getContainer();
    let best = Number(localStorage.getItem('bizimses_rhythm_best') || 0);

    // Notalar: [frekans, vuruş, şerit(0:←, 1:↓, 2:↑, 3:→)]
    const SONGS = {
      jingle: {
        name: 'Jingle Bells',
        bpm: 128,
        notes: [
          [329.63, 1, 2], [329.63, 1, 2], [329.63, 2, 2],
          [329.63, 1, 1], [329.63, 1, 1], [329.63, 2, 1],
          [329.63, 1, 2], [392.00, 1, 3], [261.63, 1.5, 0], [293.66, 0.5, 1], [329.63, 3, 2],
          [349.23, 1, 3], [349.23, 1, 3], [349.23, 1.5, 3], [349.23, 0.5, 2],
          [349.23, 1, 2], [329.63, 1, 1], [329.63, 1, 1], [329.63, 1, 2],
          [329.63, 1, 2], [293.66, 1, 1], [293.66, 1, 1], [329.63, 1, 2], [293.66, 2, 0], [392.00, 2, 3],
          [329.63, 1, 2], [329.63, 1, 2], [329.63, 2, 2],
          [329.63, 1, 1], [329.63, 1, 1], [329.63, 2, 1],
          [329.63, 1, 2], [392.00, 1, 3], [261.63, 1.5, 0], [293.66, 0.5, 1], [329.63, 3, 2],
          [349.23, 1, 3], [349.23, 1, 3], [349.23, 1.5, 3], [349.23, 0.5, 2],
          [349.23, 1, 2], [329.63, 1, 1], [329.63, 1, 1], [392.00, 1, 3],
          [392.00, 1, 3], [349.23, 1, 2], [293.66, 1, 1], [261.63, 3, 0]
        ]
      },
      wish: {
        name: 'We Wish You a Merry Christmas',
        bpm: 132,
        notes: [
          [392.00, 1, 0], [523.25, 1, 2], [523.25, 0.5, 2], [587.33, 0.5, 3], [523.25, 0.5, 2], [493.88, 0.5, 1],
          [440.00, 1, 0], [440.00, 1, 0], [440.00, 1, 1], [587.33, 1, 3], [587.33, 0.5, 3], [659.25, 0.5, 3],
          [587.33, 0.5, 2], [523.25, 0.5, 1], [493.88, 1, 1], [392.00, 1, 0], [392.00, 1, 0],
          [659.25, 1, 3], [659.25, 0.5, 3], [698.46, 0.5, 3], [659.25, 0.5, 2], [587.33, 0.5, 1],
          [523.25, 1, 2], [440.00, 1, 0], [392.00, 0.5, 0], [392.00, 0.5, 1],
          [440.00, 1, 1], [587.33, 1, 3], [493.88, 1, 2], [523.25, 2.5, 0]
        ]
      }
    };

    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#f472b6;">🎵 Yılbaşı Ritim</div>
        <div style="display:flex; gap:8px; align-items:center;">
          <select id="songSelect" style="width:auto; margin:0; padding:6px 10px; font-size:12px;">
            <option value="jingle">🔔 Jingle Bells</option>
            <option value="wish">🎄 Merry Christmas</option>
          </select>
          <button style="background:#2563eb; padding:6px 12px; font-size:12px;" id="rhythmRestartBtn">🔄 Başlat</button>
        </div>
      </div>
      <div class="game-stage">
        <div class="game-hud">
          <span class="hud-pill" id="rhythmScore">Skor: 0</span>
          <span class="hud-pill" id="rhythmCombo">🔥 Kombo: 0</span>
          <span class="hud-pill" id="rhythmEnergy">🎵 Şarkı Enerjisi: 100%</span>
          <span class="hud-pill" id="rhythmBest">🏆 Rekor: ${best}</span>
        </div>
        <canvas id="rhythmCanvas" class="game-canvas" width="440" height="460"></canvas>
        <div class="game-controls-hint">Oklar alttaki çizgiye geldiğinde <b>← ↓ ↑ →</b> tuşlarına bas — Doğru bastıkça şarkı çalmaya devam eder!</div>
      </div>
    `;

    const canvas = document.getElementById('rhythmCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const LANE_W = W / 4;
    const HIT_Y = H - 68;
    const TRAVEL_TIME = 1.6; // saniye
    const SYMBOLS = ['←', '↓', '↑', '→'];
    const COLORS = ['#38bdf8', '#f43f5e', '#fbbf24', '#34d399'];
    const KEY_MAP = { ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3 };

    let notes = [];
    let songClock = 0;
    let nextScheduleTime = 1.6;
    let loopCount = 0;
    let score = 0;
    let combo = 0;
    let energy = 100;
    let gameOver = false;
    let feedback = { text: '', color: '#fff', timer: 0 };
    let laneFlash = [0, 0, 0, 0];
    let lastTime = performance.now();
    let rafId;

    function queueSongPass() {
      const key = document.getElementById('songSelect').value;
      const song = SONGS[key] || SONGS.jingle;
      const speedMult = Math.min(1 + loopCount * 0.08, 1.35);
      const secPerBeat = (60 / song.bpm) / speedMult;

      for (const [freq, beats, lane] of song.notes) {
        notes.push({
          lane,
          freq,
          dur: Math.max(0.18, beats * secPerBeat * 0.85),
          targetTime: nextScheduleTime,
          hit: false,
          missed: false
        });
        nextScheduleTime += beats * secPerBeat;
      }
      nextScheduleTime += 0.8;
      loopCount++;
    }

    function updateHud() {
      document.getElementById('rhythmScore').textContent = `Skor: ${score}`;
      document.getElementById('rhythmCombo').textContent = `🔥 Kombo: ${combo}`;
      document.getElementById('rhythmEnergy').textContent = `🎵 Şarkı Enerjisi: ${Math.max(0, Math.round(energy))}%`;
      if (score > best) {
        best = score;
        localStorage.setItem('bizimses_rhythm_best', String(best));
        document.getElementById('rhythmBest').textContent = `🏆 Rekor: ${best}`;
      }
    }

    function reset() {
      notes = [];
      songClock = 0;
      nextScheduleTime = 1.65;
      loopCount = 0;
      score = 0;
      combo = 0;
      energy = 100;
      gameOver = false;
      feedback = { text: 'HAZIR OL!', color: '#fde047', timer: 1.0 };
      laneFlash = [0, 0, 0, 0];
      queueSongPass();
      updateHud();
    }

    function triggerMiss(label) {
      combo = 0;
      energy -= 12;
      playBuzz();
      feedback = { text: label, color: '#f87171', timer: 0.55 };
      if (energy <= 0) {
        energy = 0;
        gameOver = true;
      }
      updateHud();
    }

    function onKeyDown(e) {
      if (isTyping()) return;
      if (e.key === ' ' && gameOver) { e.preventDefault(); reset(); return; }
      if (!(e.key in KEY_MAP)) return;
      e.preventDefault();
      if (gameOver) return;

      const lane = KEY_MAP[e.key];
      laneFlash[lane] = 0.18;

      // Bu şeritte vuruş çizgisine en yakın notayı bul
      let bestNote = null;
      let bestDist = Infinity;
      for (const n of notes) {
        if (n.lane !== lane || n.hit || n.missed) continue;
        const y = HIT_Y - (n.targetTime - songClock) * ((HIT_Y + 30) / TRAVEL_TIME);
        const dist = Math.abs(y - HIT_Y);
        if (dist < bestDist) {
          bestDist = dist;
          bestNote = n;
        }
      }

      if (bestNote && bestDist <= 58) {
        bestNote.hit = true;
        // ŞARKI NOTASINI ÇAL! (Başarılı basınca şarkı devam eder)
        playNote(bestNote.freq, bestNote.dur, 'triangle', 0.22);
        playNote(bestNote.freq * 2, bestNote.dur * 0.5, 'sine', 0.06);

        combo++;
        energy = Math.min(100, energy + 4);
        if (bestDist <= 26) {
          score += 100 + combo * 5;
          feedback = { text: '✨ MÜKEMMEL!', color: '#fde047', timer: 0.45 };
        } else {
          score += 50 + combo * 2;
          feedback = { text: '👍 İYİ!', color: '#34d399', timer: 0.45 };
        }
        updateHud();
      } else {
        triggerMiss('YANLIŞ TUŞ!');
      }
    }

    function update(dtSec) {
      if (gameOver) return;
      songClock += dtSec;

      if (nextScheduleTime - songClock < 3.0) {
        queueSongPass();
      }

      for (let i = 0; i < 4; i++) {
        if (laneFlash[i] > 0) laneFlash[i] = Math.max(0, laneFlash[i] - dtSec);
      }
      if (feedback.timer > 0) feedback.timer = Math.max(0, feedback.timer - dtSec);

      for (const n of notes) {
        if (n.hit || n.missed) continue;
        const y = HIT_Y - (n.targetTime - songClock) * ((HIT_Y + 30) / TRAVEL_TIME);
        if (y > HIT_Y + 58) {
          n.missed = true;
          triggerMiss('KAÇIRDIN!');
        }
      }

      // Geçmiş notaları bellekten temizle
      if (notes.length > 100) {
        notes = notes.filter(n => !n.hit && !n.missed || n.targetTime > songClock - 1);
      }
    }

    function draw() {
      ctx.fillStyle = '#090d1a';
      ctx.fillRect(0, 0, W, H);

      // 4 Şerit
      for (let i = 0; i < 4; i++) {
        const x = i * LANE_W;
        if (laneFlash[i] > 0) {
          ctx.fillStyle = 'rgba(255,255,255,0.12)';
          ctx.fillRect(x, 0, LANE_W, H);
        }
        ctx.strokeStyle = 'rgba(148,163,184,0.12)';
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();

        // Hedef kutusu
        ctx.strokeStyle = COLORS[i];
        ctx.lineWidth = laneFlash[i] > 0 ? 4 : 2;
        ctx.beginPath();
        ctx.roundRect(x + 18, HIT_Y - 24, LANE_W - 36, 48, 10);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.font = 'bold 26px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(SYMBOLS[i], x + LANE_W / 2, HIT_Y + 9);
      }

      // Kayan notalar
      for (const n of notes) {
        if (n.hit || n.missed) continue;
        const y = HIT_Y - (n.targetTime - songClock) * ((HIT_Y + 30) / TRAVEL_TIME);
        if (y < -40 || y > H + 40) continue;

        const x = n.lane * LANE_W;
        ctx.fillStyle = COLORS[n.lane];
        ctx.beginPath();
        ctx.roundRect(x + 22, y - 20, LANE_W - 44, 40, 10);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 24px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(SYMBOLS[n.lane], x + LANE_W / 2, y + 9);
      }

      // Anlık geri bildirim
      if (feedback.timer > 0) {
        ctx.fillStyle = feedback.color;
        ctx.font = 'bold 22px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(feedback.text, W / 2, 56);
      }

      // Enerji çubuğu
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(20, 12, W - 40, 8);
      ctx.fillStyle = energy > 40 ? '#10b981' : '#ef4444';
      ctx.fillRect(20, 12, ((W - 40) * Math.max(0, energy)) / 100, 8);

      if (gameOver) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#f87171';
        ctx.font = 'bold 28px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText('ŞARKI DURDU!', W / 2, H / 2 - 14);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '16px Segoe UI';
        ctx.fillText(`Final Skoru: ${score}`, W / 2, H / 2 + 16);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '13px Segoe UI';
        ctx.fillText('Yeniden başlamak için Boşluk tuşuna bas', W / 2, H / 2 + 44);
      }
    }

    let running = true;
    function loop(now) {
      if (!running) return;
      const dtSec = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      update(dtSec);
      draw();
      rafId = requestAnimationFrame(loop);
    }

    reset();
    lastTime = performance.now();
    window.addEventListener('keydown', onKeyDown);
    document.getElementById('rhythmRestartBtn').onclick = reset;
    document.getElementById('songSelect').onchange = reset;
    rafId = requestAnimationFrame(loop);

    currentCleanup = () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }

  // =========================================================================
  // 5. OYUN: KAR TOPU PANAYIRI (FARE İLE YILBAŞI HEDEF VURMA)
  // =========================================================================
  function startSnowball() {
    const root = getContainer();
    let best = Number(localStorage.getItem('bizimses_snowball_best') || 0);

    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#fcd34d;">🎯 Kar Topu Panayırı</div>
        <button style="background:#2563eb; padding:6px 12px; font-size:12px;" id="snowRestartBtn">🔄 Yeniden Başlat</button>
      </div>
      <div class="game-stage">
        <div class="game-hud">
          <span class="hud-pill" id="sbScore">Skor: 0</span>
          <span class="hud-pill" id="sbCombo">🔥 Seri: x1</span>
          <span class="hud-pill" id="sbTime">⏱️ Süre: 45s</span>
          <span class="hud-pill" id="sbBest">🏆 Rekor: ${best}</span>
        </div>
        <canvas id="snowballCanvas" class="game-canvas" width="560" height="400" style="cursor:crosshair;"></canvas>
        <div class="game-controls-hint">⛄ Kardan Adam: <b>+10</b> • 🎁 Altın Hediye: <b>+30 & +2sn</b> • 💣 Kömür Bombası: <b>-25 (Sakın Vurma!)</b></div>
      </div>
    `;

    const canvas = document.getElementById('snowballCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;

    let targets, particles, popups, score, combo, timeLeft, spawnAcc, shots, hits, gameOver, lastTime, rafId;

    function updateHud() {
      const mult = Math.min(4, 1 + Math.floor(combo / 3));
      document.getElementById('sbScore').textContent = `Skor: ${score}`;
      document.getElementById('sbCombo').textContent = `🔥 Seri: x${mult}`;
      document.getElementById('sbTime').textContent = `⏱️ Süre: ${Math.max(0, Math.ceil(timeLeft))}s`;
      if (score > best) {
        best = score;
        localStorage.setItem('bizimses_snowball_best', String(best));
        document.getElementById('sbBest').textContent = `🏆 Rekor: ${best}`;
      }
    }

    function spawnTarget() {
      const r = Math.random();
      let type = 'snowman', radius = 28, speed = 1.4, life = 2.6;
      if (r < 0.22) { type = 'gift'; radius = 21; speed = 2.6; life = 1.9; }
      else if (r < 0.44) { type = 'coal'; radius = 24; speed = 1.8; life = 2.4; }

      const fromLeft = Math.random() < 0.5;
      targets.push({
        type,
        r: radius,
        x: fromLeft ? 45 : W - 45,
        y: 70 + Math.random() * (H - 140),
        vx: (fromLeft ? 1 : -1) * (speed + Math.random() * 1.1),
        vy: (Math.random() - 0.5) * 1.2,
        life,
        maxLife: life
      });
    }

    function spawnBurst(x, y, color, count = 14) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.5 + Math.random() * 4;
        particles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 2 + Math.random() * 3.5, color, life: 0.55 });
      }
    }

    function reset() {
      targets = [];
      particles = [];
      popups = [];
      score = 0;
      combo = 0;
      timeLeft = 45;
      spawnAcc = 0;
      shots = 0;
      hits = 0;
      gameOver = false;
      spawnTarget();
      spawnTarget();
      updateHud();
    }

    function onMouseDown(e) {
      if (gameOver) { reset(); return; }
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left) * (W / rect.width);
      const my = (e.clientY - rect.top) * (H / rect.height);
      shots++;

      let hitIndex = -1;
      for (let i = targets.length - 1; i >= 0; i--) {
        const t = targets[i];
        const dist = Math.hypot(mx - t.x, my - t.y);
        if (dist <= t.r + 5) {
          hitIndex = i;
          break;
        }
      }

      if (hitIndex !== -1) {
        const t = targets.splice(hitIndex, 1)[0];
        if (t.type === 'coal') {
          score = Math.max(0, score - 25);
          combo = 0;
          playBuzz();
          spawnBurst(t.x, t.y, '#ef4444', 18);
          popups.push({ x: t.x, y: t.y, text: '-25 KÖMÜR!', color: '#f87171', life: 0.85 });
        } else {
          hits++;
          combo++;
          const mult = Math.min(4, 1 + Math.floor(combo / 3));
          const pts = (t.type === 'gift' ? 30 : 10) * mult;
          score += pts;
          if (t.type === 'gift') {
            timeLeft += 2;
            playFanfare();
            spawnBurst(t.x, t.y, '#fde047', 18);
            popups.push({ x: t.x, y: t.y, text: `+${pts} & +2sn!`, color: '#fde047', life: 0.9 });
          } else {
            playNote(580 + combo * 20, 0.1, 'sine', 0.12);
            spawnBurst(t.x, t.y, '#e0f2fe', 14);
            popups.push({ x: t.x, y: t.y, text: `+${pts}`, color: '#34d399', life: 0.75 });
          }
        }
      } else {
        combo = 0;
        playNote(220, 0.06, 'sine', 0.05);
        spawnBurst(mx, my, '#ffffff', 6);
      }
      updateHud();
    }

    function update(dtSec) {
      if (gameOver) return;
      const dt = dtSec * 60;
      timeLeft -= dtSec;
      if (timeLeft <= 0) {
        timeLeft = 0;
        gameOver = true;
        playFanfare();
        updateHud();
        return;
      }

      spawnAcc += dtSec;
      if (spawnAcc >= 0.68 && targets.length < 6) {
        spawnAcc = 0;
        spawnTarget();
      }

      for (const t of targets) {
        t.x += t.vx * dt;
        t.y += t.vy * dt;
        t.life -= dtSec;
        if (t.x < t.r + 6 || t.x > W - t.r - 6) t.vx *= -1;
        if (t.y < t.r + 12 || t.y > H - t.r - 24) t.vy *= -1;
      }
      targets = targets.filter(t => t.life > 0);

      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.12 * dt;
        p.life -= dtSec;
      }
      particles = particles.filter(p => p.life > 0);

      for (const pop of popups) {
        pop.y -= 1.1 * dt;
        pop.life -= dtSec;
      }
      popups = popups.filter(p => p.life > 0);

      updateHud();
    }

    function draw() {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#1e3a5f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Kar tepeleri arka plan
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.ellipse(140, H + 15, 220, 65, 0, 0, Math.PI * 2);
      ctx.ellipse(430, H + 20, 240, 70, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hedefler
      for (const t of targets) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, t.life * 2.5);
        if (t.type === 'snowman') {
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath(); ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.stroke();
          ctx.font = '26px Segoe UI'; ctx.textAlign = 'center'; ctx.fillText('⛄', t.x, t.y + 9);
        } else if (t.type === 'gift') {
          ctx.fillStyle = '#fef08a';
          ctx.beginPath(); ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.stroke();
          ctx.font = '22px Segoe UI'; ctx.textAlign = 'center'; ctx.fillText('🎁', t.x, t.y + 8);
        } else {
          ctx.fillStyle = '#1f2937';
          ctx.beginPath(); ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3; ctx.stroke();
          ctx.font = '22px Segoe UI'; ctx.textAlign = 'center'; ctx.fillText('💣', t.x, t.y + 8);
        }
        ctx.restore();
      }

      // Parçacıklar
      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, p.life * 1.8);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Puan yazıları
      for (const pop of popups) {
        ctx.fillStyle = pop.color;
        ctx.font = 'bold 16px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(pop.text, pop.x, pop.y);
      }

      if (gameOver) {
        const acc = shots ? Math.round((hits / shots) * 100) : 0;
        ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 28px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText('SÜRE DOLDU! 🎉', W / 2, H / 2 - 22);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '17px Segoe UI';
        ctx.fillText(`Skorun: ${score}  •  İsabet Oranı: %${acc}`, W / 2, H / 2 + 12);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '13px Segoe UI';
        ctx.fillText('Tekrar oynamak için ekrana tıkla', W / 2, H / 2 + 44);
      }
    }

    let running = true;
    function loop(now) {
      if (!running) return;
      const dtSec = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      update(dtSec);
      draw();
      rafId = requestAnimationFrame(loop);
    }

    reset();
    lastTime = performance.now();
    canvas.addEventListener('mousedown', onMouseDown);
    document.getElementById('snowRestartBtn').onclick = reset;
    rafId = requestAnimationFrame(loop);

    currentCleanup = () => {
      running = false;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('mousedown', onMouseDown);
    };
  }

  window.GameCenter = { openHub, launch, stopCurrent };
})();
