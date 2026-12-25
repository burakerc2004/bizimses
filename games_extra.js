(function () {
  // === YENİ OYUNLAR İÇİN EK STİLLER ===
  if (!document.getElementById('bizimses-extra-v4-css')) {
    const st = document.createElement('style');
    st.id = 'bizimses-extra-v4-css';
    st.textContent = `
      /* MAYIN TARLASI */
      .ms-toolbar {
        display: flex; gap: 6px; flex-wrap: wrap; align-items: center; justify-content: center;
      }
      .ms-diff-btn {
        background: #1e293b; border: 1px solid #475569; color: #cbd5e1;
        padding: 6px 10px; font-size: 12px; border-radius: 7px;
      }
      .ms-diff-btn.active { background: #2563eb; border-color: #60a5fa; color: #fff; }
      .ms-board-wrap {
        max-width: 100%; max-height: 440px; overflow: auto;
        padding: 8px; background: #020617; border: 2px solid #334155; border-radius: 10px;
      }
      .ms-grid { display: grid; gap: 2px; width: fit-content; margin: 0 auto; }
      .ms-cell {
        display: flex; align-items: center; justify-content: center;
        font-weight: 800; border-radius: 4px; cursor: pointer;
        background: linear-gradient(145deg, #334155, #1e293b);
        border: 1px solid #475569; color: #f8fafc; transition: background 0.08s;
      }
      .ms-cell:hover:not(.revealed) { background: #475569; }
      .ms-cell.revealed {
        background: #0f172a; border-color: #1e293b; cursor: default;
      }
      .ms-cell.revealed.has-num { cursor: pointer; }
      .ms-cell.mine-hit { background: #dc2626 !important; border-color: #fca5a5 !important; }
      .ms-cell.mine-show { background: #7f1d1d !important; }
      .ms-cell.wrong-flag { background: #9a3412 !important; }
      .ms-cell.flash { background: #1d4ed8 !important; }
      .ms-n1 { color: #60a5fa; }
      .ms-n2 { color: #34d399; }
      .ms-n3 { color: #f87171; }
      .ms-n4 { color: #a78bfa; }
      .ms-n5 { color: #fbbf24; }
      .ms-n6 { color: #2dd4bf; }
      .ms-n7 { color: #f472b6; }
      .ms-n8 { color: #cbd5e1; }

      /* ONLINE EMLAK KRALI */
      .emlak-wrap {
        display: flex; gap: 14px; align-items: flex-start; justify-content: center;
        flex-wrap: wrap; width: 100%;
      }
      .emlak-board {
        display: grid;
        grid-template-columns: repeat(7, 74px);
        grid-template-rows: repeat(7, 68px);
        gap: 3px;
        background: #020617;
        padding: 6px;
        border-radius: 12px;
        border: 2px solid #334155;
        box-shadow: 0 10px 28px rgba(0,0,0,0.45);
      }
      .em-tile {
        background: #1e293b; border: 1px solid #334155; border-radius: 6px;
        display: flex; flex-direction: column; justify-content: space-between;
        overflow: hidden; cursor: pointer; position: relative; transition: 0.12s;
      }
      .em-tile:hover { border-color: #93c5fd; z-index: 2; }
      .em-tile.selected { border: 2px solid #fde047 !important; box-shadow: 0 0 8px rgba(253,224,71,0.45); }
      .em-tile.upgradable { box-shadow: inset 0 0 0 2px #34d399; }
      .em-bar {
        height: 11px; width: 100%; display: flex; align-items: center;
        justify-content: center; font-size: 8px; font-weight: 800; color: #fff;
      }
      .em-tile-body {
        padding: 2px 3px; text-align: center; flex: 1;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
      }
      .em-name { font-size: 9.5px; font-weight: 700; color: #f1f5f9; line-height: 1.1; }
      .em-price { font-size: 9px; color: #94a3b8; margin-top: 1px; }
      .em-tokens {
        display: flex; flex-wrap: wrap; gap: 2px; justify-content: center;
        padding: 2px; min-height: 14px; background: rgba(2,6,23,0.45);
      }
      .em-token {
        width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid #fff;
        box-shadow: 0 1px 3px rgba(0,0,0,0.7);
      }
      .em-owner-dot {
        position: absolute; top: 13px; right: 3px; width: 8px; height: 8px;
        border-radius: 50%; border: 1px solid #fff;
      }
      .em-center {
        grid-row: 2 / 7; grid-column: 2 / 7;
        background: radial-gradient(circle at top, #172554, #0f172a 75%);
        border: 1px solid #334155; border-radius: 10px; padding: 12px;
        display: flex; flex-direction: column; justify-content: space-between; gap: 8px;
      }
      .em-center-top {
        display: flex; justify-content: space-between; align-items: center; gap: 6px;
        border-bottom: 1px solid rgba(148,163,184,0.2); padding-bottom: 6px;
      }
      .em-dice-row {
        display: flex; align-items: center; justify-content: center; gap: 12px; margin: 2px 0;
      }
      .em-die {
        width: 44px; height: 44px; border-radius: 10px; background: #f8fafc; color: #0f172a;
        font-size: 22px; font-weight: 900; display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 10px rgba(0,0,0,0.4); border: 2px solid #cbd5e1;
      }
      .em-actions {
        display: flex; gap: 6px; flex-wrap: wrap; justify-content: center;
      }
      .em-actions button { padding: 8px 12px; font-size: 12px; }
      .em-log {
        background: rgba(2,6,23,0.75); border: 1px solid #1e293b; border-radius: 8px;
        padding: 7px 9px; height: 108px; overflow-y: auto; font-size: 11px;
        color: #cbd5e1; display: flex; flex-direction: column; gap: 3px;
      }
      .em-side {
        width: 245px; background: #1e293b; border: 1px solid #334155;
        border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px;
      }
      .em-player-row {
        display: flex; align-items: center; justify-content: space-between;
        background: #0f172a; border: 1px solid #334155; border-radius: 8px;
        padding: 7px 9px; font-size: 12px;
      }
      .em-player-row.active-turn { border-color: #fde047; background: rgba(253,224,71,0.1); }
      .em-player-row.bankrupt { opacity: 0.42; text-decoration: line-through; }
      .em-card-box {
        background: #0f172a; border: 1px solid #334155; border-radius: 9px;
        padding: 10px; font-size: 11.5px; color: #cbd5e1; line-height: 1.5;
      }
    `;
    document.head.appendChild(st);
  }

  // === ORTAK SES MOTORU ===
  let extraAudioCtx = null;
  function getAudio() {
    if (!extraAudioCtx) {
      extraAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (extraAudioCtx.state === 'suspended') {
      extraAudioCtx.resume().catch(() => {});
    }
    return extraAudioCtx;
  }

  function tone(freq, dur = 0.16, type = 'sine', vol = 0.12, delay = 0) {
    try {
      const ctx = getAudio();
      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(vol, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    } catch (e) {}
  }

  function playJoinChime() {
    // Yükselen yumuşak giriş sesi
    tone(523.25, 0.14, 'sine', 0.11, 0);
    tone(659.25, 0.14, 'sine', 0.11, 0.08);
    tone(783.99, 0.22, 'triangle', 0.11, 0.16);
  }

  function playLeaveChime() {
    // Alçalan yumuşak çıkış sesi
    tone(493.88, 0.14, 'sine', 0.10, 0);
    tone(329.63, 0.24, 'triangle', 0.10, 0.10);
  }

  function playTick() { tone(620, 0.05, 'sine', 0.07); }
  function playCoin() { tone(880, 0.1, 'triangle', 0.12, 0); tone(1174.66, 0.16, 'triangle', 0.12, 0.07); }
  function playDice() { tone(300, 0.05, 'triangle', 0.09, 0); tone(420, 0.05, 'triangle', 0.09, 0.06); tone(540, 0.07, 'triangle', 0.09, 0.12); }
  function playBoom() { tone(110, 0.35, 'sawtooth', 0.16, 0); tone(65, 0.42, 'square', 0.12, 0.05); }
  function playWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.25, 'triangle', 0.14, i * 0.09));
  }

  function esc(text) {
    return String(text || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function getMyName() {
    return (window.getMyUsername ? window.getMyUsername() : 'Oyuncu') || 'Oyuncu';
  }

  const EXTRA_CLIENT_ID = 'ex_' + Math.random().toString(36).slice(2, 9) + '_' + Date.now().toString(36);

  // =========================================================================
  // 1. ÖZELLİK: SESLİ SOHBET GİRİŞ / ÇIKIŞ BİLDİRİM SESLERİ
  // =========================================================================
  let knownVoicePeers = new Set();
  let lastRoomSwitchTs = 0;

  if (typeof window.switchRoom === 'function') {
    const origSwitchRoom = window.switchRoom;
    window.switchRoom = function (...args) {
      lastRoomSwitchTs = Date.now();
      knownVoicePeers = new Set();
      playJoinChime();
      return origSwitchRoom.apply(this, args);
    };
  }

  if (typeof window.renderUserList === 'function') {
    const origRenderUserList = window.renderUserList;
    window.renderUserList = function (...args) {
      const res = origRenderUserList.apply(this, args);
      const listEl = document.getElementById('userList');
      if (!listEl) return res;

      const currentIds = new Set();
      listEl.querySelectorAll('.user-item').forEach(item => {
        if (item.id && item.id !== 'user-me') currentIds.add(item.id);
      });

      const now = Date.now();
      let someoneJoined = false;
      let someoneLeft = false;

      currentIds.forEach(id => {
        if (!knownVoicePeers.has(id)) someoneJoined = true;
      });
      knownVoicePeers.forEach(id => {
        if (!currentIds.has(id)) someoneLeft = true;
      });

      // Oda değişiminden hemen sonraki ilk 2.5 sn mevcut kişileri sessizce senkronize et
      if (someoneJoined && now - lastRoomSwitchTs > 2500) {
        playJoinChime();
      } else if (someoneLeft && now - lastRoomSwitchTs > 1200) {
        playLeaveChime();
      }

      knownVoicePeers = currentIds;
      return res;
    };
  }

  // =========================================================================
  // 2. OYUN MERKEZİ ENTEGRASYONU (MEVCUT 5 OYUNUN ALTINA 2 YENİ OYUN)
  // =========================================================================
  let extraCleanup = null;
  let emlakRemoteHandler = null;

  function stopExtra() {
    if (extraCleanup) {
      try { extraCleanup(); } catch (e) {}
      extraCleanup = null;
    }
    emlakRemoteHandler = null;
  }

  function getContainer() {
    return document.getElementById('gamesContainer');
  }

  if (window.GameCenter) {
    const origOpenHub = window.GameCenter.openHub;
    const origLaunch = window.GameCenter.launch;
    const origStop = window.GameCenter.stopCurrent;

    window.GameCenter.stopCurrent = function () {
      stopExtra();
      origStop();
    };

    window.GameCenter.openHub = function () {
      stopExtra();
      origOpenHub();
      const grid = document.querySelector('#gamesContainer .games-grid');
      if (!grid) return;

      const msCard = document.createElement('div');
      msCard.className = 'game-card';
      msCard.onclick = () => window.GameCenter.launch('minesweeper');
      msCard.innerHTML = `
        <div>
          <div class="game-icon">💣</div>
          <h4>6. Klasik Mayın Tarlası</h4>
          <p>Basit, Orta, Zor ve Çok Zor modlar! Bayrak koy, açık sayıya tıklayıp etrafını otomatik kır, rekor kır.</p>
        </div>
        <span class="game-badge badge-mouse">🖱️ Sol: Aç • Sağ: Bayrak</span>
      `;
      grid.appendChild(msCard);

      const emCard = document.createElement('div');
      emCard.className = 'game-card';
      emCard.onclick = () => window.GameCenter.launch('emlak');
      emCard.innerHTML = `
        <div>
          <div class="game-icon">🏙️</div>
          <h4>7. Online Emlak Kralı</h4>
          <p>Odadaki herkesle sırayla zar at, emlak satın al, aynı rengi toplayıp ev/otel dik ve rakipleri iflas ettir!</p>
        </div>
        <span class="game-badge badge-p2p">🎲 Online Masa Oyunu</span>
      `;
      grid.appendChild(emCard);
    };

    window.GameCenter.launch = function (key) {
      if (key === 'minesweeper') {
        window.GameCenter.stopCurrent();
        startMinesweeper();
      } else if (key === 'emlak') {
        window.GameCenter.stopCurrent();
        startEmlakGame();
      } else {
        stopExtra();
        origLaunch(key);
      }
    };
  }

  const origRemoteEvent = window.onRemoteGameEvent;
  window.onRemoteGameEvent = function (payload, senderName) {
    if (payload && payload.game === 'emlak') {
      if (emlakRemoteHandler) emlakRemoteHandler(payload, senderName);
      return;
    }
    if (origRemoteEvent) origRemoteEvent(payload, senderName);
  };

  // =========================================================================
  // 6. OYUN: KLASİK MAYIN TARLASI (4 ZORLUK + BAYRAK + OTOMATİK KIRMA)
  // =========================================================================
  function startMinesweeper() {
    const root = getContainer();
    const DIFFS = {
      easy:   { label: 'Basit',    rows: 9,  cols: 9,  mines: 10, size: 32, font: 15 },
      medium: { label: 'Orta',     rows: 16, cols: 16, mines: 40, size: 25, font: 13 },
      hard:   { label: 'Zor',      rows: 16, cols: 22, mines: 70, size: 23, font: 12 },
      expert: { label: 'Çok Zor',  rows: 16, cols: 30, mines: 99, size: 22, font: 12 }
    };

    let currentDiff = 'easy';
    let grid = [];
    let firstClick = true;
    let gameOver = false;
    let won = false;
    let flags = 0;
    let revealedCount = 0;
    let seconds = 0;
    let timerId = null;

    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#f87171;">💣 Klasik Mayın Tarlası</div>
        <div class="ms-toolbar" id="msDiffBar"></div>
      </div>
      <div class="game-stage">
        <div class="game-hud">
          <span class="hud-pill" id="msMinesLeft">💣 Mayın: 10</span>
          <button style="background:#2563eb; padding:5px 12px; font-size:12px;" id="msFaceBtn">🙂 Yeniden Başlat</button>
          <span class="hud-pill" id="msTimer">⏱️ 0s</span>
          <span class="hud-pill" id="msBest">🏆 En İyi: -</span>
        </div>
        <div class="ms-board-wrap">
          <div class="ms-grid" id="msGrid"></div>
        </div>
        <div class="game-controls-hint">
          <b>Sol Tık:</b> Kareyi aç • <b>Sağ Tık:</b> Bayrak (🚩) koy/kaldır • <b>Açık Sayıya Tık:</b> Etrafındaki bayrak sayısı tutuyorsa kalan kareleri otomatik açar!
        </div>
      </div>
    `;

    function getBest(diffKey) {
      const val = localStorage.getItem('bizimses_ms_best_' + diffKey);
      return val ? Number(val) : null;
    }

    function stopTimer() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }

    function neighbors(r, c) {
      const cfg = DIFFS[currentDiff];
      const res = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < cfg.rows && nc >= 0 && nc < cfg.cols) res.push([nr, nc]);
        }
      }
      return res;
    }

    function placeMines(safeR, safeC) {
      const cfg = DIFFS[currentDiff];
      const forbidden = new Set([`${safeR},${safeC}`]);
      for (const [nr, nc] of neighbors(safeR, safeC)) forbidden.add(`${nr},${nc}`);

      const pool = [];
      for (let r = 0; r < cfg.rows; r++) {
        for (let c = 0; c < cfg.cols; c++) {
          if (!forbidden.has(`${r},${c}`)) pool.push([r, c]);
        }
      }
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      for (let i = 0; i < cfg.mines && i < pool.length; i++) {
        const [mr, mc] = pool[i];
        grid[mr][mc].mine = true;
      }
      for (let r = 0; r < cfg.rows; r++) {
        for (let c = 0; c < cfg.cols; c++) {
          if (grid[r][c].mine) continue;
          let cnt = 0;
          for (const [nr, nc] of neighbors(r, c)) {
            if (grid[nr][nc].mine) cnt++;
          }
          grid[r][c].count = cnt;
        }
      }
    }

    function updateHud() {
      const cfg = DIFFS[currentDiff];
      document.getElementById('msMinesLeft').textContent = `💣 Mayın: ${cfg.mines - flags}`;
      document.getElementById('msTimer').textContent = `⏱️ ${seconds}s`;
      const best = getBest(currentDiff);
      document.getElementById('msBest').textContent = `🏆 En İyi: ${best !== null ? best + 's' : '-'}`;
      const faceBtn = document.getElementById('msFaceBtn');
      if (won) faceBtn.textContent = '😎 Kazandın! (Tekrar)';
      else if (gameOver) faceBtn.textContent = '💥 Patladın! (Tekrar)';
      else faceBtn.textContent = '🙂 Yeniden Başlat';
    }

    function renderDiffButtons() {
      const bar = document.getElementById('msDiffBar');
      bar.innerHTML = '';
      Object.keys(DIFFS).forEach(key => {
        const btn = document.createElement('button');
        btn.className = 'ms-diff-btn' + (key === currentDiff ? ' active' : '');
        btn.textContent = `${DIFFS[key].label} (${DIFFS[key].cols}×${DIFFS[key].rows})`;
        btn.onclick = () => { currentDiff = key; reset(); };
        bar.appendChild(btn);
      });
    }

    function revealCell(startR, startC) {
      const cfg = DIFFS[currentDiff];
      const cell = grid[startR][startC];
      if (cell.revealed || cell.flagged) return;

      if (firstClick) {
        firstClick = false;
        placeMines(startR, startC);
        stopTimer();
        timerId = setInterval(() => {
          seconds++;
          const el = document.getElementById('msTimer');
          if (el) el.textContent = `⏱️ ${seconds}s`;
        }, 1000);
      }

      if (cell.mine) {
        cell.revealed = true;
        cell.hit = true;
        gameOver = true;
        stopTimer();
        playBoom();
        renderBoard();
        updateHud();
        return;
      }

      // BFS ile boş kareleri zincirleme aç
      const queue = [[startR, startC]];
      while (queue.length) {
        const [r, c] = queue.shift();
        const cur = grid[r][c];
        if (cur.revealed || cur.flagged || cur.mine) continue;
        cur.revealed = true;
        revealedCount++;
        if (cur.count === 0) {
          for (const [nr, nc] of neighbors(r, c)) {
            if (!grid[nr][nc].revealed && !grid[nr][nc].flagged) queue.push([nr, nc]);
          }
        }
      }

      playTick();
      checkWin(cfg);
      renderBoard();
      updateHud();
    }

    // Açık sayıya tıklayınca bayrak sayısı eşleşiyorsa etrafını otomatik aç (Chording)
    function chordReveal(r, c) {
      const cell = grid[r][c];
      if (!cell.revealed || cell.count === 0) return;

      const nbs = neighbors(r, c);
      let flagCnt = 0;
      const hiddenUnflagged = [];
      for (const [nr, nc] of nbs) {
        if (grid[nr][nc].flagged) flagCnt++;
        else if (!grid[nr][nc].revealed) hiddenUnflagged.push([nr, nc]);
      }

      if (flagCnt === cell.count && hiddenUnflagged.length > 0) {
        for (const [nr, nc] of hiddenUnflagged) {
          if (!gameOver && !won) revealCell(nr, nc);
        }
      } else if (hiddenUnflagged.length > 0) {
        // Yeterli bayrak yoksa kalan komşuları kısa süre parlat
        hiddenUnflagged.forEach(([nr, nc]) => {
          const el = document.getElementById(`ms-${nr}-${nc}`);
          if (el) {
            el.classList.add('flash');
            setTimeout(() => el.classList.remove('flash'), 160);
          }
        });
      }
    }

    function checkWin(cfg) {
      if (revealedCount === cfg.rows * cfg.cols - cfg.mines) {
        won = true;
        gameOver = true;
        stopTimer();
        // Kalan mayınlara otomatik bayrak dik
        for (let r = 0; r < cfg.rows; r++) {
          for (let c = 0; c < cfg.cols; c++) {
            if (grid[r][c].mine && !grid[r][c].flagged) {
              grid[r][c].flagged = true;
              flags++;
            }
          }
        }
        const prevBest = getBest(currentDiff);
        if (prevBest === null || seconds < prevBest) {
          localStorage.setItem('bizimses_ms_best_' + currentDiff, String(seconds));
        }
        playWin();
      }
    }

    function renderBoard() {
      const cfg = DIFFS[currentDiff];
      const boardEl = document.getElementById('msGrid');
      if (!boardEl) return;

      boardEl.style.gridTemplateColumns = `repeat(${cfg.cols}, ${cfg.size}px)`;
      boardEl.innerHTML = '';

      for (let r = 0; r < cfg.rows; r++) {
        for (let c = 0; c < cfg.cols; c++) {
          const cell = grid[r][c];
          const div = document.createElement('div');
          div.id = `ms-${r}-${c}`;
          div.className = 'ms-cell';
          div.style.width = cfg.size + 'px';
          div.style.height = cfg.size + 'px';
          div.style.fontSize = cfg.font + 'px';

          if (cell.revealed) {
            div.classList.add('revealed');
            if (cell.mine) {
              div.classList.add('mine-hit');
              div.textContent = '💥';
            } else if (cell.count > 0) {
              div.classList.add('has-num', `ms-n${cell.count}`);
              div.textContent = String(cell.count);
            }
          } else if (gameOver && !won && cell.mine && !cell.flagged) {
            div.classList.add('revealed', 'mine-show');
            div.textContent = '💣';
          } else if (gameOver && !won && cell.flagged && !cell.mine) {
            div.classList.add('revealed', 'wrong-flag');
            div.textContent = '❌';
          } else if (cell.flagged) {
            div.textContent = '🚩';
          }

          div.onclick = () => {
            if (gameOver) return;
            if (cell.revealed) chordReveal(r, c);
            else revealCell(r, c);
          };

          div.oncontextmenu = (e) => {
            e.preventDefault();
            if (gameOver || cell.revealed) return;
            cell.flagged = !cell.flagged;
            flags += cell.flagged ? 1 : -1;
            tone(cell.flagged ? 740 : 420, 0.06, 'triangle', 0.08);
            renderBoard();
            updateHud();
          };

          boardEl.appendChild(div);
        }
      }
    }

    function reset() {
      stopTimer();
      const cfg = DIFFS[currentDiff];
      grid = Array.from({ length: cfg.rows }, () =>
        Array.from({ length: cfg.cols }, () => ({
          mine: false, revealed: false, flagged: false, count: 0, hit: false
        }))
      );
      firstClick = true;
      gameOver = false;
      won = false;
      flags = 0;
      revealedCount = 0;
      seconds = 0;
      renderDiffButtons();
      renderBoard();
      updateHud();
    }

    document.getElementById('msFaceBtn').onclick = reset;
    reset();

    extraCleanup = () => { stopTimer(); };
  }

  // =========================================================================
  // 7. OYUN: ONLINE EMLAK KRALI (ÇOK OYUNCULU KLASİK EMLAK MASA OYUNU)
  // =========================================================================
  function startEmlakGame() {
    const root = getContainer();

    const GROUPS = {
      brown:  { color: '#92400e', name: 'Kahverengi' },
      blue:   { color: '#0284c7', name: 'Açık Mavi' },
      pink:   { color: '#db2777', name: 'Pembe' },
      orange: { color: '#ea580c', name: 'Turuncu' },
      red:    { color: '#dc2626', name: 'Kırmızı' },
      navy:   { color: '#4338ca', name: 'Lacivert' },
      rail:   { color: '#475569', name: 'İstasyon' }
    };

    // 24 Kareli Dairesel Tahta (7x7 dış çerçeve — Köşeler: 0, 6, 12, 18)
    const BOARD_DEF = [
      { idx: 0,  type: 'start',   name: 'BAŞLANGIÇ',   icon: '🏁', desc: 'Geçince +200₺ maaş alırsın.' },
      { idx: 1,  type: 'prop',    name: 'Ulus',        group: 'brown',  price: 60,  rent: 12, houseCost: 50 },
      { idx: 2,  type: 'chance',  name: 'Şans',        icon: '🎲', desc: 'Sürpriz Şans kartı çek!' },
      { idx: 3,  type: 'prop',    name: 'Kızılay',     group: 'brown',  price: 80,  rent: 16, houseCost: 50 },
      { idx: 4,  type: 'tax',     name: 'Gelir Vergi', icon: '💸', amount: 100 },
      { idx: 5,  type: 'station', name: 'Ankara Garı', group: 'rail',   price: 150, rent: 35 },
      { idx: 6,  type: 'jail',    name: 'KODES',       icon: '🚓', desc: 'Ziyaretçi veya tutuklu alanı.' },
      { idx: 7,  type: 'prop',    name: 'Eryaman',     group: 'blue',   price: 100, rent: 20, houseCost: 60 },
      { idx: 8,  type: 'prop',    name: 'Tunalı',      group: 'blue',   price: 120, rent: 24, houseCost: 60 },
      { idx: 9,  type: 'chest',   name: 'Hazine',      icon: '📦', desc: 'Hazine sandığından kart çek!' },
      { idx: 10, type: 'prop',    name: 'Beşiktaş',    group: 'pink',   price: 140, rent: 28, houseCost: 80 },
      { idx: 11, type: 'prop',    name: 'Kadıköy',     group: 'pink',   price: 160, rent: 32, houseCost: 80 },
      { idx: 12, type: 'park',    name: 'SERBEST PARK',icon: '🅿️', desc: 'Vergi havuzunda biriken parayı kazan!' },
      { idx: 13, type: 'prop',    name: 'Alsancak',    group: 'orange', price: 180, rent: 36, houseCost: 100 },
      { idx: 14, type: 'chance',  name: 'Şans',        icon: '🎲', desc: 'Sürpriz Şans kartı çek!' },
      { idx: 15, type: 'prop',    name: 'Karşıyaka',   group: 'orange', price: 200, rent: 40, houseCost: 100 },
      { idx: 16, type: 'station', name: 'Haydarpaşa',  group: 'rail',   price: 150, rent: 35 },
      { idx: 17, type: 'prop',    name: 'Lara',        group: 'red',    price: 220, rent: 44, houseCost: 120 },
      { idx: 18, type: 'gotojail',name: 'KODESE GİT',  icon: '🚨', desc: 'Doğrudan Kodese gönderilirsin!' },
      { idx: 19, type: 'prop',    name: 'Konyaaltı',   group: 'red',    price: 240, rent: 48, houseCost: 120 },
      { idx: 20, type: 'chest',   name: 'Hazine',      icon: '📦', desc: 'Hazine sandığından kart çek!' },
      { idx: 21, type: 'tax',     name: 'Lüks Vergi',  icon: '💎', amount: 150 },
      { idx: 22, type: 'prop',    name: 'Nişantaşı',   group: 'navy',   price: 300, rent: 62, houseCost: 150 },
      { idx: 23, type: 'prop',    name: 'Bebek',       group: 'navy',   price: 360, rent: 75, houseCost: 150 }
    ];

    const CARDS = [
      { text: '🎄 Yılbaşı ikramiyesi kazandın! (+150₺)', money: 150 },
      { text: '📈 Borsadan kâr ettin! (+120₺)', money: 120 },
      { text: '🎁 Doğum günün! Her oyuncudan 30₺ topla.', collectEach: 30 },
      { text: '🚀 Başlangıç karesine ışınlandın! (+200₺)', goStart: true },
      { text: '🚓 Hız cezası yedin! (-80₺ vergi havuzuna)', tax: 80 },
      { text: '🛠️ Emlak bakım masrafı çıktı! (-100₺)', tax: 100 },
      { text: '🚨 Vergi kaçakçılığından Kodese düştün!', goJail: true },
      { text: '🍀 Şanslı gün! Bankadan +90₺ kazandın.', money: 90 },
      { text: '🍕 Tayfaya yemek ısmarladın! Herkese 25₺ öde.', payEach: 25 },
      { text: '🎲 Eski dostun borcunu ödedi! (+110₺)', money: 110 }
    ];

    const P_COLORS = ['#22c55e', '#38bdf8', '#f43f5e', '#fbbf24', '#a855f7', '#fb923c'];
    const BOT_NAMES = ['🤖 EmlakBot', '🤖 BaronBot', '🤖 KasaBot'];

    function tileGridPos(idx) {
      if (idx <= 6) return { row: 7, col: 7 - idx };
      if (idx <= 12) return { row: 7 - (idx - 6), col: 1 };
      if (idx <= 18) return { row: 1, col: 1 + (idx - 12) };
      return { row: 1 + (idx - 18), col: 7 };
    }

    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#fde047;">🏙️ Online Emlak Kralı</div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button style="background:#059669; padding:6px 11px; font-size:12px;" id="emStartOnlineBtn">🎲 Online Oyunu Başlat</button>
          <button style="background:#4f46e5; padding:6px 11px; font-size:12px;" id="emStartBotBtn">🤖 Botlarla Başlat</button>
        </div>
      </div>
      <div class="game-stage" style="padding:12px;">
        <div class="emlak-wrap">
          <div class="emlak-board" id="emBoard"></div>
          <div class="em-side">
            <div class="side-title">
              <span>👥 Oyuncular</span>
              <span id="emLobbyInfo" style="font-size:11px; color:#34d399;">1 kişi</span>
            </div>
            <div id="emPlayersList" style="display:flex; flex-direction:column; gap:5px;"></div>

            <div class="side-title" style="margin-top:4px;"><span>📜 Seçili Kare / Tapu</span></div>
            <div class="em-card-box" id="emInspector">
              Detay görmek veya ev dikmek için tahtadaki herhangi bir kareye tıkla.
            </div>
          </div>
        </div>
      </div>
    `;

    const lobby = new Map();
    lobby.set(EXTRA_CLIENT_ID, { id: EXTRA_CLIENT_ID, name: getMyName(), lastSeen: Date.now() });

    let isHost = false;
    let currentMatchId = null;
    let selectedTile = 1;
    let lastSfxSeq = 0;
    let botTimer = null;
    let running = true;

    let state = {
      status: 'lobby', // lobby | playing | finished
      matchId: null,
      hostId: null,
      players: [],
      tiles: BOARD_DEF.map(t => ({ idx: t.idx, owner: null, houses: 0 })),
      turnIdx: 0,
      phase: 'roll', // roll | buy | end
      dice: [1, 1],
      doublesCount: 0,
      canRollAgain: false,
      parkPot: 100,
      winnerName: null,
      log: ['🏙️ Odadaki arkadaşların bu sekmeye gelince sağda görünür. Hazır olunca oyunu başlat!'],
      sfxSeq: 0,
      sfxType: null
    };

    function sendEmlak(payload) {
      if (window.broadcastGameEvent) {
        window.broadcastGameEvent(Object.assign({ game: 'emlak' }, payload));
      }
    }

    function clearBotTimer() {
      if (botTimer) { clearTimeout(botTimer); botTimer = null; }
    }

    function pruneLobby() {
      const now = Date.now();
      lobby.set(EXTRA_CLIENT_ID, { id: EXTRA_CLIENT_ID, name: getMyName(), lastSeen: now });
      for (const [id, info] of lobby.entries()) {
        if (id !== EXTRA_CLIENT_ID && now - info.lastSeen > 9000) lobby.delete(id);
      }
    }

    function pushLog(msg) {
      state.log.unshift(msg);
      if (state.log.length > 22) state.log.pop();
    }

    function triggerSfx(type) {
      state.sfxSeq++;
      state.sfxType = type;
      playEmlakSfx(type);
    }

    function playEmlakSfx(type) {
      if (type === 'dice') playDice();
      else if (type === 'coin') playCoin();
      else if (type === 'bad') tone(175, 0.22, 'sawtooth', 0.11);
      else if (type === 'win') playWin();
    }

    function ownsFullGroup(playerId, group) {
      if (!group || group === 'rail') return false;
      const groupIndices = BOARD_DEF.filter(t => t.group === group).map(t => t.idx);
      return groupIndices.every(i => state.tiles[i].owner === playerId);
    }

    function calcRent(tileIdx) {
      const def = BOARD_DEF[tileIdx];
      const st = state.tiles[tileIdx];
      if (!st.owner) return 0;
      if (def.type === 'station') {
        const railCount = BOARD_DEF.filter(t => t.type === 'station' && state.tiles[t.idx].owner === st.owner).length;
        return railCount >= 2 ? 90 : 35;
      }
      if (def.type === 'prop') {
        const mult = [1, 3, 5, 8, 12];
        if (st.houses === 0) {
          return ownsFullGroup(st.owner, def.group) ? def.rent * 2 : def.rent;
        }
        return def.rent * (mult[st.houses] || 12);
      }
      return 0;
    }

    function broadcastState() {
      sendEmlak({ action: 'state', state });
      renderAll();
      scheduleBotIfNeeded();
    }

    function startMatchAsHost(fillBots) {
      pruneLobby();
      clearBotTimer();
      isHost = true;
      currentMatchId = 'em_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);

      const list = Array.from(lobby.values()).slice(0, 6);
      if (fillBots || list.length < 2) {
        const targetCount = fillBots ? 4 : 2;
        let bIdx = 0;
        while (list.length < targetCount && bIdx < BOT_NAMES.length) {
          list.push({ id: 'ebot_' + bIdx, name: BOT_NAMES[bIdx], isBot: true });
          bIdx++;
        }
      }

      state = {
        status: 'playing',
        matchId: currentMatchId,
        hostId: EXTRA_CLIENT_ID,
        players: list.map((p, i) => ({
          id: p.id,
          name: p.name,
          isBot: !!p.isBot,
          color: P_COLORS[i % P_COLORS.length],
          pos: 0,
          money: 1500,
          jailTurns: 0,
          bankrupt: false
        })),
        tiles: BOARD_DEF.map(t => ({ idx: t.idx, owner: null, houses: 0 })),
        turnIdx: 0,
        phase: 'roll',
        dice: [1, 1],
        doublesCount: 0,
        canRollAgain: false,
        parkPot: 100,
        winnerName: null,
        log: [`🎉 ${getMyName()} Emlak Kralı oyununu başlattı! Sıra: ${list[0].name}`],
        sfxSeq: 1,
        sfxType: 'coin'
      };
      lastSfxSeq = state.sfxSeq;
      playEmlakSfx('coin');
      broadcastState();
    }

    function currentPlayer() {
      return state.players[state.turnIdx];
    }

    function advanceTurn() {
      const alive = state.players.filter(p => !p.bankrupt);
      if (alive.length <= 1) {
        state.status = 'finished';
        state.winnerName = alive[0] ? alive[0].name : null;
        pushLog(`👑 ${state.winnerName || 'Kimse'} EMLAK KRALI OLDU!`);
        triggerSfx('win');
        return;
      }
      let next = (state.turnIdx + 1) % state.players.length;
      while (state.players[next].bankrupt) {
        next = (next + 1) % state.players.length;
      }
      state.turnIdx = next;
      state.phase = 'roll';
      state.doublesCount = 0;
      state.canRollAgain = false;
      pushLog(`👉 Sıra ${state.players[next].name} oyuncusunda.`);
    }

    function handleBankruptcy(p) {
      if (p.money >= 0 || p.bankrupt) return false;
      p.bankrupt = true;
      p.money = 0;
      state.tiles.forEach(t => {
        if (t.owner === p.id) { t.owner = null; t.houses = 0; }
      });
      pushLog(`💀 ${p.name} iflas etti! Tüm emlakları bankaya döndü.`);
      triggerSfx('bad');

      const alive = state.players.filter(x => !x.bankrupt);
      if (alive.length <= 1) {
        state.status = 'finished';
        state.winnerName = alive[0] ? alive[0].name : null;
        pushLog(`👑 ${state.winnerName} SON KALAN OLARAK OYUNU KAZANDI!`);
        triggerSfx('win');
      } else if (currentPlayer().id === p.id) {
        advanceTurn();
      }
      return true;
    }

    function resolveLanding(p) {
      const def = BOARD_DEF[p.pos];
      const st = state.tiles[p.pos];
      selectedTile = p.pos;

      if (def.type === 'start') {
        state.phase = 'end';
      } else if (def.type === 'jail') {
        pushLog(`👀 ${p.name} Kodesi ziyaret ediyor.`);
        state.phase = 'end';
      } else if (def.type === 'park') {
        const gain = state.parkPot;
        p.money += gain;
        state.parkPot = 50;
        pushLog(`🅿️ ${p.name} Serbest Park havuzundan +${gain}₺ kaptı!`);
        triggerSfx('coin');
        state.phase = 'end';
      } else if (def.type === 'gotojail') {
        p.pos = 6;
        p.jailTurns = 3;
        state.canRollAgain = false;
        pushLog(`🚨 ${p.name} Kodese gönderildi!`);
        triggerSfx('bad');
        state.phase = 'end';
      } else if (def.type === 'tax') {
        p.money -= def.amount;
        state.parkPot += def.amount;
        pushLog(`💸 ${p.name} ${def.amount}₺ ${def.name} ödedi.`);
        triggerSfx('bad');
        if (!handleBankruptcy(p)) state.phase = 'end';
      } else if (def.type === 'chance' || def.type === 'chest') {
        const card = CARDS[Math.floor(Math.random() * CARDS.length)];
        pushLog(`🃏 ${p.name}: ${card.text}`);
        if (card.money) {
          p.money += card.money;
          triggerSfx('coin');
          state.phase = 'end';
        } else if (card.tax) {
          p.money -= card.tax;
          state.parkPot += card.tax;
          triggerSfx('bad');
          if (!handleBankruptcy(p)) state.phase = 'end';
        } else if (card.goStart) {
          p.pos = 0;
          p.money += 200;
          triggerSfx('coin');
          state.phase = 'end';
        } else if (card.goJail) {
          p.pos = 6;
          p.jailTurns = 3;
          state.canRollAgain = false;
          triggerSfx('bad');
          state.phase = 'end';
        } else if (card.collectEach) {
          state.players.forEach(o => {
            if (!o.bankrupt && o.id !== p.id) {
              const pay = Math.min(o.money, card.collectEach);
              o.money -= pay;
              p.money += pay;
            }
          });
          triggerSfx('coin');
          state.phase = 'end';
        } else if (card.payEach) {
          state.players.forEach(o => {
            if (!o.bankrupt && o.id !== p.id) {
              p.money -= card.payEach;
              o.money += card.payEach;
            }
          });
          triggerSfx('bad');
          if (!handleBankruptcy(p)) state.phase = 'end';
        } else {
          state.phase = 'end';
        }
      } else if (def.type === 'prop' || def.type === 'station') {
        if (!st.owner) {
          state.phase = 'buy';
          pushLog(`🏷️ ${p.name}, ${def.name} karesine geldi (${def.price}₺).`);
        } else if (st.owner === p.id) {
          pushLog(`🏠 ${p.name} kendi mülküne (${def.name}) uğradı.`);
          state.phase = 'end';
        } else {
          const owner = state.players.find(x => x.id === st.owner);
          const rent = calcRent(p.pos);
          p.money -= rent;
          if (owner && !owner.bankrupt) owner.money += rent;
          pushLog(`💰 ${p.name}, ${owner ? owner.name : 'sahibine'} ${def.name} kirası olarak ${rent}₺ ödedi!`);
          triggerSfx('bad');
          if (!handleBankruptcy(p)) state.phase = 'end';
        }
      }
    }

    function executeHostCmd(playerId, cmd, tileIdx) {
      if (!isHost || state.status !== 'playing') return;
      const p = currentPlayer();
      if (!p || p.id !== playerId || p.bankrupt) return;

      if (cmd === 'pay_bail' && state.phase === 'roll' && p.jailTurns > 0) {
        if (p.money >= 50) {
          p.money -= 50;
          state.parkPot += 50;
          p.jailTurns = 0;
          pushLog(`🔓 ${p.name} 50₺ kefalet ödeyerek Kodesten çıktı!`);
          triggerSfx('coin');
          broadcastState();
        }
        return;
      }

      if (cmd === 'roll' && (state.phase === 'roll' || (state.phase === 'end' && state.canRollAgain))) {
        const d1 = 1 + Math.floor(Math.random() * 6);
        const d2 = 1 + Math.floor(Math.random() * 6);
        const sum = d1 + d2;
        const isDouble = d1 === d2;
        state.dice = [d1, d2];
        state.canRollAgain = false;
        triggerSfx('dice');

        if (p.jailTurns > 0) {
          if (isDouble) {
            p.jailTurns = 0;
            pushLog(`🎲 ${p.name} çift attı (${d1}+${d2}) ve Kodesten kurtuldu!`);
          } else {
            p.jailTurns--;
            if (p.jailTurns === 0) {
              p.money -= 50;
              state.parkPot += 50;
              pushLog(`🔓 ${p.name} 3 tur dolduğu için 50₺ ödeyip çıktı (${d1}+${d2}).`);
              if (handleBankruptcy(p)) { broadcastState(); return; }
            } else {
              pushLog(`🚓 ${p.name} çift atamadı (${d1}+${d2}), Kodes devam (${p.jailTurns} tur).`);
              state.phase = 'end';
              broadcastState();
              return;
            }
          }
        } else if (isDouble) {
          state.doublesCount++;
          if (state.doublesCount >= 3) {
            p.pos = 6;
            p.jailTurns = 3;
            pushLog(`🚨 ${p.name} üst üste 3 çift attı ve Kodese girdi!`);
            triggerSfx('bad');
            state.phase = 'end';
            broadcastState();
            return;
          }
          state.canRollAgain = true;
        }

        const oldPos = p.pos;
        p.pos = (p.pos + sum) % BOARD_DEF.length;
        if (p.pos < oldPos) {
          p.money += 200;
          pushLog(`🏁 ${p.name} Başlangıçtan geçti (+200₺)!`);
        }
        pushLog(`🎲 ${p.name} zar attı: ${d1} + ${d2} = ${sum}${isDouble ? ' (ÇİFT!)' : ''}`);
        resolveLanding(p);
        broadcastState();
        return;
      }

      if (cmd === 'buy' && state.phase === 'buy') {
        const def = BOARD_DEF[p.pos];
        const st = state.tiles[p.pos];
        if (!st.owner && p.money >= def.price) {
          p.money -= def.price;
          st.owner = p.id;
          pushLog(`🏠 ${p.name}, ${def.name} mülkünü ${def.price}₺'ye satın aldı!`);
          triggerSfx('coin');
          state.phase = 'end';
          broadcastState();
        }
        return;
      }

      if (cmd === 'pass' && state.phase === 'buy') {
        pushLog(`⏭️ ${p.name}, ${BOARD_DEF[p.pos].name} alımını pas geçti.`);
        state.phase = 'end';
        broadcastState();
        return;
      }

      if (cmd === 'build' && typeof tileIdx === 'number') {
        const def = BOARD_DEF[tileIdx];
        const st = state.tiles[tileIdx];
        if (def && def.type === 'prop' && st.owner === p.id && ownsFullGroup(p.id, def.group) && st.houses < 4 && p.money >= def.houseCost) {
          p.money -= def.houseCost;
          st.houses++;
          const label = st.houses === 4 ? '🏨 OTEL' : `🏠 ${st.houses}. Ev`;
          pushLog(`🏗️ ${p.name}, ${def.name} üzerine ${label} dikti (-${def.houseCost}₺)!`);
          triggerSfx('coin');
          broadcastState();
        }
        return;
      }

      if (cmd === 'sell' && typeof tileIdx === 'number') {
        const def = BOARD_DEF[tileIdx];
        const st = state.tiles[tileIdx];
        if (def && st.owner === p.id) {
          const refund = Math.floor(def.price * 0.5) + (st.houses * Math.floor((def.houseCost || 0) * 0.5));
          p.money += refund;
          st.owner = null;
          st.houses = 0;
          pushLog(`💵 ${p.name}, ${def.name} tapusunu bankaya sattı (+${refund}₺).`);
          triggerSfx('coin');
          broadcastState();
        }
        return;
      }

      if (cmd === 'end' && state.phase === 'end') {
        advanceTurn();
        broadcastState();
      }
    }

    function dispatchCmd(cmd, tileIdx) {
      if (state.status !== 'playing') return;
      if (isHost) {
        executeHostCmd(EXTRA_CLIENT_ID, cmd, tileIdx);
      } else if (state.matchId) {
        sendEmlak({ action: 'cmd', matchId: state.matchId, id: EXTRA_CLIENT_ID, cmd, tileIdx });
      }
    }

    function scheduleBotIfNeeded() {
      clearBotTimer();
      if (!isHost || !running || state.status !== 'playing') return;
      const p = currentPlayer();
      if (!p || !p.isBot || p.bankrupt) return;

      botTimer = setTimeout(() => {
        if (!isHost || !running || state.status !== 'playing') return;
        const cur = currentPlayer();
        if (!cur || cur.id !== p.id) return;

        if (state.phase === 'roll') {
          if (cur.jailTurns > 0 && cur.money >= 250) {
            executeHostCmd(cur.id, 'pay_bail');
          } else {
            executeHostCmd(cur.id, 'roll');
          }
        } else if (state.phase === 'buy') {
          const def = BOARD_DEF[cur.pos];
          if (cur.money - def.price >= 160) executeHostCmd(cur.id, 'buy');
          else executeHostCmd(cur.id, 'pass');
        } else if (state.phase === 'end') {
          // Bot aynı renkten set yaptıysa ve parası bolsa ev diksin
          const upgradable = state.tiles.find(t => {
            const d = BOARD_DEF[t.idx];
            return d.type === 'prop' && t.owner === cur.id && ownsFullGroup(cur.id, d.group) && t.houses < 4 && cur.money >= d.houseCost + 240;
          });
          if (upgradable) {
            executeHostCmd(cur.id, 'build', upgradable.idx);
          } else if (state.canRollAgain) {
            executeHostCmd(cur.id, 'roll');
          } else {
            executeHostCmd(cur.id, 'end');
          }
        }
      }, 720);
    }

    emlakRemoteHandler = (payload, senderName) => {
      if (payload.action === 'who') {
        if (payload.id) lobby.set(payload.id, { id: payload.id, name: payload.name || senderName, lastSeen: Date.now() });
        sendEmlak({ action: 'presence', id: EXTRA_CLIENT_ID, name: getMyName() });
        if (isHost && state.status !== 'lobby') sendEmlak({ action: 'state', state });
        renderAll();
      } else if (payload.action === 'presence') {
        if (payload.id) lobby.set(payload.id, { id: payload.id, name: payload.name || senderName, lastSeen: Date.now() });
        renderAll();
      } else if (payload.action === 'leave') {
        if (payload.id) lobby.delete(payload.id);
        renderAll();
      } else if (payload.action === 'abort') {
        if (payload.matchId === currentMatchId && !isHost) {
          state.status = 'lobby';
          pushLog('⚠️ Masa kurucusu ayrıldı. Yeni oyun başlatabilirsiniz.');
          renderAll();
        }
      } else if (payload.action === 'cmd') {
        if (isHost && payload.matchId === currentMatchId && payload.id) {
          executeHostCmd(payload.id, payload.cmd, payload.tileIdx);
        }
      } else if (payload.action === 'state' && payload.state) {
        if (payload.state.hostId !== EXTRA_CLIENT_ID) {
          clearBotTimer();
          isHost = false;
          currentMatchId = payload.state.matchId;
          state = payload.state;
          if (state.sfxSeq && state.sfxSeq !== lastSfxSeq) {
            lastSfxSeq = state.sfxSeq;
            playEmlakSfx(state.sfxType);
          }
          renderAll();
        }
      }
    };

    function renderInspector() {
      const box = document.getElementById('emInspector');
      if (!box) return;
      const def = BOARD_DEF[selectedTile];
      const st = state.tiles[selectedTile];
      const owner = st.owner ? state.players.find(p => p.id === st.owner) : null;
      const curP = state.status === 'playing' ? currentPlayer() : null;
      const isMyTurn = curP && curP.id === EXTRA_CLIENT_ID;

      if (def.type !== 'prop' && def.type !== 'station') {
        box.innerHTML = `
          <div style="font-weight:700; color:#fde047; margin-bottom:4px;">${def.icon || ''} ${def.name}</div>
          <div>${def.desc || (def.amount ? `Bu kareye gelen ${def.amount}₺ vergi öder.` : '')}</div>
        `;
        return;
      }

      const grp = GROUPS[def.group];
      const curRent = st.owner ? calcRent(selectedTile) : def.rent;
      const fullSet = st.owner ? ownsFullGroup(st.owner, def.group) : false;
      const canBuild = isMyTurn && def.type === 'prop' && st.owner === EXTRA_CLIENT_ID && fullSet && st.houses < 4 && curP.money >= def.houseCost;
      const canSell = isMyTurn && st.owner === EXTRA_CLIENT_ID;

      const housesText = def.type === 'prop'
        ? (st.houses === 4 ? '🏨 Otel (Maks)' : (st.houses > 0 ? '🏠'.repeat(st.houses) : 'Ev yok'))
        : 'İstasyon (2 gar = 90₺ kira)';

      box.innerHTML = `
        <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
          <span style="width:12px; height:12px; border-radius:3px; background:${grp.color}; display:inline-block;"></span>
          <b style="color:#f8fafc; font-size:13px;">${def.name}</b>
          <span style="font-size:10px; color:#94a3b8;">(${grp.name})</span>
        </div>
        <div>💰 Fiyat: <b>${def.price}₺</b> • 🧾 Güncel Kira: <b style="color:#34d399;">${curRent}₺</b></div>
        <div>👤 Sahibi: <b style="color:${owner ? owner.color : '#94a3b8'};">${owner ? esc(owner.name) : 'Banka (Satılık)'}</b></div>
        <div>🏗️ Yapı: <b>${housesText}</b></div>
        ${def.type === 'prop' ? `<div style="font-size:10.5px; color:#94a3b8;">Ev ücreti: ${def.houseCost}₺ (Aynı renkten 2 tapuyu alınca açılır!)</div>` : ''}
        <div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;">
          ${canBuild ? `<button style="background:#059669; padding:5px 9px; font-size:11px; flex:1;" id="btnEmBuild">🏗️ ${st.houses === 3 ? 'Otel Dik' : 'Ev Kur'} (${def.houseCost}₺)</button>` : ''}
          ${canSell ? `<button style="background:#b91c1c; padding:5px 9px; font-size:11px;" id="btnEmSell">💵 Sat</button>` : ''}
        </div>
      `;

      const bBtn = document.getElementById('btnEmBuild');
      if (bBtn) bBtn.onclick = () => dispatchCmd('build', selectedTile);
      const sBtn = document.getElementById('btnEmSell');
      if (sBtn) sBtn.onclick = () => dispatchCmd('sell', selectedTile);
    }

    function renderAll() {
      pruneLobby();
      const boardEl = document.getElementById('emBoard');
      const playersEl = document.getElementById('emPlayersList');
      const lobbyInfo = document.getElementById('emLobbyInfo');
      if (!boardEl || !playersEl) return;

      lobbyInfo.textContent = state.status === 'lobby'
        ? `${lobby.size} kişi lobide`
        : `${state.players.filter(p => !p.bankrupt).length}/${state.players.length} aktif`;

      // Sağ Oyuncu Listesi
      if (state.status === 'lobby') {
        playersEl.innerHTML = Array.from(lobby.values()).map((p, i) => `
          <div class="em-player-row">
            <div style="display:flex; align-items:center; gap:6px; min-width:0;">
              <span class="snake-dot" style="background:${P_COLORS[i % P_COLORS.length]};"></span>
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(p.name)}${p.id === EXTRA_CLIENT_ID ? ' (Sen)' : ''}</span>
            </div>
            <span style="color:#34d399; font-size:11px;">Hazır</span>
          </div>
        `).join('');
      } else {
        playersEl.innerHTML = state.players.map((p, i) => `
          <div class="em-player-row ${state.status === 'playing' && i === state.turnIdx ? 'active-turn' : ''} ${p.bankrupt ? 'bankrupt' : ''}">
            <div style="display:flex; align-items:center; gap:6px; min-width:0;">
              <span class="snake-dot" style="background:${p.color};"></span>
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:115px;">
                ${esc(p.name)}${p.jailTurns > 0 ? ' 🚓' : ''}
              </span>
            </div>
            <b style="color:#fde047; white-space:nowrap;">${p.bankrupt ? 'İFLAS' : p.money + '₺'}</b>
          </div>
        `).join('');
      }

      // 24 Kareli Masa Tahtası
      boardEl.innerHTML = '';
      const curP = state.status === 'playing' ? currentPlayer() : null;
      const isMyTurn = curP && curP.id === EXTRA_CLIENT_ID;

      BOARD_DEF.forEach(def => {
        const st = state.tiles[def.idx];
        const pos = tileGridPos(def.idx);
        const owner = st.owner ? state.players.find(p => p.id === st.owner) : null;
        const canUp = isMyTurn && def.type === 'prop' && st.owner === EXTRA_CLIENT_ID && ownsFullGroup(EXTRA_CLIENT_ID, def.group) && st.houses < 4 && curP.money >= def.houseCost;

        const tile = document.createElement('div');
        tile.className = 'em-tile' + (selectedTile === def.idx ? ' selected' : '') + (canUp ? ' upgradable' : '');
        tile.style.gridRow = pos.row;
        tile.style.gridColumn = pos.col;
        tile.onclick = () => { selectedTile = def.idx; renderAll(); };

        const barColor = def.group ? GROUPS[def.group].color : '#334155';
        const houseBadge = st.houses === 4 ? '🏨' : (st.houses > 0 ? '🏠'.repeat(st.houses) : '');
        const subText = def.price ? `${def.price}₺` : (def.amount ? `-${def.amount}₺` : '');

        const tokensHere = state.players
          .filter(p => !p.bankrupt && p.pos === def.idx)
          .map(p => `<span class="em-token" style="background:${p.color};" title="${esc(p.name)}"></span>`)
          .join('');

        tile.innerHTML = `
          <div class="em-bar" style="background:${barColor};">${houseBadge}</div>
          ${owner ? `<span class="em-owner-dot" style="background:${owner.color};" title="Sahibi: ${esc(owner.name)}"></span>` : ''}
          <div class="em-tile-body">
            ${def.icon ? `<div style="font-size:14px; line-height:1;">${def.icon}</div>` : ''}
            <div class="em-name">${def.name}</div>
            ${subText ? `<div class="em-price">${subText}</div>` : ''}
          </div>
          <div class="em-tokens">${tokensHere}</div>
        `;
        boardEl.appendChild(tile);
      });

      // Tahtanın Orta Kontrol Alanı
      const center = document.createElement('div');
      center.className = 'em-center';

      let actionHtml = '';
      if (state.status === 'lobby') {
        actionHtml = `<div style="font-size:12px; color:#cbd5e1; text-align:center;">Oyunu başlatmak için yukarıdan <b>Online Oyunu Başlat</b> veya <b>Botlarla Başlat</b> butonuna bas!</div>`;
      } else if (state.status === 'finished') {
        actionHtml = `<div style="font-size:16px; font-weight:800; color:#fde047; text-align:center;">👑 KAZANAN: ${esc(state.winnerName || '-')}!</div>`;
      } else if (isMyTurn) {
        if (state.phase === 'roll') {
          if (curP.jailTurns > 0) {
            actionHtml = `
              <button style="background:#2563eb;" id="actRoll">🎲 Çift Zar Dene</button>
              ${curP.money >= 50 ? `<button style="background:#d97706;" id="actBail">🔓 50₺ Kefalet Öde</button>` : ''}
            `;
          } else {
            actionHtml = `<button style="background:#059669;" id="actRoll">🎲 Zar At</button>`;
          }
        } else if (state.phase === 'buy') {
          const d = BOARD_DEF[curP.pos];
          const afford = curP.money >= d.price;
          actionHtml = `
            <button style="background:${afford ? '#059669' : '#475569'};" id="actBuy" ${afford ? '' : 'disabled'}>🏠 ${d.name} Al (${d.price}₺)</button>
            <button style="background:#475569;" id="actPass">⏭️ Pas Geç</button>
          `;
        } else if (state.phase === 'end') {
          actionHtml = state.canRollAgain
            ? `<button style="background:#2563eb;" id="actRoll">🎲 Çift Attın! Tekrar Zar At</button>`
            : `<button style="background:#d97706;" id="actEnd">✅ Sırayı Bitir</button>`;
        }
      } else {
        actionHtml = `<div style="font-size:12px; color:#94a3b8; text-align:center;">⏳ <b>${esc(curP ? curP.name : '')}</b> hamlesini yapıyor...</div>`;
      }

      center.innerHTML = `
        <div class="em-center-top">
          <div style="font-size:12px; font-weight:700; color:${curP ? curP.color : '#60a5fa'};">
            ${state.status === 'playing' ? `🎯 Sıra: ${esc(curP.name)}` : '🏙️ EMLAK KRALI'}
          </div>
          <div style="font-size:11px; background:#1e293b; padding:3px 8px; border-radius:12px; color:#fde047;">
            🅿️ Havuz: ${state.parkPot}₺
          </div>
        </div>

        <div class="em-dice-row">
          <div class="em-die">${state.dice[0]}</div>
          <div style="font-size:16px; font-weight:800; color:#94a3b8;">+</div>
          <div class="em-die">${state.dice[1]}</div>
        </div>

        <div class="em-actions">${actionHtml}</div>

        <div class="em-log">
          ${state.log.map(line => `<div>${esc(line)}</div>`).join('')}
        </div>
      `;
      boardEl.appendChild(center);

      // Aksiyon butonlarını bağla
      const rBtn = document.getElementById('actRoll');
      if (rBtn) rBtn.onclick = () => dispatchCmd('roll');
      const bBtn = document.getElementById('actBail');
      if (bBtn) bBtn.onclick = () => dispatchCmd('pay_bail');
      const buyBtn = document.getElementById('actBuy');
      if (buyBtn) buyBtn.onclick = () => dispatchCmd('buy');
      const passBtn = document.getElementById('actPass');
      if (passBtn) passBtn.onclick = () => dispatchCmd('pass');
      const endBtn = document.getElementById('actEnd');
      if (endBtn) endBtn.onclick = () => dispatchCmd('end');

      renderInspector();
    }

    // Lobi varlığı başlat
    sendEmlak({ action: 'who', id: EXTRA_CLIENT_ID, name: getMyName() });
    const presenceTimer = setInterval(() => {
      sendEmlak({ action: 'presence', id: EXTRA_CLIENT_ID, name: getMyName() });
      if (state.status === 'lobby') renderAll();
    }, 3000);

    document.getElementById('emStartOnlineBtn').onclick = () => startMatchAsHost(false);
    document.getElementById('emStartBotBtn').onclick = () => startMatchAsHost(true);
    renderAll();

    extraCleanup = () => {
      running = false;
      clearBotTimer();
      clearInterval(presenceTimer);
      if (isHost && state.status === 'playing') {
        sendEmlak({ action: 'abort', matchId: currentMatchId });
      }
      sendEmlak({ action: 'leave', id: EXTRA_CLIENT_ID });
    };
  }
})();
