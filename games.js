(function () {
  // === EKSTRA STİLLER (Skorboard ve Online Yılan Lobisi) ===
  if (!document.getElementById('bizimses-games-extra-css')) {
    const st = document.createElement('style');
    st.id = 'bizimses-games-extra-css';
    st.textContent = `
      .game-layout-row {
        display: flex; gap: 16px; align-items: flex-start; justify-content: center;
        flex-wrap: wrap; width: 100%;
      }
      .game-side-panel {
        width: 235px; background: #1e293b; border: 1px solid #334155;
        border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px;
      }
      .side-title {
        font-size: 13px; font-weight: 700; color: #fde047;
        border-bottom: 1px solid #334155; padding-bottom: 6px;
        display: flex; align-items: center; justify-content: space-between;
      }
      .lb-list { display: flex; flex-direction: column; gap: 6px; }
      .lb-item {
        background: #0f172a; border: 1px solid #334155; border-radius: 8px;
        padding: 8px 10px; display: flex; align-items: center; justify-content: space-between; font-size: 12px;
      }
      .lb-item.gold { border-color: #f59e0b; background: rgba(245, 158, 11, 0.12); }
      .lb-item.silver { border-color: #94a3b8; background: rgba(148, 163, 184, 0.1); }
      .lb-item.bronze { border-color: #b45309; background: rgba(180, 83, 9, 0.12); }
      .lb-name { font-weight: 700; color: #f8fafc; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 120px; }
      .lb-meta { font-size: 10px; color: #94a3b8; }
      .lb-score { font-weight: 800; color: #34d399; white-space: nowrap; }
      .lb-empty { font-size: 12px; color: #64748b; text-align: center; padding: 12px 4px; }
      .rule-box {
        background: #0f172a; border: 1px solid #334155; border-radius: 8px;
        padding: 9px; font-size: 11px; color: #cbd5e1; line-height: 1.55;
      }
      .snake-roster { display: flex; flex-direction: column; gap: 5px; max-height: 185px; overflow-y: auto; }
      .snake-row {
        display: flex; align-items: center; justify-content: space-between;
        background: #0f172a; padding: 6px 8px; border-radius: 7px; font-size: 12px;
        border: 1px solid #1e293b;
      }
      .snake-row.dead { opacity: 0.45; text-decoration: line-through; }
      .snake-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; margin-right: 6px; flex-shrink: 0; }
      .kill-feed {
        background: #020617; border: 1px solid #1e293b; border-radius: 8px;
        padding: 7px 8px; font-size: 11px; color: #cbd5e1; min-height: 68px; max-height: 92px;
        overflow-y: auto; display: flex; flex-direction: column; gap: 3px;
      }
      .hearts-pill { font-size: 15px; letter-spacing: 2px; }
    `;
    document.head.appendChild(st);
  }

  // === KİMLİK VE YARDIMCILAR ===
  const MY_CLIENT_ID = 'c_' + Math.random().toString(36).slice(2, 9) + '_' + Date.now().toString(36);

  function getMyName() {
    return (window.getMyUsername ? window.getMyUsername() : 'Oyuncu') || 'Oyuncu';
  }

  function esc(text) {
    return String(text || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function isTyping() {
    const el = document.activeElement;
    return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT');
  }

  // === ORTAK SES SENTEZLEYİCİ ===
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
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      setTimeout(() => playNote(f, 0.26, 'triangle', 0.15), i * 100)
    );
  }

  function playBuzz() {
    playNote(135, 0.16, 'sawtooth', 0.09);
  }

  // === KALICI + P2P SENKRONİZE TOP 3 SKORBOARD ===
  const LB_KEYS = {
    jumper: 'bizimses_lb_jumper_v3',
    rhythm: 'bizimses_lb_rhythm_v3'
  };

  function loadLB(game) {
    try {
      const raw = JSON.parse(localStorage.getItem(LB_KEYS[game]) || '[]');
      if (Array.isArray(raw)) return raw.slice(0, 3);
    } catch (e) {}
    return [];
  }

  const leaderboards = {
    jumper: loadLB('jumper'),
    rhythm: loadLB('rhythm')
  };

  function saveLB(game) {
    try {
      localStorage.setItem(LB_KEYS[game], JSON.stringify(leaderboards[game].slice(0, 3)));
    } catch (e) {}
  }

  function mergeLB(game, incoming) {
    if (!Array.isArray(incoming) || incoming.length === 0) return false;
    const map = new Map();
    for (const item of [...leaderboards[game], ...incoming]) {
      if (!item || typeof item.score !== 'number' || item.score <= 0) continue;
      const key = item.id || `${item.name}|${item.score}|${item.meta || ''}`;
      if (!map.has(key)) {
        map.set(key, {
          id: key,
          name: String(item.name || 'Oyuncu').slice(0, 16),
          score: Math.floor(item.score),
          meta: item.meta ? String(item.meta).slice(0, 24) : ''
        });
      }
    }
    const merged = Array.from(map.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const changed = JSON.stringify(merged) !== JSON.stringify(leaderboards[game]);
    leaderboards[game] = merged;
    if (changed) saveLB(game);
    return changed;
  }

  function submitLBScore(game, score, meta = '') {
    const cleanScore = Math.floor(score);
    if (cleanScore <= 0) return false;
    const entry = {
      id: `${MY_CLIENT_ID}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      name: getMyName(),
      score: cleanScore,
      meta
    };
    mergeLB(game, [entry]);
    if (window.broadcastGameEvent) {
      window.broadcastGameEvent({
        game: 'leaderboard',
        action: 'sync',
        jumper: leaderboards.jumper,
        rhythm: leaderboards.rhythm
      });
    }
    refreshLBUI(game);
    return leaderboards[game].some(e => e.id === entry.id);
  }

  function requestLBSync() {
    if (window.broadcastGameEvent) {
      window.broadcastGameEvent({ game: 'leaderboard', action: 'req-sync' });
    }
  }

  function renderLBHtml(game, unit) {
    const list = leaderboards[game] || [];
    if (!list.length) {
      return '<div class="lb-empty">Henüz rekor kırılmadı.<br>İlk rekoru sen kır!</div>';
    }
    const medals = ['🥇', '🥈', '🥉'];
    const classes = ['gold', 'silver', 'bronze'];
    return list.map((item, idx) => `
      <div class="lb-item ${classes[idx] || ''}">
        <div style="display:flex; align-items:center; gap:7px; min-width:0;">
          <span style="font-size:15px;">${medals[idx] || (idx + 1) + '.'}</span>
          <div style="min-width:0;">
            <div class="lb-name" title="${esc(item.name)}">${esc(item.name)}</div>
            ${item.meta ? `<div class="lb-meta">${esc(item.meta)}</div>` : ''}
          </div>
        </div>
        <div class="lb-score">${item.score}${unit}</div>
      </div>
    `).join('');
  }

  function refreshLBUI(game) {
    if (game === 'jumper') {
      const el = document.getElementById('jumperLBList');
      if (el) el.innerHTML = renderLBHtml('jumper', 'm');
    } else if (game === 'rhythm') {
      const el = document.getElementById('rhythmLBList');
      if (el) el.innerHTML = renderLBHtml('rhythm', ' pt');
    }
  }

  // === OYUN YÖNETİCİSİ ===
  let currentCleanup = null;
  let activeGameKey = null;
  let snakeRemoteHandler = null;

  function stopCurrent() {
    if (currentCleanup) {
      try { currentCleanup(); } catch (e) {}
      currentCleanup = null;
    }
    snakeRemoteHandler = null;
    activeGameKey = null;
  }

  function getContainer() {
    return document.getElementById('gamesContainer');
  }

  function openHub() {
    stopCurrent();
    requestLBSync();
    const root = getContainer();
    if (!root) return;

    root.innerHTML = `
      <div class="games-banner">
        <div>
          <h3>🎄 Yılbaşı Etkinliği Oyun Merkezi</h3>
          <p>Oyun oynarken sesli sohbet kesilmez. Tombala, Yılan Arenası ve Skorboardlar odadaki arkadaşlarınla canlı senkronize!</p>
        </div>
        <div style="font-size:34px;">🎅❄️🎁</div>
      </div>

      <div class="games-grid">
        <div class="game-card" onclick="window.GameCenter.launch('tombala')">
          <div>
            <div class="game-icon">🎱</div>
            <h4>1. Yılbaşı Tombalası</h4>
            <p>Klasik 90 taşlı tombala! Odadaki arkadaşlarınla ortak torbadan taş çek, 1. Çinko, 2. Çinko ve Tombala yap.</p>
          </div>
          <span class="game-badge badge-p2p">👥 Online Oda Oyunu</span>
        </div>

        <div class="game-card" onclick="window.GameCenter.launch('snake')">
          <div>
            <div class="game-icon">🐍</div>
            <h4>2. Online Yılan Arenası</h4>
            <p>Aynı odadaki arkadaşlarınla kapış! Hediyeleri yiyip büyü, rakiplerin yolunu kesip son kalan yılan ol.</p>
          </div>
          <span class="game-badge badge-p2p">⚔️ Online Battle Royale</span>
        </div>

        <div class="game-card" onclick="window.GameCenter.launch('jumper')">
          <div>
            <div class="game-icon">🏔️</div>
            <h4>3. Kuzey Kutbu Tırmanışı</h4>
            <p>Platformlar arası zıplayarak zirveye çık! En yüksek 3 rekor ve sahibi skorboarda kaydedilir.</p>
          </div>
          <span class="game-badge badge-kb">🏆 Top 3 Skorboard</span>
        </div>

        <div class="game-card" onclick="window.GameCenter.launch('rhythm')">
          <div>
            <div class="game-icon">🎵</div>
            <h4>4. Yılbaşı Ritim</h4>
            <p>Mükemmel +3, Normal +1 puan! 3 kalbin var — hata yapmadan şarkıyı devam ettir ve rekor kır.</p>
          </div>
          <span class="game-badge badge-kb">❤️ 3 Kalp • Skorboard</span>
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
    else if (gameKey === 'snake') startSnakeArena();
    else if (gameKey === 'jumper') startJumper();
    else if (gameKey === 'rhythm') startRhythm();
    else if (gameKey === 'snowball') startSnowball();
  }

  // === MERKEZİ P2P OLAY YÖNLENDİRİCİSİ ===
  window.onRemoteGameEvent = function (payload, senderName) {
    if (!payload || !payload.game) return;

    if (payload.game === 'leaderboard') {
      if (payload.action === 'req-sync') {
        if (leaderboards.jumper.length || leaderboards.rhythm.length) {
          if (window.broadcastGameEvent) {
            window.broadcastGameEvent({
              game: 'leaderboard',
              action: 'sync',
              jumper: leaderboards.jumper,
              rhythm: leaderboards.rhythm
            });
          }
        }
      } else if (payload.action === 'sync') {
        if (mergeLB('jumper', payload.jumper)) refreshLBUI('jumper');
        if (mergeLB('rhythm', payload.rhythm)) refreshLBUI('rhythm');
      }
      return;
    }

    if (payload.game === 'tombala') {
      handleRemoteTombala(payload, senderName);
      return;
    }

    if (payload.game === 'snake') {
      if (snakeRemoteHandler) snakeRemoteHandler(payload, senderName);
    }
  };

  // =========================================================================
  // 1. OYUN: YILBAŞI TOMBALASI (P2P ODA SENKRONİZASYONLU)
  // =========================================================================
  function generateTombalaCard() {
    const colCounts = [1, 1, 1, 1, 1, 1, 1, 1, 1];
    let extra = 6;
    while (extra > 0) {
      const idx = Math.floor(Math.random() * 9);
      if (colCounts[idx] < 3) {
        colCounts[idx]++;
        extra--;
      }
    }

    const grid = [Array(9).fill(null), Array(9).fill(null), Array(9).fill(null)];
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

  function handleRemoteTombala(payload, senderName) {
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
    addTombalaLog(`🎱 ${getMyName()} taş çekti: ${num}`);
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
    addTombalaLog(`🔄 ${getMyName()} yeni ortak Tombala oyunu başlattı!`);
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

    let doneRows = 0;
    for (let r = 0; r < 3; r++) {
      const nums = tombalaState.card[r].filter(x => x !== null);
      if (nums.every(x => tombalaState.marked.has(x))) doneRows++;
    }
    const me = getMyName();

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
          ${tombalaState.log.map(line => `<div>${esc(line)}</div>`).join('')}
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
  // 2. OYUN: ONLINE YILAN ARENASI (BATTLE ROYALE - BÜYÜ & SON KALAN OL)
  // =========================================================================
  function startSnakeArena() {
    const root = getContainer();
    const COLS = 30, ROWS = 22, CELL = 18;
    const COLORS = ['#22c55e', '#38bdf8', '#f43f5e', '#fbbf24', '#a855f7', '#fb923c', '#ec4899', '#14b8a6'];
    const SPAWNS = [
      { x: 4, y: 3, dir: { x: 1, y: 0 } },
      { x: 25, y: 18, dir: { x: -1, y: 0 } },
      { x: 25, y: 4, dir: { x: 0, y: 1 } },
      { x: 4, y: 17, dir: { x: 0, y: -1 } },
      { x: 15, y: 3, dir: { x: 0, y: 1 } },
      { x: 15, y: 18, dir: { x: 0, y: -1 } },
      { x: 3, y: 11, dir: { x: 1, y: 0 } },
      { x: 26, y: 11, dir: { x: -1, y: 0 } }
    ];
    const BOT_NAMES = ['🤖 NoelBot', '🤖 ElfBot', '🤖 KardanBot'];

    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#34d399;">🐍 Online Yılan Arenası (Battle Royale)</div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button style="background:#059669; padding:6px 12px; font-size:12px;" id="snakeStartOnlineBtn">⚔️ Online Maç Başlat</button>
          <button style="background:#4f46e5; padding:6px 12px; font-size:12px;" id="snakeStartBotBtn">🤖 Botlarla Arena</button>
        </div>
      </div>
      <div class="game-stage">
        <div class="game-layout-row">
          <div style="display:flex; flex-direction:column; align-items:center;">
            <div class="game-hud" id="snakeArenaHud">
              <span class="hud-pill" id="saStatus">⏳ Lobi Bekleniyor</span>
              <span class="hud-pill" id="saAlive">🐍 Hayatta: -</span>
              <span class="hud-pill" id="saMyStats">Uzunluk: 0 • Kill: 0</span>
            </div>
            <canvas id="snakeCanvas" class="game-canvas" width="${COLS * CELL}" height="${ROWS * CELL}"></canvas>
            <div class="game-controls-hint"><b>Ok Tuşları</b> veya <b>W A S D</b> ile yönlendir • Rakibin yolunu kes, ölenin şekerlerini topla, son kalan ol!</div>
          </div>

          <div class="game-side-panel">
            <div class="side-title">
              <span>👥 Arena Oyuncuları</span>
              <span id="saLobbyCount" style="font-size:11px; color:#34d399;">1 kişi</span>
            </div>
            <div class="snake-roster" id="saRoster"></div>

            <div class="side-title" style="margin-top:4px;"><span>⚔️ Savaş Kaydı</span></div>
            <div class="kill-feed" id="saKillFeed">
              <div>🎄 Odadaki arkadaşların bu ekrana girdiğinde otomatik listede görünür!</div>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = document.getElementById('snakeCanvas');
    const ctx = canvas.getContext('2d');

    // Lobi varlığı (aynı odada Yılan ekranında olanlar)
    const lobby = new Map();
    lobby.set(MY_CLIENT_ID, { id: MY_CLIENT_ID, name: getMyName(), lastSeen: Date.now() });

    let isHost = false;
    let hostTickTimer = null;
    let currentMatchId = null;
    let lastSoundSeq = 0;
    let rafId = null;
    let running = true;

    // Ekrana çizilen ortak durum (Host üretir, herkes çizer)
    let state = {
      status: 'lobby', // lobby | countdown | playing | finished
      matchId: null,
      hostId: null,
      countdown: 0,
      snakes: [],
      foods: [],
      feed: ['🎄 Maçı başlatmak için "Online Maç Başlat" veya "Botlarla Arena" butonuna bas!'],
      winnerName: null,
      drawMatch: false,
      soundSeq: 0,
      soundType: null
    };

    // Host'a özel yön kuyrukları
    let hostDirQueues = {};
    let hostInitialCount = 0;

    function sendSnake(payload) {
      if (window.broadcastGameEvent) {
        window.broadcastGameEvent(Object.assign({ game: 'snake' }, payload));
      }
    }

    function stopHostLoop() {
      if (hostTickTimer) {
        clearInterval(hostTickTimer);
        hostTickTimer = null;
      }
      isHost = false;
    }

    function pruneLobby() {
      const now = Date.now();
      lobby.set(MY_CLIENT_ID, { id: MY_CLIENT_ID, name: getMyName(), lastSeen: now });
      for (const [id, info] of lobby.entries()) {
        if (id !== MY_CLIENT_ID && now - info.lastSeen > 8500) {
          lobby.delete(id);
        }
      }
    }

    function spawnFoodCell(snakes, foods, type = 'gift') {
      for (let tries = 0; tries < 200; tries++) {
        const x = Math.floor(Math.random() * COLS);
        const y = Math.floor(Math.random() * ROWS);
        const occupied =
          foods.some(f => f.x === x && f.y === y) ||
          snakes.some(s => s.alive && s.body.some(seg => seg.x === x && seg.y === y));
        if (!occupied) return { x, y, type };
      }
      return null;
    }

    function pushFeed(msg) {
      state.feed.unshift(msg);
      if (state.feed.length > 14) state.feed.pop();
    }

    function emitSound(type) {
      state.soundSeq++;
      state.soundType = type;
      playArenaSound(type);
    }

    function playArenaSound(type) {
      if (type === 'eat') playNote(660, 0.09, 'sine', 0.11);
      else if (type === 'loot') playNote(880, 0.11, 'triangle', 0.12);
      else if (type === 'kill') playNote(210, 0.18, 'sawtooth', 0.12);
      else if (type === 'beep') playNote(520, 0.08, 'sine', 0.09);
      else if (type === 'go') playNote(880, 0.18, 'triangle', 0.13);
      else if (type === 'win') playFanfare();
    }

    function startMatchAsHost(withBots) {
      pruneLobby();
      stopHostLoop();

      const participants = Array.from(lobby.values()).slice(0, 8);
      if (withBots || participants.length < 2) {
        let bIdx = 0;
        while (participants.length < 4 && bIdx < BOT_NAMES.length) {
          participants.push({ id: `bot_${bIdx}`, name: BOT_NAMES[bIdx], isBot: true });
          bIdx++;
        }
      }

      isHost = true;
      currentMatchId = `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      hostDirQueues = {};
      hostInitialCount = participants.length;

      const snakes = participants.map((p, idx) => {
        const sp = SPAWNS[idx % SPAWNS.length];
        const body = [];
        for (let k = 0; k < 4; k++) {
          body.push({ x: sp.x - sp.dir.x * k, y: sp.y - sp.dir.y * k });
        }
        hostDirQueues[p.id] = [];
        return {
          id: p.id,
          name: p.name,
          isBot: !!p.isBot,
          color: COLORS[idx % COLORS.length],
          body,
          dir: { x: sp.dir.x, y: sp.dir.y },
          alive: true,
          kills: 0,
          score: 0
        };
      });

      const foods = [];
      const foodTarget = Math.max(4, snakes.length + 1);
      for (let i = 0; i < foodTarget; i++) {
        const f = spawnFoodCell(snakes, foods, i === 0 ? 'star' : 'gift');
        if (f) foods.push(f);
      }

      state = {
        status: 'countdown',
        matchId: currentMatchId,
        hostId: MY_CLIENT_ID,
        countdown: 18, // ~2.1 saniye geri sayım (18 * 115ms)
        snakes,
        foods,
        feed: [`⚔️ ${getMyName()} arenayı başlattı! (${snakes.length} yılan)`],
        winnerName: null,
        drawMatch: false,
        soundSeq: 1,
        soundType: 'beep'
      };
      lastSoundSeq = state.soundSeq;
      playArenaSound('beep');

      sendSnake({ action: 'state', state });
      updateSideUI();

      hostTickTimer = setInterval(hostTick, 115);
    }

    function chooseBotDirection(bot) {
      const head = bot.body[0];
      const candidates = [
        { x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }
      ].filter(d => !(d.x + bot.dir.x === 0 && d.y + bot.dir.y === 0));

      const isBlocked = (nx, ny) => {
        if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) return true;
        for (const s of state.snakes) {
          if (!s.alive) continue;
          for (let i = 0; i < s.body.length - 1; i++) {
            if (s.body[i].x === nx && s.body[i].y === ny) return true;
          }
        }
        return false;
      };

      const safe = candidates.filter(d => !isBlocked(head.x + d.x, head.y + d.y));
      if (!safe.length) return bot.dir;

      // En yakın yemi hedefle
      let nearest = state.foods[0] || { x: Math.floor(COLS / 2), y: Math.floor(ROWS / 2) };
      let bestDist = Infinity;
      for (const f of state.foods) {
        const dist = Math.abs(f.x - head.x) + Math.abs(f.y - head.y);
        if (dist < bestDist) { bestDist = dist; nearest = f; }
      }

      safe.sort((a, b) => {
        const da = Math.abs((head.x + a.x) - nearest.x) + Math.abs((head.y + a.y) - nearest.y);
        const db = Math.abs((head.x + b.x) - nearest.x) + Math.abs((head.y + b.y) - nearest.y);
        return da - db;
      });

      if (safe.length > 1 && Math.random() < 0.12) return safe[1];
      return safe[0];
    }

    function hostTick() {
      if (!isHost || !running) { stopHostLoop(); return; }

      if (state.status === 'countdown') {
        state.countdown--;
        if (state.countdown === 12 || state.countdown === 6) emitSound('beep');
        if (state.countdown <= 0) {
          state.status = 'playing';
          emitSound('go');
        }
        sendSnake({ action: 'state', state });
        updateSideUI();
        return;
      }

      if (state.status !== 'playing') {
        stopHostLoop();
        return;
      }

      const aliveSnakes = state.snakes.filter(s => s.alive);

      // 1. Her canlı yılan için sonraki yön ve baş pozisyonunu hesapla
      const nextHeads = new Map();
      const willEat = new Map();

      for (const s of aliveSnakes) {
        if (s.isBot) {
          s.dir = chooseBotDirection(s);
        } else {
          const q = hostDirQueues[s.id];
          if (q && q.length) s.dir = q.shift();
        }
        const nh = { x: s.body[0].x + s.dir.x, y: s.body[0].y + s.dir.y };
        nextHeads.set(s.id, nh);

        const fIdx = state.foods.findIndex(f => f.x === nh.x && f.y === nh.y);
        if (fIdx !== -1) {
          willEat.set(s.id, state.foods[fIdx]);
        }
      }

      // 2. Çarpışmaları tespit et
      const deadList = []; // { snake, killer, reason }

      for (const s of aliveSnakes) {
        const nh = nextHeads.get(s.id);

        // Duvar çarpışması
        if (nh.x < 0 || nh.x >= COLS || nh.y < 0 || nh.y >= ROWS) {
          deadList.push({ snake: s, killer: null, reason: 'wall' });
          continue;
        }

        // Kafa kafaya çarpışma
        let headCrash = false;
        for (const other of aliveSnakes) {
          if (other.id === s.id) continue;
          const oh = nextHeads.get(other.id);
          if (oh.x === nh.x && oh.y === nh.y) {
            if (s.body.length <= other.body.length) {
              deadList.push({
                snake: s,
                killer: s.body.length < other.body.length ? other : null,
                reason: 'head'
              });
              headCrash = true;
              break;
            }
          }
        }
        if (headCrash) continue;

        // Gövde çarpışması (kendi gövdesi veya başka yılanın gövdesi)
        for (const other of aliveSnakes) {
          const otherGrows = willEat.has(other.id);
          const checkLen = otherGrows ? other.body.length : other.body.length - 1;
          let hitBody = false;
          for (let i = 0; i < checkLen; i++) {
            if (other.body[i].x === nh.x && other.body[i].y === nh.y) {
              deadList.push({
                snake: s,
                killer: other.id !== s.id ? other : null,
                reason: other.id === s.id ? 'self' : 'body'
              });
              hitBody = true;
              break;
            }
          }
          if (hitBody) break;
        }
      }

      const deadIds = new Set(deadList.map(d => d.snake.id));

      // 3. Hayatta kalanları ilerlet ve yemleri topla
      let ateSomething = null;
      const eatenFoodCoords = new Set();

      for (const s of aliveSnakes) {
        if (deadIds.has(s.id)) continue;
        const nh = nextHeads.get(s.id);
        s.body.unshift(nh);

        const food = willEat.get(s.id);
        if (food && !eatenFoodCoords.has(`${food.x},${food.y}`)) {
          eatenFoodCoords.add(`${food.x},${food.y}`);
          if (food.type === 'star') { s.score += 30; ateSomething = 'loot'; }
          else if (food.type === 'loot') { s.score += 15; ateSomething = 'loot'; }
          else { s.score += 10; ateSomething = ateSomething || 'eat'; }
        } else {
          s.body.pop();
        }
      }

      if (eatenFoodCoords.size) {
        state.foods = state.foods.filter(f => !eatenFoodCoords.has(`${f.x},${f.y}`));
      }

      // 4. Ölen yılanları işle ve şeker (loot) düşür
      if (deadList.length) {
        emitSound('kill');
        for (const d of deadList) {
          d.snake.alive = false;
          if (d.killer && !deadIds.has(d.killer.id)) {
            d.killer.kills++;
            d.killer.score += 50;
            pushFeed(`⚔️ ${d.killer.name}, ${d.snake.name} yılanını avladı! (+50)`);
          } else if (d.reason === 'wall') {
            pushFeed(`💥 ${d.snake.name} duvara çarptı!`);
          } else if (d.reason === 'self') {
            pushFeed(`🌀 ${d.snake.name} kendi kuyruğuna dolandı!`);
          } else {
            pushFeed(`💥 ${d.snake.name} kafa kafaya çarpıştı!`);
          }

          // Ölen yılanın gövdesinden yenilebilir ganimet bırak
          for (let i = 1; i < d.snake.body.length; i += 2) {
            if (state.foods.length < 28) {
              const seg = d.snake.body[i];
              if (!state.foods.some(f => f.x === seg.x && f.y === seg.y)) {
                state.foods.push({ x: seg.x, y: seg.y, type: 'loot' });
              }
            }
          }
        }
      } else if (ateSomething) {
        emitSound(ateSomething);
      }

      // Haritada her zaman yeterli normal hediye bulunsun
      const baseGifts = state.foods.filter(f => f.type !== 'loot').length;
      const targetGifts = Math.max(4, aliveSnakes.length);
      for (let i = baseGifts; i < targetGifts; i++) {
        const f = spawnFoodCell(state.snakes, state.foods, Math.random() < 0.16 ? 'star' : 'gift');
        if (f) state.foods.push(f);
      }

      // 5. Kazanan kontrolü
      const remaining = state.snakes.filter(s => s.alive);
      if (hostInitialCount >= 2 && remaining.length <= 1) {
        state.status = 'finished';
        if (remaining.length === 1) {
          state.winnerName = remaining[0].name;
          remaining[0].score += 100;
          pushFeed(`👑 ${remaining[0].name} ARENANIN ŞAMPİYONU OLDU!`);
        } else {
          state.drawMatch = true;
          pushFeed('🤝 Son iki yılan aynı anda elendi — Berabere!');
        }
        emitSound('win');
        stopHostLoop();
      } else if (hostInitialCount === 1 && remaining.length === 0) {
        state.status = 'finished';
        pushFeed('💀 Oyun bitti!');
        stopHostLoop();
      }

      sendSnake({ action: 'state', state });
      updateSideUI();
    }

    function queueDirectionFor(id, nextDir) {
      const s = state.snakes.find(x => x.id === id && x.alive);
      if (!s) return;
      const q = hostDirQueues[id] || (hostDirQueues[id] = []);
      const refDir = q.length ? q[q.length - 1] : s.dir;
      if (refDir.x + nextDir.x === 0 && refDir.y + nextDir.y === 0) return;
      if (refDir.x === nextDir.x && refDir.y === nextDir.y) return;
      if (q.length < 2) q.push(nextDir);
    }

    function onKeyDown(e) {
      if (isTyping()) return;
      const key = e.key;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(key)) e.preventDefault();
      if (e.repeat) return;

      let nextDir = null;
      if (key === 'ArrowUp' || key === 'w' || key === 'W') nextDir = { x: 0, y: -1 };
      else if (key === 'ArrowDown' || key === 's' || key === 'S') nextDir = { x: 0, y: 1 };
      else if (key === 'ArrowLeft' || key === 'a' || key === 'A') nextDir = { x: -1, y: 0 };
      else if (key === 'ArrowRight' || key === 'd' || key === 'D') nextDir = { x: 1, y: 0 };

      if (!nextDir) return;
      if (state.status !== 'playing' && state.status !== 'countdown') return;

      if (isHost) {
        queueDirectionFor(MY_CLIENT_ID, nextDir);
      } else if (state.matchId) {
        sendSnake({ action: 'input', matchId: state.matchId, id: MY_CLIENT_ID, dir: nextDir });
      }
    }

    snakeRemoteHandler = (payload, senderName) => {
      if (payload.action === 'who') {
        if (payload.id) lobby.set(payload.id, { id: payload.id, name: payload.name || senderName, lastSeen: Date.now() });
        sendSnake({ action: 'presence', id: MY_CLIENT_ID, name: getMyName() });
        if (isHost && (state.status === 'playing' || state.status === 'countdown')) {
          sendSnake({ action: 'state', state });
        }
        updateSideUI();
      } else if (payload.action === 'presence') {
        if (payload.id) lobby.set(payload.id, { id: payload.id, name: payload.name || senderName, lastSeen: Date.now() });
        updateSideUI();
      } else if (payload.action === 'leave') {
        if (payload.id) lobby.delete(payload.id);
        updateSideUI();
      } else if (payload.action === 'abort') {
        if (payload.matchId === currentMatchId && !isHost) {
          state.status = 'lobby';
          pushFeed('⚠️ Maç kurucusu arenadan ayrıldı. Yeni maç başlatabilirsiniz.');
          updateSideUI();
        }
      } else if (payload.action === 'input') {
        if (isHost && payload.matchId === currentMatchId && payload.id && payload.dir) {
          queueDirectionFor(payload.id, payload.dir);
        }
      } else if (payload.action === 'state' && payload.state) {
        if (payload.state.hostId !== MY_CLIENT_ID) {
          stopHostLoop();
          currentMatchId = payload.state.matchId;
          state = payload.state;
          if (state.soundSeq && state.soundSeq !== lastSoundSeq) {
            lastSoundSeq = state.soundSeq;
            playArenaSound(state.soundType);
          }
          updateSideUI();
        }
      }
    };

    function updateSideUI() {
      pruneLobby();
      const statusEl = document.getElementById('saStatus');
      const aliveEl = document.getElementById('saAlive');
      const myEl = document.getElementById('saMyStats');
      const rosterEl = document.getElementById('saRoster');
      const feedEl = document.getElementById('saKillFeed');
      const countEl = document.getElementById('saLobbyCount');
      if (!statusEl || !rosterEl) return;

      countEl.textContent = `${lobby.size} kişi lobide`;

      if (state.status === 'lobby') {
        statusEl.textContent = '⏳ Lobi Bekleniyor';
        aliveEl.textContent = `👥 Hazır: ${lobby.size}`;
        myEl.textContent = 'Maç bekleniyor';
        rosterEl.innerHTML = Array.from(lobby.values()).map((p, idx) => `
          <div class="snake-row">
            <div style="display:flex; align-items:center; min-width:0;">
              <span class="snake-dot" style="background:${COLORS[idx % COLORS.length]};"></span>
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(p.name)}${p.id === MY_CLIENT_ID ? ' (Sen)' : ''}</span>
            </div>
            <span style="color:#34d399; font-size:11px;">Hazır</span>
          </div>
        `).join('');
      } else {
        const aliveCnt = state.snakes.filter(s => s.alive).length;
        statusEl.textContent =
          state.status === 'countdown' ? `🚦 Başlıyor: ${Math.ceil(state.countdown / 6)}` :
          state.status === 'playing' ? '⚔️ SAVAŞ DEVAM EDİYOR' :
          state.winnerName ? `👑 Kazanan: ${state.winnerName}` : '🤝 Maç Bitti';
        aliveEl.textContent = `🐍 Hayatta: ${aliveCnt}/${state.snakes.length}`;

        const mine = state.snakes.find(s => s.id === MY_CLIENT_ID);
        myEl.textContent = mine
          ? `${mine.alive ? '🟢' : '💀'} Boy: ${mine.body.length} • Kill: ${mine.kills} • ${mine.score}pt`
          : '👀 İzleyici Modu';

        const sorted = [...state.snakes].sort((a, b) => (b.alive - a.alive) || (b.score - a.score));
        rosterEl.innerHTML = sorted.map(s => `
          <div class="snake-row ${s.alive ? '' : 'dead'}">
            <div style="display:flex; align-items:center; min-width:0;">
              <span class="snake-dot" style="background:${s.color};"></span>
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:105px;">${esc(s.name)}</span>
            </div>
            <span style="color:#fde047; font-size:11px; white-space:nowrap;">${s.kills}⚔️ • ${s.score}</span>
          </div>
        `).join('');
      }

      if (feedEl) {
        feedEl.innerHTML = state.feed.map(line => `<div>${esc(line)}</div>`).join('');
      }
    }

    function draw() {
      ctx.fillStyle = '#07131c';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Izgara
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= COLS; x++) {
        ctx.beginPath(); ctx.moveTo(x * CELL, 0); ctx.lineTo(x * CELL, canvas.height); ctx.stroke();
      }
      for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath(); ctx.moveTo(0, y * CELL); ctx.lineTo(canvas.width, y * CELL); ctx.stroke();
      }

      if (state.status === 'lobby') {
        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 24px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText('🐍 ONLINE YILAN ARENASI', canvas.width / 2, canvas.height / 2 - 22);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '14px Segoe UI';
        ctx.fillText('Odadaki arkadaşların bu sekmeye gelince sağda görünür.', canvas.width / 2, canvas.height / 2 + 10);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '13px Segoe UI';
        ctx.fillText('Hazır olunca yukarıdan "Online Maç Başlat" veya "Botlarla Arena"ya tıkla!', canvas.width / 2, canvas.height / 2 + 36);
        return;
      }

      // Yemler & Ganimetler
      for (const f of state.foods) {
        const cx = f.x * CELL + CELL / 2;
        const cy = f.y * CELL + CELL / 2;
        if (f.type === 'gift') {
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(f.x * CELL + 2, f.y * CELL + 2, CELL - 4, CELL - 4);
          ctx.fillStyle = '#fde047';
          ctx.fillRect(f.x * CELL + 7, f.y * CELL + 2, 4, CELL - 4);
          ctx.fillRect(f.x * CELL + 2, f.y * CELL + 7, CELL - 4, 4);
        } else if (f.type === 'star') {
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath(); ctx.arc(cx, cy, 7.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 11px Segoe UI';
          ctx.textAlign = 'center';
          ctx.fillText('★', cx, cy + 4);
        } else {
          // Ölen yılandan düşen şeker ganimeti
          ctx.fillStyle = '#f472b6';
          ctx.beginPath(); ctx.arc(cx, cy, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Yılanlar
      for (const s of state.snakes) {
        if (!s.alive) continue;
        s.body.forEach((seg, i) => {
          ctx.fillStyle = i === 0 ? '#ffffff' : s.color;
          ctx.beginPath();
          ctx.roundRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2, i === 0 ? 6 : 4);
          ctx.fill();
          if (i === 0) {
            ctx.strokeStyle = s.color;
            ctx.lineWidth = 2.5;
            ctx.stroke();
          }
        });

        // Başın üstünde oyuncu adı
        const head = s.body[0];
        ctx.fillStyle = s.id === MY_CLIENT_ID ? '#fde047' : '#f8fafc';
        ctx.font = 'bold 11px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(s.name, head.x * CELL + CELL / 2, Math.max(12, head.y * CELL - 4));
      }

      // Geri sayım kaplaması
      if (state.status === 'countdown') {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 54px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(String(Math.max(1, Math.ceil(state.countdown / 6))), canvas.width / 2, canvas.height / 2 + 12);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '14px Segoe UI';
        ctx.fillText('Yılanının yerini kontrol et — başlıyor!', canvas.width / 2, canvas.height / 2 + 44);
      }

      // Bitiş ekranı
      if (state.status === 'finished') {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.76)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = state.winnerName ? '#fde047' : '#f87171';
        ctx.font = 'bold 28px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(
          state.winnerName ? `👑 KAZANAN: ${state.winnerName}` : (state.drawMatch ? '🤝 BERABERE!' : 'OYUN BİTTİ!'),
          canvas.width / 2,
          canvas.height / 2 - 12
        );
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '14px Segoe UI';
        ctx.fillText('Yeni tur için yukarıdan "Online Maç Başlat" butonuna bas!', canvas.width / 2, canvas.height / 2 + 22);
      }
    }

    function renderLoop() {
      if (!running) return;
      draw();
      rafId = requestAnimationFrame(renderLoop);
    }

    // Lobi duyurusu başlat
    sendSnake({ action: 'who', id: MY_CLIENT_ID, name: getMyName() });
    const presenceTimer = setInterval(() => {
      sendSnake({ action: 'presence', id: MY_CLIENT_ID, name: getMyName() });
      updateSideUI();
    }, 3000);

    document.getElementById('snakeStartOnlineBtn').onclick = () => startMatchAsHost(false);
    document.getElementById('snakeStartBotBtn').onclick = () => startMatchAsHost(true);
    window.addEventListener('keydown', onKeyDown);
    updateSideUI();
    rafId = requestAnimationFrame(renderLoop);

    currentCleanup = () => {
      running = false;
      clearInterval(presenceTimer);
      if (isHost && (state.status === 'playing' || state.status === 'countdown')) {
        sendSnake({ action: 'abort', matchId: currentMatchId });
      }
      stopHostLoop();
      sendSnake({ action: 'leave', id: MY_CLIENT_ID });
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }

  // =========================================================================
  // 3. OYUN: KUZEY KUTBU TIRMANIŞI (TOP 3 SKORBOARD DAHİL)
  // =========================================================================
  function startJumper() {
    requestLBSync();
    const root = getContainer();

    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#93c5fd;">🏔️ Kuzey Kutbu Tırmanışı</div>
        <button style="background:#2563eb; padding:6px 12px; font-size:12px;" id="jumpRestartBtn">🔄 Yeniden Başlat</button>
      </div>
      <div class="game-stage">
        <div class="game-layout-row">
          <div style="display:flex; flex-direction:column; align-items:center;">
            <div class="game-hud">
              <span class="hud-pill" id="jumpScore">Yükseklik: 0m</span>
            </div>
            <canvas id="jumpCanvas" class="game-canvas" width="400" height="450"></canvas>
            <div class="game-controls-hint"><b>← / →</b> veya <b>A / D</b> ile yönlendir • Altın yay süper zıplatır, çatlak buz kırılır!</div>
          </div>

          <div class="game-side-panel">
            <div class="side-title"><span>🏆 En Yüksek 3 Rekor</span></div>
            <div class="lb-list" id="jumperLBList">${renderLBHtml('jumper', 'm')}</div>
            <div class="rule-box">
              <b>📌 Skorboard Bilgisi:</b><br>
              Oyunu tamamladığında yüksekliğin ilk 3'e girerse adınla birlikte kaydedilir ve odadaki herkesle paylaşılır.
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = document.getElementById('jumpCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const keys = { left: false, right: false };

    let player, platforms, totalClimb, score, gameOver, madeTop3, scoreSubmitted, lastWasFragile, lastTime, rafId;

    function makePlatform(y, forceNormal = false) {
      let type = 'normal';
      if (!forceNormal) {
        const r = Math.random();
        if (r < 0.14) type = 'spring';
        else if (r < 0.34 && score > 15) type = 'moving';
        else if (r < 0.50 && !lastWasFragile && score > 10) type = 'fragile';
      }
      lastWasFragile = (type === 'fragile');
      const pw = type === 'spring' ? 64 : 72;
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
      madeTop3 = false;
      scoreSubmitted = false;
      lastWasFragile = false;

      platforms.push({ x: W / 2 - 55, y: H - 30, w: 110, h: 14, type: 'normal', vx: 0, broken: false });
      let y = H - 92;
      while (y > -40) {
        platforms.push(makePlatform(y, y > H - 220));
        y -= 60 + Math.random() * 26;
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

      if (keys.left) player.vx = -5.6;
      else if (keys.right) player.vx = 5.6;
      else player.vx *= Math.pow(0.78, dt);

      player.x += player.vx * dt;
      if (player.x + player.w < 0) player.x = W;
      if (player.x > W) player.x = -player.w;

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

      if (player.vy > 0) {
        for (const p of platforms) {
          if (p.broken) continue;
          const withinX = (player.x + player.w - 6 > p.x) && (player.x + 6 < p.x + p.w);
          const crossedTop = (prevBottom <= p.y + 10) && (currBottom >= p.y);
          if (withinX && crossedTop) {
            if (p.type === 'spring') {
              player.vy = -17.6;
              playNote(784, 0.2, 'sine', 0.14);
            } else {
              player.vy = -11.5;
              playNote(440, 0.09, 'triangle', 0.1);
            }
            if (p.type === 'fragile') p.broken = true;
            break;
          }
        }
      }

      if (player.y < H * 0.42) {
        const diff = H * 0.42 - player.y;
        player.y = H * 0.42;
        totalClimb += diff;
        for (const p of platforms) p.y += diff;

        score = Math.floor(totalClimb / 12);
        document.getElementById('jumpScore').textContent = `Yükseklik: ${score}m`;
      }

      platforms = platforms.filter(p => p.y < H + 30 && !p.broken);
      let highestY = platforms.reduce((min, p) => Math.min(min, p.y), H);
      while (highestY > -30) {
        highestY -= 56 + Math.random() * 32;
        platforms.push(makePlatform(highestY));
      }

      if (player.y > H + 20) {
        gameOver = true;
        if (!scoreSubmitted) {
          scoreSubmitted = true;
          madeTop3 = submitLBScore('jumper', score);
          if (madeTop3) playFanfare();
          else playBuzz();
        }
      }
    }

    function draw() {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#020617');
      grad.addColorStop(1, '#1e3a5f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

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

      const px = player.x, py = player.y;
      ctx.fillStyle = '#dc2626';
      ctx.beginPath(); ctx.roundRect(px + 4, py + 14, 24, 22, 8); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.fillRect(px + 4, py + 24, 24, 4);
      ctx.fillStyle = '#fde047'; ctx.fillRect(px + 13, py + 23, 6, 6);
      ctx.fillStyle = '#fde68a';
      ctx.beginPath(); ctx.arc(px + 16, py + 11, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.moveTo(px + 6, py + 7); ctx.lineTo(px + 16, py - 5); ctx.lineTo(px + 26, py + 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(px + 6, py + 5, 20, 3);
      ctx.beginPath(); ctx.arc(px + 16, py - 5, 3, 0, Math.PI * 2); ctx.fill();

      if (gameOver) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.8)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = madeTop3 ? '#fde047' : '#f87171';
        ctx.font = 'bold 26px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(madeTop3 ? '🏆 İLK 3 REKORA GİRDİN!' : 'DÜŞTÜN!', W / 2, H / 2 - 18);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '16px Segoe UI';
        ctx.fillText(`Ulaştığın Yükseklik: ${score}m`, W / 2, H / 2 + 14);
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
  // 4. OYUN: YILBAŞI RİTİM (+3 MÜKEMMEL, +1 NORMAL, 3 KALP, TOP 3 SKORBOARD)
  // =========================================================================
  function startRhythm() {
    requestLBSync();
    const root = getContainer();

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
        name: 'Merry Christmas',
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
        <div class="game-layout-row">
          <div style="display:flex; flex-direction:column; align-items:center;">
            <div class="game-hud">
              <span class="hud-pill" id="rhythmScore">Puan: 0</span>
              <span class="hud-pill" id="rhythmCombo">🔥 Seri: 0</span>
              <span class="hud-pill hearts-pill" id="rhythmHearts">❤️❤️❤️</span>
            </div>
            <canvas id="rhythmCanvas" class="game-canvas" width="400" height="440"></canvas>
            <div class="game-controls-hint">Oklar hedef kutusuna geldiğinde <b>← ↓ ↑ →</b> tuşlarına bas!</div>
          </div>

          <div class="game-side-panel">
            <div class="side-title"><span>🏆 En Yüksek 3 Puan</span></div>
            <div class="lb-list" id="rhythmLBList">${renderLBHtml('rhythm', ' pt')}</div>
            <div class="rule-box">
              <b>🎯 Puan & Can Kuralları:</b><br>
              ✨ Mükemmel Vuruş: <b>+3 Puan</b><br>
              👍 Normal Vuruş: <b>+1 Puan</b><br>
              💔 Hata / Kaçırma: <b>-1 Kalp</b><br>
              ☠️ Toplam <b>3 hata</b> yapınca oyun biter!
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = document.getElementById('rhythmCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const LANE_W = W / 4;
    const HIT_Y = H - 66;
    const TRAVEL_TIME = 1.6;
    const SYMBOLS = ['←', '↓', '↑', '→'];
    const COLORS = ['#38bdf8', '#f43f5e', '#fbbf24', '#34d399'];
    const KEY_MAP = { ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3 };

    let notes = [];
    let songClock = 0;
    let nextScheduleTime = 1.65;
    let loopCount = 0;
    let score = 0;
    let combo = 0;
    let hearts = 3;
    let gameOver = false;
    let madeTop3 = false;
    let scoreSubmitted = false;
    let damageFlash = 0;
    let feedback = { text: '', color: '#fff', timer: 0 };
    let laneFlash = [0, 0, 0, 0];
    let lastTime = performance.now();
    let rafId;

    function getCurrentSong() {
      const key = document.getElementById('songSelect').value;
      return SONGS[key] || SONGS.jingle;
    }

    function queueSongPass() {
      const song = getCurrentSong();
      const speedMult = Math.min(1 + loopCount * 0.09, 1.45);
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
      document.getElementById('rhythmScore').textContent = `Puan: ${score}`;
      document.getElementById('rhythmCombo').textContent = `🔥 Seri: ${combo}`;
      const fullH = '❤️'.repeat(Math.max(0, hearts));
      const emptyH = '🖤'.repeat(Math.max(0, 3 - hearts));
      document.getElementById('rhythmHearts').textContent = fullH + emptyH;
    }

    function reset() {
      notes = [];
      songClock = 0;
      nextScheduleTime = 1.65;
      loopCount = 0;
      score = 0;
      combo = 0;
      hearts = 3;
      gameOver = false;
      madeTop3 = false;
      scoreSubmitted = false;
      damageFlash = 0;
      feedback = { text: 'HAZIR OL!', color: '#fde047', timer: 1.0 };
      laneFlash = [0, 0, 0, 0];
      queueSongPass();
      updateHud();
    }

    function triggerMistake(label) {
      if (gameOver) return;
      combo = 0;
      hearts--;
      damageFlash = 0.25;
      playBuzz();
      feedback = { text: `${label} (-1 ❤️)`, color: '#f87171', timer: 0.65 };

      if (hearts <= 0) {
        hearts = 0;
        gameOver = true;
        if (!scoreSubmitted) {
          scoreSubmitted = true;
          madeTop3 = submitLBScore('rhythm', score, getCurrentSong().name);
          if (madeTop3) playFanfare();
        }
      }
      updateHud();
    }

    function onKeyDown(e) {
      if (isTyping()) return;
      if (e.key === ' ' && gameOver) { e.preventDefault(); reset(); return; }
      if (!(e.key in KEY_MAP)) return;
      e.preventDefault();
      if (e.repeat || gameOver || songClock < 0.35) return;

      const lane = KEY_MAP[e.key];
      laneFlash[lane] = 0.18;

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

      if (bestNote && bestDist <= 56) {
        bestNote.hit = true;
        playNote(bestNote.freq, bestNote.dur, 'triangle', 0.22);
        playNote(bestNote.freq * 2, bestNote.dur * 0.5, 'sine', 0.06);

        combo++;
        if (bestDist <= 24) {
          score += 3;
          feedback = { text: '✨ MÜKEMMEL (+3)', color: '#fde047', timer: 0.45 };
        } else {
          score += 1;
          feedback = { text: '👍 NORMAL (+1)', color: '#34d399', timer: 0.45 };
        }
        updateHud();
      } else {
        triggerMistake('YANLIŞ TUŞ');
      }
    }

    function update(dtSec) {
      if (damageFlash > 0) damageFlash = Math.max(0, damageFlash - dtSec);
      if (gameOver) return;

      songClock += dtSec;
      if (nextScheduleTime - songClock < 3.0) queueSongPass();

      for (let i = 0; i < 4; i++) {
        if (laneFlash[i] > 0) laneFlash[i] = Math.max(0, laneFlash[i] - dtSec);
      }
      if (feedback.timer > 0) feedback.timer = Math.max(0, feedback.timer - dtSec);

      for (const n of notes) {
        if (n.hit || n.missed) continue;
        const y = HIT_Y - (n.targetTime - songClock) * ((HIT_Y + 30) / TRAVEL_TIME);
        if (y > HIT_Y + 56) {
          n.missed = true;
          triggerMistake('KAÇIRDIN');
        }
      }

      if (notes.length > 100) {
        notes = notes.filter(n => (!n.hit && !n.missed) || n.targetTime > songClock - 1);
      }
    }

    function draw() {
      ctx.fillStyle = '#090d1a';
      ctx.fillRect(0, 0, W, H);

      if (damageFlash > 0) {
        ctx.fillStyle = `rgba(239, 68, 68, ${damageFlash})`;
        ctx.fillRect(0, 0, W, H);
      }

      for (let i = 0; i < 4; i++) {
        const x = i * LANE_W;
        if (laneFlash[i] > 0) {
          ctx.fillStyle = 'rgba(255,255,255,0.12)';
          ctx.fillRect(x, 0, LANE_W, H);
        }
        ctx.strokeStyle = 'rgba(148,163,184,0.12)';
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();

        ctx.strokeStyle = COLORS[i];
        ctx.lineWidth = laneFlash[i] > 0 ? 4 : 2;
        ctx.beginPath();
        ctx.roundRect(x + 16, HIT_Y - 24, LANE_W - 32, 48, 10);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.font = 'bold 26px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(SYMBOLS[i], x + LANE_W / 2, HIT_Y + 9);
      }

      for (const n of notes) {
        if (n.hit || n.missed) continue;
        const y = HIT_Y - (n.targetTime - songClock) * ((HIT_Y + 30) / TRAVEL_TIME);
        if (y < -40 || y > H + 40) continue;

        const x = n.lane * LANE_W;
        ctx.fillStyle = COLORS[n.lane];
        ctx.beginPath();
        ctx.roundRect(x + 20, y - 20, LANE_W - 40, 40, 10);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 24px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(SYMBOLS[n.lane], x + LANE_W / 2, y + 9);
      }

      if (feedback.timer > 0) {
        ctx.fillStyle = feedback.color;
        ctx.font = 'bold 21px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(feedback.text, W / 2, 48);
      }

      if (gameOver) {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.84)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = madeTop3 ? '#fde047' : '#f87171';
        ctx.font = 'bold 26px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(madeTop3 ? '🏆 İLK 3 REKORA GİRDİN!' : '3 HATA — OYUN BİTTİ!', W / 2, H / 2 - 18);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '17px Segoe UI';
        ctx.fillText(`Toplam Puanın: ${score} pt`, W / 2, H / 2 + 14);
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
        life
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
        if (Math.hypot(mx - t.x, my - t.y) <= t.r + 5) {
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

      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.ellipse(140, H + 15, 220, 65, 0, 0, Math.PI * 2);
      ctx.ellipse(430, H + 20, 240, 70, 0, 0, Math.PI * 2);
      ctx.fill();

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

      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, p.life * 1.8);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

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
