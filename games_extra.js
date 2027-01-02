(function () {
  // === EKSTRA OYUN STİLLERİ (MAYIN TARLASI + İZOMETRİK 3D EMLAK KRALI + PARA GRAFİĞİ) ===
  if (!document.getElementById('bizimses-extra-v12-css')) {
    const st = document.createElement('style');
    st.id = 'bizimses-extra-v12-css';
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
      .ms-cell.revealed { background: #0f172a; border-color: #1e293b; cursor: default; }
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

      /* EMLAK KRALI — OYUN BAŞI AYAR ŞERİDİ */
      .em-settings-bar {
        width: 100%;
        display: flex;
        gap: 7px;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 8px 10px;
        margin-bottom: 10px;
      }
      .em-setting-chip {
        display: flex;
        align-items: center;
        gap: 5px;
        background: #0f172a;
        border: 1px solid #475569;
        border-radius: 8px;
        padding: 3px 8px;
        font-size: 11.5px;
        color: #cbd5e1;
      }
      .em-setting-chip:focus-within { border-color: #3b82f6; }
      .em-setting-chip input {
        width: 58px;
        margin: 0;
        padding: 2px 3px;
        border: none;
        background: transparent;
        color: #fde047;
        font-size: 12px;
        font-weight: 700;
        text-align: right;
        outline: none;
      }
      .em-setting-chip.pct input { width: 44px; }
      .em-goals-pill {
        font-size: 11px;
        color: #cbd5e1;
        background: rgba(15, 23, 42, 0.75);
        border: 1px dashed #475569;
        padding: 4px 10px;
        border-radius: 16px;
      }
      .em-3d-btn {
        background: #0ea5e9; color: #fff; padding: 6px 10px; font-size: 12px;
        border: 1px solid #38bdf8;
      }
      .em-3d-btn.off {
        background: #334155; color: #cbd5e1; border-color: #475569;
      }

      /* ANA MASA DÜZENİ */
      .emlak-wrap {
        display: flex; gap: 16px; align-items: flex-start; justify-content: center;
        flex-wrap: wrap; width: 100%;
      }
      .emlak-board-shell {
        max-width: 100%;
        overflow: auto;
        padding-bottom: 4px;
      }
      .emlak-board-stage {
        position: relative;
        width: fit-content;
        max-width: 100%;
      }

      /* GERÇEK İZOMETRİK 3D TAHTA ALANI */
      #em3dPanel {
        display: none;
        flex-direction: column;
        gap: 10px;
        width: 820px;
        max-width: calc(100vw - 340px);
        min-width: 320px;
      }
      .em3d-viewport {
        position: relative;
        width: 100%;
        height: 540px;
        border-radius: 14px;
        border: 2px solid #334155;
        background: radial-gradient(circle at 50% 42%, #172554 0%, #0b1120 65%, #020617 100%);
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55);
        overflow: hidden;
      }
      #em3dCanvasHost {
        width: 100%;
        height: 100%;
      }
      .em3d-hud-top {
        position: absolute;
        top: 10px;
        left: 10px;
        right: 10px;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 8px;
        flex-wrap: wrap;
        pointer-events: none;
        z-index: 6;
      }
      .em3d-hud-pill {
        background: rgba(15, 23, 42, 0.88);
        border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 10px;
        padding: 5px 10px;
        font-size: 12px;
        font-weight: 700;
        color: #f8fafc;
        display: flex;
        align-items: center;
        gap: 7px;
        flex-wrap: wrap;
        pointer-events: auto;
        backdrop-filter: blur(4px);
      }
      .em3d-cam-btns {
        display: flex;
        gap: 6px;
        pointer-events: auto;
      }
      .em3d-cam-btn {
        background: rgba(30, 41, 59, 0.9);
        border: 1px solid #475569;
        color: #e2e8f0;
        padding: 5px 9px;
        font-size: 11px;
        border-radius: 8px;
      }
      .em3d-cam-btn:hover { background: #334155; color: #fff; }
      .em3d-hint-bottom {
        position: absolute;
        bottom: 8px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(2, 6, 23, 0.72);
        border: 1px solid rgba(148, 163, 184, 0.22);
        color: #94a3b8;
        font-size: 11px;
        padding: 3px 10px;
        border-radius: 14px;
        pointer-events: none;
        white-space: nowrap;
        z-index: 6;
      }
      .em3d-control-dock {
        background: rgba(15, 23, 42, 0.95);
        border: 1px solid #334155;
        border-radius: 12px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .em3d-dock-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .em3d-dice-badge {
        background: #1e293b;
        border: 1px solid #475569;
        color: #fde047;
        padding: 6px 12px;
        border-radius: 10px;
        font-size: 13px;
        font-weight: 800;
      }
      .em3d-log {
        background: rgba(2, 6, 23, 0.8);
        border: 1px solid #1e293b;
        border-radius: 9px;
        padding: 8px 10px;
        height: 112px;
        overflow-y: auto;
        font-size: 11.5px;
        color: #cbd5e1;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      /* 2D YEDEK TAHTA (11x11 — 40 KARELİ HARİTA) */
      .emlak-board {
        display: grid;
        grid-template-columns: repeat(11, 74px);
        grid-template-rows: repeat(11, 60px);
        gap: 3px;
        background: #020617;
        padding: 7px;
        border-radius: 14px;
        border: 2px solid #334155;
        box-shadow: 0 12px 32px rgba(0,0,0,0.5);
        width: fit-content;
      }
      .em-tile {
        background: #1e293b; border: 1px solid #334155; border-radius: 6px;
        display: flex; flex-direction: column; justify-content: space-between;
        overflow: hidden; cursor: pointer; position: relative; transition: 0.12s;
      }
      .em-tile.corner { background: #172554; border-color: #475569; }
      .em-tile:hover { border-color: #93c5fd; z-index: 2; }
      .em-tile.selected { border: 2px solid #fde047 !important; box-shadow: 0 0 10px rgba(253,224,71,0.55); z-index: 3; }
      .em-tile.upgradable { box-shadow: inset 0 0 0 2px #34d399; }
      .em-tile.step-glow {
        border-color: #38bdf8 !important;
        box-shadow: 0 0 14px rgba(56, 189, 248, 0.85) !important;
        z-index: 4;
      }
      .em-bar {
        height: 12px; width: 100%; display: flex; align-items: center;
        justify-content: center; font-size: 9px; font-weight: 800; color: #fff;
        letter-spacing: -0.3px;
      }
      .em-tile-body {
        padding: 2px 3px; text-align: center; flex: 1;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
      }
      .em-name { font-size: 10px; font-weight: 700; color: #f1f5f9; line-height: 1.08; }
      .em-price { font-size: 9.2px; color: #94a3b8; margin-top: 2px; line-height: 1; }
      .em-tokens {
        display: flex; flex-wrap: wrap; gap: 2px; justify-content: center;
        padding: 2px; min-height: 13px; background: rgba(2,6,23,0.48);
      }
      .em-token {
        width: 10px; height: 10px; border-radius: 50%; border: 1.5px solid #fff;
        box-shadow: 0 1px 3px rgba(0,0,0,0.75);
        transition: transform 0.12s ease;
      }
      @keyframes emTokenHop {
        0% { transform: scale(1) translateY(0); }
        45% { transform: scale(1.55) translateY(-6px); box-shadow: 0 5px 10px rgba(255,255,255,0.7); }
        100% { transform: scale(1.1) translateY(0); }
      }
      .em-token.hopping { animation: emTokenHop 0.14s ease-out; }
      .em-owner-dot {
        position: absolute; top: 14px; right: 3px; width: 8px; height: 8px;
        border-radius: 50%; border: 1px solid #fff;
      }

      /* 2D ORTA KONTROL ALANI */
      .em-center {
        grid-row: 2 / 11; grid-column: 2 / 11;
        background: radial-gradient(circle at top, #172554, #0f172a 75%);
        border: 1px solid #334155; border-radius: 12px; padding: 18px 20px;
        display: flex; flex-direction: column; justify-content: space-between; gap: 12px;
      }
      .em-center-top {
        display: flex; justify-content: space-between; align-items: center; gap: 8px;
        border-bottom: 1px solid rgba(148,163,184,0.2); padding-bottom: 9px; flex-wrap: wrap;
      }
      .em-dice-wrap { display: flex; flex-direction: column; align-items: center; gap: 6px; }
      .em-dice-row {
        display: flex; align-items: center; justify-content: center; gap: 18px;
        min-height: 76px; width: 100%;
      }
      .em-die {
        width: 60px; height: 60px; border-radius: 13px; background: #f8fafc; color: #0f172a;
        font-size: 32px; font-weight: 900; display: flex; align-items: center; justify-content: center;
        box-shadow: 0 5px 14px rgba(0,0,0,0.45); border: 2px solid #cbd5e1;
      }
      @keyframes emDiceShake {
        0% { transform: rotate(-16deg) scale(1.07) translateY(-2px); background: #fef08a; }
        25% { transform: rotate(15deg) scale(0.94) translateY(2px); background: #fff; }
        50% { transform: rotate(-12deg) scale(1.08) translateY(-3px); background: #e0f2fe; }
        75% { transform: rotate(14deg) scale(0.95) translateY(1px); background: #fff; }
        100% { transform: rotate(-16deg) scale(1.07) translateY(-2px); background: #fef08a; }
      }
      @keyframes emDicePop {
        0% { transform: scale(1.25); }
        100% { transform: scale(1); }
      }
      .em-die.rolling { animation: emDiceShake 0.22s linear infinite; border-color: #f59e0b; }
      .em-die.landed { animation: emDicePop 0.25s ease-out; }

      .em-actions {
        display: flex; gap: 9px; flex-wrap: wrap; justify-content: center; align-items: center;
      }
      .em-actions button { padding: 9px 15px; font-size: 12.5px; }
      .em-log {
        background: rgba(2,6,23,0.8); border: 1px solid #1e293b; border-radius: 10px;
        padding: 10px 12px; height: 205px; overflow-y: auto; font-size: 12px;
        color: #cbd5e1; display: flex; flex-direction: column; gap: 5px;
      }
      .em-side {
        width: 265px; background: #1e293b; border: 1px solid #334155;
        border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px;
      }
      .em-player-row {
        display: flex; flex-direction: column; gap: 4px;
        background: #0f172a; border: 1px solid #334155; border-radius: 8px;
        padding: 8px 10px; font-size: 12px;
      }
      .em-player-row.active-turn { border-color: #fde047; background: rgba(253,224,71,0.1); }
      .em-player-row.bankrupt { opacity: 0.42; text-decoration: line-through; }
      .em-debt-tag {
        font-size: 10.5px; color: #fca5a5; background: rgba(220, 38, 38, 0.22);
        border: 1px solid rgba(239, 68, 68, 0.45); border-radius: 6px; padding: 2px 6px;
        display: flex; justify-content: space-between; align-items: center;
      }
      .em-pass-tag {
        font-size: 10px; color: #93c5fd; display: flex; justify-content: space-between;
      }
      .em-card-box {
        background: #0f172a; border: 1px solid #334155; border-radius: 9px;
        padding: 10px; font-size: 11.5px; color: #cbd5e1; line-height: 1.5;
      }

      /* CANLI POPUP BİLDİRİM YIĞINI */
      #emPopupStack {
        position: absolute;
        top: 56px;
        left: 50%;
        transform: translateX(-50%);
        width: 440px;
        max-width: 86%;
        z-index: 30;
        pointer-events: none;
        display: flex;
        flex-direction: column;
        gap: 8px;
        align-items: center;
      }
      @keyframes emPopIn {
        0% { opacity: 0; transform: translateY(-18px) scale(0.9); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      .em-popup-card {
        width: 100%;
        pointer-events: auto;
        cursor: pointer;
        padding: 11px 14px;
        border-radius: 12px;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.72);
        border: 2px solid #60a5fa;
        background: rgba(15, 23, 42, 0.96);
        animation: emPopIn 0.24s ease-out;
        transition: opacity 0.35s ease, transform 0.35s ease;
      }
      .em-popup-card.fade-out { opacity: 0; transform: translateY(-10px) scale(0.95); }
      .em-popup-card.theme-danger { border-color: #ef4444; background: linear-gradient(135deg, rgba(127,29,29,0.97), rgba(15,23,42,0.97)); }
      .em-popup-card.theme-money  { border-color: #10b981; background: linear-gradient(135deg, rgba(6,78,59,0.97), rgba(15,23,42,0.97)); }
      .em-popup-card.theme-chance { border-color: #f59e0b; background: linear-gradient(135deg, rgba(120,53,15,0.97), rgba(15,23,42,0.97)); }
      .em-popup-card.theme-chest  { border-color: #06b6d4; background: linear-gradient(135deg, rgba(22,78,99,0.97), rgba(15,23,42,0.97)); }
      .em-popup-card.theme-gold   { border-color: #eab308; background: linear-gradient(135deg, rgba(113,63,18,0.97), rgba(15,23,42,0.97)); }
      .em-popup-top {
        display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 3px;
      }
      .em-popup-title { font-size: 13.5px; font-weight: 800; color: #fef08a; }
      .em-popup-badge {
        font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 10px;
        background: rgba(255,255,255,0.14); color: #fff; white-space: nowrap;
      }
      .em-popup-badge.pos { background: #059669; color: #ecfdf5; }
      .em-popup-badge.neg { background: #dc2626; color: #fef2f2; }
      .em-popup-text { font-size: 12px; color: #f8fafc; line-height: 1.4; }

      /* OYUN SONU PARA GRAFİĞİ MODALI */
      #emChartModal {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 210;
        background: rgba(2, 6, 23, 0.85);
        align-items: center;
        justify-content: center;
        padding: 18px;
      }
      #emChartModal.open { display: flex; }
      .em-chart-box {
        width: 820px;
        max-width: 96vw;
        max-height: 92vh;
        overflow-y: auto;
        background: #0f172a;
        border: 2px solid #eab308;
        border-radius: 16px;
        padding: 18px 20px;
        box-shadow: 0 20px 55px rgba(0, 0, 0, 0.8);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .em-chart-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        border-bottom: 1px solid #334155;
        padding-bottom: 10px;
      }
      .em-chart-canvas {
        width: 100%;
        height: 330px;
        background: #020617;
        border: 1px solid #334155;
        border-radius: 12px;
        display: block;
        cursor: crosshair;
      }
      .em-chart-hover {
        min-height: 24px;
        font-size: 12px;
        color: #cbd5e1;
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 8px;
        padding: 6px 10px;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
      }
      .em-chart-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
        gap: 8px;
      }
      .em-stat-card {
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 9px 11px;
        font-size: 11.5px;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .em-stat-card.winner {
        border-color: #eab308;
        background: rgba(234, 179, 8, 0.12);
      }
    `;
    document.head.appendChild(st);
  }

  // === OYUN SES EFEKTLERİ ===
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

  function playTick() { tone(620, 0.05, 'sine', 0.07); }
  function playStep(i) { tone(420 + (i % 4) * 45, 0.055, 'triangle', 0.08); }
  function playCoin() { tone(880, 0.1, 'triangle', 0.12, 0); tone(1174.66, 0.16, 'triangle', 0.12, 0.07); }
  function playDiceTick() { tone(260 + Math.random() * 240, 0.04, 'triangle', 0.07); }
  function playBoom() { tone(110, 0.35, 'sawtooth', 0.16, 0); tone(65, 0.42, 'square', 0.12, 0.05); }
  function playWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.25, 'triangle', 0.14, i * 0.09));
  }

  function esc(text) {
    return String(text || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function fmtMoney(n) {
    return Math.round(Number(n) || 0).toLocaleString('tr-TR') + '₺';
  }

  function parseNum(val, fallback, min, max) {
    const clean = String(val ?? '').trim().replace(',', '.');
    const num = parseFloat(clean);
    if (isNaN(num)) return fallback;
    return Math.min(max, Math.max(min, num));
  }

  function getMyName() {
    return (window.getMyUsername ? window.getMyUsername() : 'Oyuncu') || 'Oyuncu';
  }

  const EXTRA_CLIENT_ID = 'ex_' + Math.random().toString(36).slice(2, 9) + '_' + Date.now().toString(36);

  // === OYUN MERKEZİ ENTEGRASYONU ===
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
          <h4>7. Online Emlak Kralı (3D)</h4>
          <p>Mouse ile 360° dönen izometrik 3D tahta, 3D ev/oteller, borç-faiz sistemi ve oyun sonu canlı para grafiği!</p>
        </div>
        <span class="game-badge badge-p2p">🧊 3D İzometrik • 📊 Grafik</span>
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
  // 7. OYUN: ONLINE EMLAK KRALI (İZOMETRİK 3D TAHTA + KART ORANI + GRAFİK)
  // =========================================================================
  function startEmlakGame() {
    const root = getContainer();

    const DICE_FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    const JAIL_POS = 10;
    const DEBT_LIMIT = 10000;
    const WIN_TARGET = 100000;

    const PAWN_LIST = (window.Emlak3D && window.Emlak3D.PAWN_TYPES) || [
      { id: 'pawn', label: 'Klasik Piyon', icon: '♟️' },
      { id: 'car', label: 'Spor Araba', icon: '🚗' },
      { id: 'hat', label: 'Silindir Şapka', icon: '🎩' },
      { id: 'rocket', label: 'Roket', icon: '🚀' },
      { id: 'crown', label: 'Kral Tacı', icon: '👑' },
      { id: 'gem', label: 'Elmas', icon: '💎' }
    ];

    function getPawnIcon(id) {
      const found = PAWN_LIST.find(x => x.id === id);
      return found ? found.icon : '♟️';
    }

    const canUse3D = !!(window.Emlak3D && window.Emlak3D.isAvailable());
    let use3D = canUse3D && localStorage.getItem('bizimses_emlak_3d') !== 'off';
    let myPawnType = localStorage.getItem('bizimses_emlak_pawn') || 'pawn';
    if (!PAWN_LIST.some(x => x.id === myPawnType)) myPawnType = 'pawn';

    const GROUPS = {
      brown:     { color: '#92400e', name: 'Kahverengi' },
      lightblue: { color: '#0ea5e9', name: 'Açık Mavi' },
      pink:      { color: '#db2777', name: 'Pembe' },
      orange:    { color: '#ea580c', name: 'Turuncu' },
      red:       { color: '#dc2626', name: 'Kırmızı' },
      yellow:    { color: '#ca8a04', name: 'Sarı' },
      green:     { color: '#16a34a', name: 'Yeşil' },
      navy:      { color: '#4338ca', name: 'Lacivert' },
      rail:      { color: '#475569', name: 'Tren Garı' },
      util:      { color: '#0f766e', name: 'Kurum' }
    };

    const BOARD_DEF = [
      { idx: 0,  type: 'start',   name: 'BAŞLANGIÇ',    icon: '🏁', desc: 'İlk geçişte Başlangıç/5 maaş alırsın; her geçişte artar. Bankada pozitif paran varsa pasif gelir işler!' },
      { idx: 1,  type: 'prop',    name: 'Ulus',         group: 'brown',     price: 60,  rent: 10, houseCost: 50 },
      { idx: 2,  type: 'chest',   name: 'Hazine',       icon: '📦', desc: 'Hazine sandığından sürpriz kart çek!' },
      { idx: 3,  type: 'prop',    name: 'Mamak',        group: 'brown',     price: 80,  rent: 14, houseCost: 50 },
      { idx: 4,  type: 'tax',     name: 'Gelir Vergi',  icon: '💸', amount: 150 },
      { idx: 5,  type: 'station', name: 'Ankara Gar',   group: 'rail',      price: 200, rent: 25 },
      { idx: 6,  type: 'prop',    name: 'Etimesgut',    group: 'lightblue', price: 100, rent: 18, houseCost: 50 },
      { idx: 7,  type: 'chance',  name: 'Şans',         icon: '🎲', desc: 'Sürpriz Şans kartı çek!' },
      { idx: 8,  type: 'prop',    name: 'Eryaman',      group: 'lightblue', price: 100, rent: 18, houseCost: 50 },
      { idx: 9,  type: 'prop',    name: 'Batıkent',     group: 'lightblue', price: 120, rent: 22, houseCost: 50 },
      { idx: 10, type: 'jail',    name: 'KODES',        icon: '🚓', desc: 'Ziyaretçi veya tutuklu alanı.' },
      { idx: 11, type: 'prop',    name: 'Kızılay',      group: 'pink',      price: 140, rent: 26, houseCost: 100 },
      { idx: 12, type: 'util',    name: 'Elektrik İd.', group: 'util',      price: 150, rent: 0 },
      { idx: 13, type: 'prop',    name: 'Bahçeli',      group: 'pink',      price: 140, rent: 26, houseCost: 100 },
      { idx: 14, type: 'prop',    name: 'Tunalı',       group: 'pink',      price: 160, rent: 30, houseCost: 100 },
      { idx: 15, type: 'station', name: 'Alsancak Gar', group: 'rail',      price: 200, rent: 25 },
      { idx: 16, type: 'prop',    name: 'Bornova',      group: 'orange',    price: 180, rent: 34, houseCost: 100 },
      { idx: 17, type: 'chest',   name: 'Hazine',       icon: '📦', desc: 'Hazine sandığından sürpriz kart çek!' },
      { idx: 18, type: 'prop',    name: 'Karşıyaka',    group: 'orange',    price: 180, rent: 34, houseCost: 100 },
      { idx: 19, type: 'prop',    name: 'Alsancak',     group: 'orange',    price: 200, rent: 38, houseCost: 100 },
      { idx: 20, type: 'park',    name: 'SERBEST PARK', icon: '🅿️', desc: 'Vergi havuzunda biriken parayı kazan!' },
      { idx: 21, type: 'prop',    name: 'Lara',         group: 'red',       price: 220, rent: 42, houseCost: 150 },
      { idx: 22, type: 'chance',  name: 'Şans',         icon: '🎲', desc: 'Sürpriz Şans kartı çek!' },
      { idx: 23, type: 'prop',    name: 'Konyaaltı',    group: 'red',       price: 220, rent: 42, houseCost: 150 },
      { idx: 24, type: 'prop',    name: 'Kaş',          group: 'red',       price: 240, rent: 46, houseCost: 150 },
      { idx: 25, type: 'station', name: 'Haydarpaşa',   group: 'rail',      price: 200, rent: 25 },
      { idx: 26, type: 'prop',    name: 'Bodrum',       group: 'yellow',    price: 260, rent: 50, houseCost: 150 },
      { idx: 27, type: 'prop',    name: 'Çeşme',        group: 'yellow',    price: 260, rent: 50, houseCost: 150 },
      { idx: 28, type: 'util',    name: 'Su İdaresi',   group: 'util',      price: 150, rent: 0 },
      { idx: 29, type: 'prop',    name: 'Alaçatı',      group: 'yellow',    price: 280, rent: 54, houseCost: 150 },
      { idx: 30, type: 'gotojail',name: 'KODESE GİT',   icon: '🚨', desc: 'Doğrudan Kodese gönderilirsin!' },
      { idx: 31, type: 'prop',    name: 'Kadıköy',      group: 'green',     price: 300, rent: 58, houseCost: 200 },
      { idx: 32, type: 'prop',    name: 'Beşiktaş',     group: 'green',     price: 300, rent: 58, houseCost: 200 },
      { idx: 33, type: 'chest',   name: 'Hazine',       icon: '📦', desc: 'Hazine sandığından sürpriz kart çek!' },
      { idx: 34, type: 'prop',    name: 'Etiler',       group: 'green',     price: 320, rent: 64, houseCost: 200 },
      { idx: 35, type: 'station', name: 'Sirkeci Gar',  group: 'rail',      price: 200, rent: 25 },
      { idx: 36, type: 'chance',  name: 'Şans',         icon: '🎲', desc: 'Sürpriz Şans kartı çek!' },
      { idx: 37, type: 'prop',    name: 'Nişantaşı',    group: 'navy',      price: 350, rent: 72, houseCost: 200 },
      { idx: 38, type: 'tax',     name: 'Lüks Vergi',   icon: '💎', amount: 200 },
      { idx: 39, type: 'prop',    name: 'Bebek',        group: 'navy',      price: 400, rent: 85, houseCost: 200 }
    ];

    const CARDS = [
      { text: 'Yılbaşı ikramiyesi kazandın!', money: 200 },
      { text: 'Borsadan kâr ettin!', money: 150 },
      { text: 'Doğum günün! Her oyuncudan hediye topla.', collectEach: 40 },
      { text: 'Başlangıç karesine ışınlandın! (Geçiş maaşı & pasif gelir)', goStart: true },
      { text: 'Radara yakalandın! Hız cezası vergi havuzuna gider.', tax: 100 },
      { text: 'Emlak tadilat ve bakım masrafı çıktı!', tax: 120 },
      { text: 'Vergi kaçakçılığından Kodese düştün!', goJail: true },
      { text: 'Bankadan temettü ödemesi aldın!', money: 110 },
      { text: 'Tayfaya yemek ısmarladın! Her oyuncuya ödeme yap.', payEach: 35 },
      { text: 'Eski dostun borcunu faiziyle geri ödedi!', money: 130 },
      { text: 'Park cezası yedin!', tax: 75 },
      { text: 'Yatırım fonun tavan yaptı!', money: 180 }
    ];

    const P_COLORS = ['#22c55e', '#38bdf8', '#f43f5e', '#fbbf24', '#a855f7', '#fb923c'];
    const BOT_NAMES = ['🤖 EmlakBot', '🤖 BaronBot', '🤖 KasaBot'];

    function tileGridPos(idx) {
      if (idx <= 10) return { row: 11, col: 11 - idx };
      if (idx <= 20) return { row: 11 - (idx - 10), col: 1 };
      if (idx <= 30) return { row: 1, col: 1 + (idx - 20) };
      return { row: 1 + (idx - 30), col: 11 };
    }

    const pawnOptionsHtml = PAWN_LIST.map(p =>
      `<option value="${p.id}" ${p.id === myPawnType ? 'selected' : ''}>${p.icon} ${p.label}</option>`
    ).join('');

    root.innerHTML = `
      <div class="game-topbar">
        <button class="btn-back" onclick="window.GameCenter.openHub()">← Oyunlara Dön</button>
        <div style="font-weight:700; color:#fde047;">🏙️ Emlak Kralı (40 Kare • 3D)</div>
        <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
          <select id="emPawnSelect" style="width:auto; margin:0; padding:6px 8px; font-size:12px;" title="3D Piyon Modelini Seç">
            ${pawnOptionsHtml}
          </select>
          ${canUse3D ? `<button class="em-3d-btn ${use3D ? '' : 'off'}" id="em3dToggleBtn">${use3D ? '🧊 3D İzometrik' : '🧊 2D Mod'}</button>` : ''}
          <button style="background:#059669; padding:6px 11px; font-size:12px;" id="emStartOnlineBtn">🎲 Online Başlat</button>
          <button style="background:#4f46e5; padding:6px 11px; font-size:12px;" id="emStartBotBtn">🤖 Botlarla Başlat</button>
        </div>
      </div>

      <div class="em-settings-bar">
        <div class="em-setting-chip" title="Başlangıç Parası (İlk geçiş maaşı bunun 1/5'idir)">
          <span>💵 Başlangıç:</span>
          <input type="text" inputmode="numeric" id="emStartMoneyInput" value="1500">
          <span>₺</span>
        </div>
        <div class="em-setting-chip pct" title="Kendi turun bittiğinde borcuna uygulanan ceza faizi">
          <span>📉 Borç Faizi:</span>
          <input type="text" inputmode="decimal" id="emInterestInput" value="10">
          <span>%</span>
        </div>
        <div class="em-setting-chip pct" title="Her Başlangıç geçişinde bir önceki geçiş maaşının artış yüzdesi">
          <span>📈 Geçiş Artışı:</span>
          <input type="text" inputmode="decimal" id="emPassGrowthInput" value="22.5">
          <span>%</span>
        </div>
        <div class="em-setting-chip pct" title="Başlangıçtan geçerken bankadaki pozitif paraya işleyen pasif gelir faizi">
          <span>🏦 Pasif Gelir:</span>
          <input type="text" inputmode="decimal" id="emPassiveRateInput" value="2.25">
          <span>%</span>
        </div>
        <div class="em-setting-chip pct" title="Şans ve Hazine kartlarından gelen para/ceza oranı (%0 - %200)">
          <span>🃏 Şans/Hazine:</span>
          <input type="text" inputmode="numeric" id="emCardRateInput" value="100">
          <span>%</span>
        </div>
        <div class="em-goals-pill">
          🏆 Kazanma: <b>100.000₺</b> • 💀 Kaybetme: <b>-10.000₺</b>
        </div>
      </div>

      <div class="game-stage" style="padding:10px;">
        <div class="emlak-wrap">
          <div class="emlak-board-shell">
            <div class="emlak-board-stage ${use3D ? 'emlak-3d-on' : ''}" id="emBoardStage">
              <!-- 3D İZOMETRİK TAHTA + KONTROL PANELİ -->
              <div id="em3dPanel">
                <div class="em3d-viewport">
                  <div id="em3dCanvasHost"></div>
                  <div class="em3d-hud-top">
                    <div class="em3d-hud-pill" id="em3dTurnHud">🏙️ EMLAK KRALI 3D</div>
                    <div class="em3d-cam-btns">
                      <button class="em3d-cam-btn" id="emCamIsoBtn" title="Standart izometrik açıya dön">🎥 İzometrik</button>
                      <button class="em3d-cam-btn" id="emCamTopBtn" title="Tepeden kuş bakışı bak">⬇️ Kuş Bakışı</button>
                    </div>
                  </div>
                  <div class="em3d-hint-bottom">🖱️ Sürükle: 360° Döndür • Tekerlek: Yakınlaştır • Kareye Tıkla: Tapu & İnşaat</div>
                </div>
                <div class="em3d-control-dock">
                  <div class="em3d-dock-top">
                    <div class="em3d-dice-badge" id="em3dDiceReadout">🎲 1 + 1 = 2</div>
                    <div class="em-actions" id="em3dActions"></div>
                  </div>
                  <div class="em3d-log" id="em3dLog"></div>
                </div>
              </div>

              <!-- 2D KLASİK TAHTA -->
              <div class="emlak-board" id="emBoard"></div>

              <!-- CANLI POPUP BİLDİRİMLERİ -->
              <div id="emPopupStack"></div>
            </div>
          </div>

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

      <!-- OYUN SONU PARA GRAFİĞİ MODALI -->
      <div id="emChartModal">
        <div class="em-chart-box">
          <div class="em-chart-head">
            <div>
              <div style="font-size:17px; font-weight:800; color:#fde047;" id="emChartTitle">📊 Oyun Sonu Para Grafiği</div>
              <div style="font-size:12px; color:#94a3b8;" id="emChartSub">Tüm oyuncuların başlangıçtan bitişe para değişimi</div>
            </div>
            <button style="background:#334155; padding:6px 12px; font-size:12px;" id="emChartCloseBtn">✕ Kapat</button>
          </div>
          <canvas id="emChartCanvas" class="em-chart-canvas" width="760" height="330"></canvas>
          <div class="em-chart-hover" id="emChartHover">💡 Fareyi grafiğin üzerinde gezdirerek her turdaki tam bakiyeleri inceleyebilirsin.</div>
          <div class="em-chart-stats" id="emChartStats"></div>
        </div>
      </div>
    `;

    const lobby = new Map();
    lobby.set(EXTRA_CLIENT_ID, { id: EXTRA_CLIENT_ID, name: getMyName(), pawn: myPawnType, lastSeen: Date.now() });

    let isHost = false;
    let currentMatchId = null;
    let selectedTile = 1;
    let lastSfxSeq = 0;
    let lastPlayedAnimSeq = 0;
    let lastPopupMatchId = null;
    let lastSeenPopupSeq = 0;
    let autoOpenedChartMatchId = null;
    let botTimer = null;
    let animTimers = [];
    let popupTimers = [];
    let running = true;

    let isAnimating = false;
    let isDiceRolling = false;
    let visualDice = [1, 1];
    let visualPos = {};
    let hoppingPlayerId = null;
    let glowTileIdx = -1;

    let emlak3D = null;
    if (canUse3D) {
      const canvasHost = document.getElementById('em3dCanvasHost');
      emlak3D = window.Emlak3D.createBoard3D(canvasHost, {
        boardDef: BOARD_DEF,
        groups: GROUPS,
        onTileClick: (idx) => {
          selectedTile = idx;
          playTick();
          renderAll();
        }
      });
      if (emlak3D) emlak3D.setEnabled(use3D);
    }

    let state = {
      status: 'lobby',
      matchId: null,
      hostId: null,
      startMoney: 1500,
      interestRate: 10,
      passGrowthRate: 22.5,
      passiveRate: 2.25,
      cardRate: 100,
      debtLimit: DEBT_LIMIT,
      winTarget: WIN_TARGET,
      players: [],
      tiles: BOARD_DEF.map(t => ({ idx: t.idx, owner: null, houses: 0 })),
      turnIdx: 0,
      phase: 'roll',
      dice: [1, 1],
      doublesCount: 0,
      canRollAgain: false,
      parkPot: 150,
      winnerName: null,
      moneyHistory: [],
      log: ['🏙️ Mouse ile tahtayı 360° döndürebilir, ayarları seçip oyunu başlatabilirsin!'],
      sfxSeq: 0,
      sfxType: null,
      animSeq: 0,
      lastAnim: null,
      popupSeq: 0,
      popups: []
    };

    function sendEmlak(payload) {
      if (window.broadcastGameEvent) {
        window.broadcastGameEvent(Object.assign({ game: 'emlak' }, payload));
      }
    }

    function clearBotTimer() {
      if (botTimer) { clearTimeout(botTimer); botTimer = null; }
    }

    function clearAnimTimers() {
      animTimers.forEach(t => { clearTimeout(t); clearInterval(t); });
      animTimers = [];
      isAnimating = false;
      isDiceRolling = false;
      hoppingPlayerId = null;
      glowTileIdx = -1;
    }

    function clearPopupTimers() {
      popupTimers.forEach(t => clearTimeout(t));
      popupTimers = [];
      const stack = document.getElementById('emPopupStack');
      if (stack) stack.innerHTML = '';
    }

    function pruneLobby() {
      const now = Date.now();
      lobby.set(EXTRA_CLIENT_ID, { id: EXTRA_CLIENT_ID, name: getMyName(), pawn: myPawnType, lastSeen: now });
      for (const [id, info] of lobby.entries()) {
        if (id !== EXTRA_CLIENT_ID && now - info.lastSeen > 9000) lobby.delete(id);
      }
    }

    function pushLog(msg) {
      state.log.unshift(msg);
      if (state.log.length > 32) state.log.pop();
    }

    function triggerSfx(type) {
      state.sfxSeq++;
      state.sfxType = type;
    }

    function playEmlakSfx(type) {
      if (type === 'coin') playCoin();
      else if (type === 'bad') tone(175, 0.22, 'sawtooth', 0.11);
      else if (type === 'win') playWin();
    }

    function pushPopup(title, text, theme = 'info', badge = '', badgeType = '') {
      state.popupSeq++;
      state.popups.push({ seq: state.popupSeq, title, text, theme, badge, badgeType });
      if (state.popups.length > 16) state.popups.shift();
    }

    // === PARA GEÇMİŞİ KAYDI VE GRAFİK ÇİZİMİ ===
    function recordMoneySnapshot(label) {
      if (!Array.isArray(state.moneyHistory)) state.moneyHistory = [];
      const vals = state.players.map(p => Math.round(p.money));
      const alive = state.players.map(p => !p.bankrupt);

      const last = state.moneyHistory[state.moneyHistory.length - 1];
      if (last && label === 'Final' && last.label === 'Final') {
        last.vals = vals;
        last.alive = alive;
        return;
      }

      state.moneyHistory.push({
        step: state.moneyHistory.length,
        label: label || `Tur ${state.moneyHistory.length}`,
        vals,
        alive
      });

      if (state.moneyHistory.length > 260) {
        const compacted = [state.moneyHistory[0]];
        for (let i = 1; i < state.moneyHistory.length - 1; i += 2) {
          compacted.push(state.moneyHistory[i]);
        }
        compacted.push(state.moneyHistory[state.moneyHistory.length - 1]);
        state.moneyHistory = compacted;
      }
    }

    function renderChartStats() {
      const statsEl = document.getElementById('emChartStats');
      if (!statsEl) return;
      const hist = state.moneyHistory || [];

      statsEl.innerHTML = state.players.map((p, idx) => {
        let maxV = p.money, minV = p.money;
        hist.forEach(pt => {
          const v = pt.vals && pt.vals[idx];
          if (typeof v === 'number') {
            if (v > maxV) maxV = v;
            if (v < minV) minV = v;
          }
        });
        const isWinner = state.winnerName && p.name === state.winnerName && !p.bankrupt;
        return `
          <div class="em-stat-card ${isWinner ? 'winner' : ''}">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
              <span style="display:flex; align-items:center; gap:5px; font-weight:700; color:#f8fafc;">
                <span style="width:10px; height:10px; border-radius:50%; background:${p.color}; display:inline-block;"></span>
                ${getPawnIcon(p.pawn)} ${esc(p.name)} ${isWinner ? '👑' : (p.bankrupt ? '💀' : '')}
              </span>
              <b style="color:${p.money < 0 ? '#f87171' : '#fde047'};">${p.bankrupt ? 'İFLAS' : fmtMoney(p.money)}</b>
            </div>
            <div style="color:#94a3b8; display:flex; justify-content:space-between;">
              <span>Zirve: <b style="color:#34d399;">${fmtMoney(maxV)}</b></span>
              <span>Dip: <b style="color:#f87171;">${fmtMoney(minV)}</b></span>
            </div>
          </div>
        `;
      }).join('');
    }

    function drawMoneyChart(hoverIdx = -1) {
      const canvas = document.getElementById('emChartCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;

      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, W, H);

      const hist = state.moneyHistory || [];
      if (!hist.length || !state.players.length) {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '14px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText('Grafik için yeterli tur verisi yok.', W / 2, H / 2);
        return;
      }

      const pad = { left: 78, right: 24, top: 24, bottom: 38 };
      const plotW = W - pad.left - pad.right;
      const plotH = H - pad.top - pad.bottom;

      let minV = Infinity, maxV = -Infinity;
      hist.forEach(pt => {
        (pt.vals || []).forEach(v => {
          if (typeof v === 'number') {
            if (v < minV) minV = v;
            if (v > maxV) maxV = v;
          }
        });
      });
      if (!isFinite(minV) || !isFinite(maxV)) { minV = 0; maxV = 2000; }
      if (minV === maxV) { minV -= 500; maxV += 500; }
      const span = maxV - minV;
      minV -= span * 0.1;
      maxV += span * 0.1;

      const xFor = (i) => hist.length <= 1 ? pad.left + plotW / 2 : pad.left + (i / (hist.length - 1)) * plotW;
      const yFor = (v) => pad.top + ((maxV - v) / (maxV - minV)) * plotH;

      const yTicks = 5;
      ctx.font = '11px Segoe UI';
      ctx.textAlign = 'right';
      for (let i = 0; i <= yTicks; i++) {
        const val = minV + ((maxV - minV) * i) / yTicks;
        const y = yFor(val);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(W - pad.right, y);
        ctx.stroke();

        ctx.fillStyle = val < 0 ? '#fca5a5' : '#94a3b8';
        ctx.fillText(fmtMoney(val), pad.left - 8, y + 4);
      }

      if (minV < 0 && maxV > 0) {
        const y0 = yFor(0);
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.42)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(pad.left, y0);
        ctx.lineTo(W - pad.right, y0);
        ctx.stroke();
        ctx.restore();
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10.5px Segoe UI';
      const maxXLabels = Math.min(hist.length, 9);
      const stepStride = Math.max(1, Math.ceil((hist.length - 1) / Math.max(1, maxXLabels - 1)));
      for (let i = 0; i < hist.length; i += stepStride) {
        const x = xFor(i);
        ctx.fillText(i === 0 ? 'Başlangıç' : (i === hist.length - 1 ? 'Final' : `#${i}`), x, H - 14);
      }
      if (hist.length > 1 && ((hist.length - 1) % stepStride !== 0)) {
        ctx.fillText('Final', xFor(hist.length - 1), H - 14);
      }

      if (hoverIdx >= 0 && hoverIdx < hist.length) {
        const hx = xFor(hoverIdx);
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(hx, pad.top);
        ctx.lineTo(hx, H - pad.bottom);
        ctx.stroke();
      }

      state.players.forEach((p, pIdx) => {
        const pts = [];
        for (let i = 0; i < hist.length; i++) {
          const val = hist[i].vals?.[pIdx];
          if (typeof val !== 'number') continue;
          const isAlive = hist[i].alive ? hist[i].alive[pIdx] : true;
          pts.push({ i, x: xFor(i), y: yFor(val), val, alive: isAlive });
          if (!isAlive) break;
        }
        if (!pts.length) return;

        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.6;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();
        pts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();

        pts.forEach((pt, idx) => {
          const showDot = pts.length <= 28 || idx === 0 || idx === pts.length - 1 || pt.i === hoverIdx;
          if (!showDot) return;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.i === hoverIdx ? 5.2 : 3.2, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        });

        const lastPt = pts[pts.length - 1];
        if (lastPt) {
          ctx.font = '14px Segoe UI';
          ctx.textAlign = 'center';
          if (!lastPt.alive) ctx.fillText('💀', lastPt.x, lastPt.y - 8);
          else if (state.winnerName && p.name === state.winnerName && !p.bankrupt) ctx.fillText('👑', lastPt.x, lastPt.y - 9);
        }
      });

      const hoverEl = document.getElementById('emChartHover');
      if (hoverEl) {
        if (hoverIdx >= 0 && hoverIdx < hist.length) {
          const pt = hist[hoverIdx];
          const items = state.players.map((p, pIdx) => {
            const v = pt.vals?.[pIdx];
            const alive = pt.alive ? pt.alive[pIdx] : true;
            return `<span style="display:inline-flex; align-items:center; gap:4px;">
              <span style="width:8px; height:8px; border-radius:50%; background:${p.color}; display:inline-block;"></span>
              <b>${esc(p.name)}:</b>
              <span style="color:${!alive ? '#f87171' : (v < 0 ? '#fca5a5' : '#34d399')};">${!alive ? 'İFLAS' : fmtMoney(v)}</span>
            </span>`;
          }).join('');
          hoverEl.innerHTML = `<b style="color:#fde047;">📍 ${esc(pt.label)}</b> ${items}`;
        } else {
          hoverEl.innerHTML = '💡 Fareyi grafiğin üzerinde gezdirerek her turdaki tam bakiyeleri inceleyebilirsin.';
        }
      }
    }

    function openMoneyChartModal() {
      const modal = document.getElementById('emChartModal');
      if (!modal) return;
      const titleEl = document.getElementById('emChartTitle');
      const subEl = document.getElementById('emChartSub');
      if (titleEl) {
        titleEl.textContent = state.winnerName
          ? `🏆 KAZANAN: ${state.winnerName} — Para Grafiği`
          : '📊 Oyun Sonu Para Grafiği';
      }
      if (subEl) {
        const turns = Math.max(0, (state.moneyHistory?.length || 1) - 1);
        subEl.textContent = `Toplam ${turns} kayıt noktası • Başlangıç: ${fmtMoney(state.startMoney)} • Şans/Hazine: %${state.cardRate}`;
      }
      modal.classList.add('open');
      renderChartStats();
      drawMoneyChart(-1);
    }

    function closeMoneyChartModal() {
      const modal = document.getElementById('emChartModal');
      if (modal) modal.classList.remove('open');
    }

    function maybeAutoOpenChart() {
      if (state.status === 'finished' && state.matchId && autoOpenedChartMatchId !== state.matchId) {
        autoOpenedChartMatchId = state.matchId;
        setTimeout(() => {
          if (running && state.status === 'finished') openMoneyChartModal();
        }, 450);
      }
    }

    function displaySinglePopup(p) {
      const stack = document.getElementById('emPopupStack');
      if (!stack || !p) return;

      while (stack.children.length >= 3) stack.removeChild(stack.firstChild);

      const card = document.createElement('div');
      card.className = `em-popup-card theme-${esc(p.theme || 'info')}`;
      card.title = 'Kapatmak için tıkla';
      card.innerHTML = `
        <div class="em-popup-top">
          <span class="em-popup-title">${esc(p.title)}</span>
          ${p.badge ? `<span class="em-popup-badge ${esc(p.badgeType || '')}">${esc(p.badge)}</span>` : ''}
        </div>
        <div class="em-popup-text">${esc(p.text)}</div>
      `;
      card.onclick = () => card.remove();
      stack.appendChild(card);

      const t1 = setTimeout(() => {
        card.classList.add('fade-out');
        const t2 = setTimeout(() => { if (card.parentNode) card.remove(); }, 360);
        popupTimers.push(t2);
      }, 4200);
      popupTimers.push(t1);
    }

    function flushPendingPopups() {
      if (state.matchId !== lastPopupMatchId) {
        lastPopupMatchId = state.matchId;
        lastSeenPopupSeq = 0;
        clearPopupTimers();
      }
      if (!Array.isArray(state.popups) || !state.popups.length) return;
      const unseen = state.popups.filter(p => p.seq > lastSeenPopupSeq);
      if (!unseen.length) return;

      lastSeenPopupSeq = unseen[unseen.length - 1].seq;
      unseen.forEach((p, idx) => {
        if (idx === 0) displaySinglePopup(p);
        else {
          const t = setTimeout(() => { if (running) displaySinglePopup(p); }, idx * 240);
          popupTimers.push(t);
        }
      });
    }

    function syncVisualPosFromState() {
      state.players.forEach(p => { visualPos[p.id] = p.pos; });
    }

    function handleStateArrival() {
      const hasNewAnim = state.lastAnim && state.lastAnim.seq !== lastPlayedAnimSeq;

      if (hasNewAnim) {
        const anim = state.lastAnim;
        lastPlayedAnimSeq = anim.seq;
        clearAnimTimers();
        isAnimating = true;
        isDiceRolling = true;

        state.players.forEach(p => {
          visualPos[p.id] = (p.id === anim.playerId) ? anim.fromPos : p.pos;
        });

        renderAll();

        const rollDur = (use3D && emlak3D) ? 640 : 500;
        if (use3D && emlak3D) {
          emlak3D.rollDice(anim.dice[0], anim.dice[1], rollDur);
        }

        const rollIv = setInterval(() => {
          if (!running) { clearInterval(rollIv); return; }
          visualDice = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
          playDiceTick();
          const d1El = document.getElementById('emDie1');
          const d2El = document.getElementById('emDie2');
          if (d1El) d1El.textContent = DICE_FACES[visualDice[0] - 1];
          if (d2El) d2El.textContent = DICE_FACES[visualDice[1] - 1];
        }, 75);
        animTimers.push(rollIv);

        const afterRoll = setTimeout(() => {
          clearInterval(rollIv);
          if (!running) return;
          isDiceRolling = false;
          visualDice = [anim.dice[0], anim.dice[1]];
          renderAll();

          if (anim.type === 'walk' && anim.steps > 0) {
            let step = 0;
            const stepDelay = anim.steps > 8 ? 125 : 140;
            const walkNext = () => {
              if (!running) return;
              step++;
              visualPos[anim.playerId] = (anim.fromPos + step) % BOARD_DEF.length;
              hoppingPlayerId = anim.playerId;
              glowTileIdx = visualPos[anim.playerId];
              playStep(step);
              renderAll();

              if (step < anim.steps) {
                animTimers.push(setTimeout(walkNext, stepDelay));
              } else {
                const needsTeleport = (anim.finalPos !== undefined && anim.finalPos !== visualPos[anim.playerId]);
                animTimers.push(setTimeout(() => {
                  if (!running) return;
                  hoppingPlayerId = null;
                  glowTileIdx = -1;
                  syncVisualPosFromState();
                  isAnimating = false;
                  if (state.sfxSeq && state.sfxSeq !== lastSfxSeq) {
                    lastSfxSeq = state.sfxSeq;
                    playEmlakSfx(state.sfxType);
                  }
                  flushPendingPopups();
                  renderAll();
                  maybeAutoOpenChart();
                  scheduleBotIfNeeded();
                }, needsTeleport ? 340 : 150));
              }
            };
            animTimers.push(setTimeout(walkNext, 160));
          } else {
            animTimers.push(setTimeout(() => {
              if (!running) return;
              syncVisualPosFromState();
              isAnimating = false;
              if (state.sfxSeq && state.sfxSeq !== lastSfxSeq) {
                lastSfxSeq = state.sfxSeq;
                playEmlakSfx(state.sfxType);
              }
              flushPendingPopups();
              renderAll();
              maybeAutoOpenChart();
              scheduleBotIfNeeded();
            }, 220));
          }
        }, rollDur);
        animTimers.push(afterRoll);
        return;
      }

      if (!isAnimating) {
        syncVisualPosFromState();
        visualDice = [state.dice[0], state.dice[1]];
        if (state.sfxSeq && state.sfxSeq !== lastSfxSeq) {
          lastSfxSeq = state.sfxSeq;
          playEmlakSfx(state.sfxType);
        }
        flushPendingPopups();
        maybeAutoOpenChart();
      }
      renderAll();
      scheduleBotIfNeeded();
    }

    function getGroupCount(group) {
      return BOARD_DEF.filter(t => t.group === group).length;
    }

    function ownsFullGroup(playerId, group) {
      if (!group || group === 'rail' || group === 'util') return false;
      const groupIndices = BOARD_DEF.filter(t => t.group === group).map(t => t.idx);
      return groupIndices.every(i => state.tiles[i].owner === playerId);
    }

    function calcRent(tileIdx) {
      const def = BOARD_DEF[tileIdx];
      const st = state.tiles[tileIdx];
      if (!st.owner) return 0;
      if (def.type === 'station') {
        const railCount = BOARD_DEF.filter(t => t.type === 'station' && state.tiles[t.idx].owner === st.owner).length;
        return 25 * Math.pow(2, Math.max(0, railCount - 1));
      }
      if (def.type === 'util') {
        const utilCount = BOARD_DEF.filter(t => t.type === 'util' && state.tiles[t.idx].owner === st.owner).length;
        const diceSum = (state.dice[0] || 1) + (state.dice[1] || 1);
        return diceSum * (utilCount >= 2 ? 12 : 5);
      }
      if (def.type === 'prop') {
        const mult = [1, 3, 5, 8, 12];
        if (st.houses === 0) return ownsFullGroup(st.owner, def.group) ? def.rent * 2 : def.rent;
        return def.rent * (mult[st.houses] || 12);
      }
      return 0;
    }

    function canSpend(player, cost) {
      return (player.money - cost) > -state.debtLimit;
    }

    function getNextPassReward(p) {
      if (!p.passCount || p.passCount === 0) return Math.round(state.startMoney / 5);
      return Math.round((p.lastPassReward || (state.startMoney / 5)) * (1 + state.passGrowthRate / 100));
    }

    function scaleCardAmount(baseVal) {
      const rate = typeof state.cardRate === 'number' ? state.cardRate : 100;
      return Math.round(baseVal * (rate / 100));
    }

    function broadcastState() {
      sendEmlak({ action: 'state', state });
      handleStateArrival();
    }

    function startMatchAsHost(fillBots) {
      pruneLobby();
      clearBotTimer();
      clearAnimTimers();
      clearPopupTimers();
      closeMoneyChartModal();
      isHost = true;
      currentMatchId = 'em_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
      autoOpenedChartMatchId = null;

      const startMoney = Math.round(parseNum(document.getElementById('emStartMoneyInput')?.value, 1500, 0, 99999));
      const interestRate = parseNum(document.getElementById('emInterestInput')?.value, 10, 0, 100);
      const passGrowthRate = parseNum(document.getElementById('emPassGrowthInput')?.value, 22.5, 0, 200);
      const passiveRate = parseNum(document.getElementById('emPassiveRateInput')?.value, 2.25, 0, 100);
      const cardRate = Math.round(parseNum(document.getElementById('emCardRateInput')?.value, 100, 0, 200));

      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };
      setVal('emStartMoneyInput', startMoney);
      setVal('emInterestInput', interestRate);
      setVal('emPassGrowthInput', passGrowthRate);
      setVal('emPassiveRateInput', passiveRate);
      setVal('emCardRateInput', cardRate);

      const list = Array.from(lobby.values()).slice(0, 6);
      const usedPawns = new Set(list.map(p => p.pawn || 'pawn'));
      const botPawnPool = PAWN_LIST.map(x => x.id).filter(id => !usedPawns.has(id));

      if (fillBots || list.length < 2) {
        const targetCount = fillBots ? 4 : 2;
        let bIdx = 0;
        while (list.length < targetCount && bIdx < BOT_NAMES.length) {
          const bp = botPawnPool.length ? botPawnPool.shift() : PAWN_LIST[(bIdx + 1) % PAWN_LIST.length].id;
          list.push({ id: 'ebot_' + bIdx, name: BOT_NAMES[bIdx], pawn: bp, isBot: true });
          bIdx++;
        }
      }

      lastPlayedAnimSeq = 0;
      lastPopupMatchId = null;
      lastSeenPopupSeq = 0;
      lastSfxSeq = 0;

      const firstPassPreview = Math.round(startMoney / 5);

      state = {
        status: 'playing',
        matchId: currentMatchId,
        hostId: EXTRA_CLIENT_ID,
        startMoney,
        interestRate,
        passGrowthRate,
        passiveRate,
        cardRate,
        debtLimit: DEBT_LIMIT,
        winTarget: WIN_TARGET,
        players: list.map((p, i) => ({
          id: p.id,
          name: p.name,
          pawn: p.pawn || PAWN_LIST[i % PAWN_LIST.length].id,
          isBot: !!p.isBot,
          color: P_COLORS[i % P_COLORS.length],
          pos: 0,
          money: startMoney,
          passCount: 0,
          lastPassReward: 0,
          jailTurns: 0,
          bankrupt: false
        })),
        tiles: BOARD_DEF.map(t => ({ idx: t.idx, owner: null, houses: 0 })),
        turnIdx: 0,
        phase: 'roll',
        dice: [1, 1],
        doublesCount: 0,
        canRollAgain: false,
        parkPot: 150,
        winnerName: null,
        moneyHistory: [],
        log: [`🎉 ${getMyName()} oyunu başlattı! Başlangıç: ${fmtMoney(startMoney)} • Faiz: %${interestRate} • Şans/Hazine: %${cardRate}`],
        sfxSeq: 1,
        sfxType: 'coin',
        animSeq: 0,
        lastAnim: null,
        popupSeq: 0,
        popups: []
      };

      recordMoneySnapshot('Başlangıç');

      pushPopup(
        '🏙️ EMLAK KRALI BAŞLADI!',
        `Başlangıç: ${fmtMoney(startMoney)} • Borç Faizi: %${interestRate} • İlk Geçiş: ${fmtMoney(firstPassPreview)} • Şans/Hazine: %${cardRate}`,
        'gold',
        `Hedef: 100K₺`,
        'pos'
      );

      broadcastState();
    }

    function currentPlayer() {
      return state.players[state.turnIdx];
    }

    function advanceTurn() {
      if (state.status !== 'playing') return;
      const alive = state.players.filter(p => !p.bankrupt);
      if (alive.length <= 1) {
        state.status = 'finished';
        state.winnerName = alive[0] ? alive[0].name : null;
        recordMoneySnapshot('Final');
        pushLog(`👑 ${state.winnerName || 'Kimse'} SON KALAN OLARAK EMLAK KRALI OLDU!`);
        pushPopup('👑 EMLAK KRALI BELLİ OLDU!', `${state.winnerName || 'Kimse'} tüm rakiplerini eleyip oyunu kazandı!`, 'gold', 'ŞAMPİYON', 'pos');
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

    function forceBankruptcy(p, reasonText) {
      if (p.bankrupt) return;
      const wasCurrent = currentPlayer() && currentPlayer().id === p.id;
      p.bankrupt = true;
      state.tiles.forEach(t => {
        if (t.owner === p.id) { t.owner = null; t.houses = 0; }
      });
      pushLog(`💀 ${p.name} ${reasonText}`);
      pushPopup('💀 İFLAS — ELENDİ!', `${p.name} ${reasonText}`, 'danger', `-10.000₺`, 'neg');
      triggerSfx('bad');
      recordMoneySnapshot(`${p.name} İflas`);

      const alive = state.players.filter(x => !x.bankrupt);
      if (alive.length <= 1) {
        state.status = 'finished';
        state.winnerName = alive[0] ? alive[0].name : null;
        recordMoneySnapshot('Final');
        pushLog(`👑 ${state.winnerName} SON KALAN OLARAK OYUNU KAZANDI!`);
        pushPopup('👑 OYUN BİTTİ!', `${state.winnerName} Emlak Kralı oldu!`, 'gold', 'KAZANAN', 'pos');
        triggerSfx('win');
      } else if (wasCurrent) {
        advanceTurn();
      }
    }

    function checkGameOutcomes() {
      if (state.status !== 'playing') return true;

      const winner = state.players.find(p => !p.bankrupt && p.money >= state.winTarget);
      if (winner) {
        state.status = 'finished';
        state.winnerName = winner.name;
        recordMoneySnapshot('Final');
        pushLog(`🏆 ${winner.name} ${fmtMoney(winner.money)} ile ${fmtMoney(state.winTarget)} hedefine ulaştı ve KAZANDI!`);
        pushPopup(
          '🏆 100.000₺ HEDEFİNE ULAŞILDI!',
          `${winner.name} ${fmtMoney(winner.money)} bakiyeyle Emlak Kralı oldu!`,
          'gold',
          'ŞAMPİYON',
          'pos'
        );
        triggerSfx('win');
        return true;
      }

      let curEliminated = false;
      const curId = currentPlayer()?.id;
      for (const p of state.players) {
        if (!p.bankrupt && p.money <= -state.debtLimit) {
          if (p.id === curId) curEliminated = true;
          forceBankruptcy(p, `borcu ${fmtMoney(state.debtLimit)} sınırına ulaştı ve KAYBETTİ!`);
          if (state.status !== 'playing') return true;
        }
      }
      return curEliminated;
    }

    function finishTurnWithDebtInterest(p) {
      if (!p.bankrupt && p.money < 0 && state.interestRate > 0) {
        const debt = -p.money;
        const penalty = Math.max(1, Math.round(debt * (state.interestRate / 100)));
        p.money -= penalty;
        pushLog(`📉 ${p.name} tur sonu borç ceza faizi (%${state.interestRate}): -${fmtMoney(penalty)} → Bakiye: ${fmtMoney(p.money)}`);
        pushPopup(
          `📉 TUR SONU BORÇ FAİZİ (%${state.interestRate})`,
          `${p.name} turunu borçlu kapattı! Borcuna ${fmtMoney(penalty)} faiz işledi (Toplam borç: ${fmtMoney(-p.money)}).`,
          'danger',
          `-${fmtMoney(penalty)}`,
          'neg'
        );
        triggerSfx('bad');
        if (checkGameOutcomes()) return;
      }
      recordMoneySnapshot(`${p.name} Turu`);
      advanceTurn();
    }

    function handlePassStart(p) {
      p.passCount = (p.passCount || 0) + 1;
      let rawReward = 0;
      if (p.passCount === 1) rawReward = state.startMoney / 5;
      else rawReward = (p.lastPassReward || (state.startMoney / 5)) * (1 + state.passGrowthRate / 100);
      p.lastPassReward = rawReward;
      const passReward = Math.round(rawReward);

      let passiveGain = 0;
      if (p.money > 0 && state.passiveRate > 0) {
        passiveGain = Math.round(p.money * (state.passiveRate / 100));
      }

      const wasInDebt = p.money < 0;
      const totalGain = passReward + passiveGain;
      p.money += totalGain;

      if (passiveGain > 0) {
        pushLog(`🏁 ${p.name} Başlangıç (#${p.passCount}): +${fmtMoney(passReward)} maaş + ${fmtMoney(passiveGain)} pasif gelir (%${state.passiveRate}) = +${fmtMoney(totalGain)}`);
        pushPopup(
          `🏁 BAŞLANGIÇ GEÇİŞİ (#${p.passCount})`,
          `${p.name}: +${fmtMoney(passReward)} maaş ve bankadaki parasına +${fmtMoney(passiveGain)} (%${state.passiveRate}) pasif gelir aldı!`,
          'money',
          `+${fmtMoney(totalGain)}`,
          'pos'
        );
      } else {
        pushLog(`🏁 ${p.name} Başlangıç (#${p.passCount}): +${fmtMoney(passReward)} geçiş maaşı!`);
        pushPopup(
          `🏁 BAŞLANGIÇ GEÇİŞİ (#${p.passCount})`,
          `${p.name} ${p.passCount}. geçiş maaşını aldı${wasInDebt ? ' (borçta olduğu için pasif gelir yok, ekstra faiz binmedi).' : '!'}`,
          'money',
          `+${fmtMoney(passReward)}`,
          'pos'
        );
      }

      return checkGameOutcomes();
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
        state.parkPot = 100;
        pushLog(`🅿️ ${p.name} Serbest Park havuzundan +${fmtMoney(gain)} kaptı!`);
        pushPopup('🅿️ SERBEST PARK İKRAMİYESİ!', `${p.name} vergi havuzunda biriken tüm parayı topladı!`, 'gold', `+${fmtMoney(gain)}`, 'pos');
        triggerSfx('coin');
        if (!checkGameOutcomes()) state.phase = 'end';
      } else if (def.type === 'gotojail') {
        p.pos = JAIL_POS;
        p.jailTurns = 3;
        state.canRollAgain = false;
        pushLog(`🚨 ${p.name} Kodese gönderildi!`);
        pushPopup('🚨 KODESE GİRDİN!', `${p.name} doğrudan Kodese gönderildi! (3 tur veya 50₺ kefalet)`, 'danger', 'KODES', 'neg');
        triggerSfx('bad');
        state.phase = 'end';
      } else if (def.type === 'tax') {
        p.money -= def.amount;
        state.parkPot += def.amount;
        pushLog(`💸 ${p.name} ${fmtMoney(def.amount)} ${def.name} ödedi.`);
        pushPopup(`💸 ${def.name.toUpperCase()}`, `${p.name} vergi havuzuna ${fmtMoney(def.amount)} vergi ödedi.`, 'danger', `-${fmtMoney(def.amount)}`, 'neg');
        triggerSfx('bad');
        if (!checkGameOutcomes()) state.phase = 'end';
      } else if (def.type === 'chance' || def.type === 'chest') {
        const card = CARDS[Math.floor(Math.random() * CARDS.length)];
        const isChance = def.type === 'chance';
        const title = isChance ? '🎲 ŞANS KARTI!' : '📦 HAZİNE SANDIĞI!';
        const theme = isChance ? 'chance' : 'chest';
        const rateLabel = state.cardRate !== 100 ? ` (%${state.cardRate})` : '';

        if (card.money) {
          const amt = scaleCardAmount(card.money);
          p.money += amt;
          pushLog(`🃏 ${p.name}: ${card.text} (+${fmtMoney(amt)}${rateLabel})`);
          pushPopup(title, `${p.name}: ${card.text}${rateLabel}`, 'money', `+${fmtMoney(amt)}`, 'pos');
          triggerSfx('coin');
          if (!checkGameOutcomes()) state.phase = 'end';
        } else if (card.tax) {
          const amt = scaleCardAmount(card.tax);
          p.money -= amt;
          state.parkPot += amt;
          pushLog(`🃏 ${p.name}: ${card.text} (-${fmtMoney(amt)}${rateLabel})`);
          pushPopup(title, `${p.name}: ${card.text}${rateLabel}`, amt > 0 ? 'danger' : theme, `-${fmtMoney(amt)}`, amt > 0 ? 'neg' : '');
          if (amt > 0) triggerSfx('bad');
          if (!checkGameOutcomes()) state.phase = 'end';
        } else if (card.goStart) {
          p.pos = 0;
          pushLog(`🃏 ${p.name}: ${card.text}`);
          pushPopup(title, `${p.name}: ${card.text}`, theme, 'BAŞLANGIÇ', 'pos');
          const ended = handlePassStart(p);
          if (!ended) {
            triggerSfx('coin');
            state.phase = 'end';
          }
        } else if (card.goJail) {
          p.pos = JAIL_POS;
          p.jailTurns = 3;
          state.canRollAgain = false;
          pushLog(`🃏 ${p.name}: ${card.text}`);
          pushPopup('🚨 KODESE DÜŞTÜN!', `${p.name}: ${card.text}`, 'danger', 'KODES', 'neg');
          triggerSfx('bad');
          state.phase = 'end';
        } else if (card.collectEach) {
          const each = scaleCardAmount(card.collectEach);
          let totalGot = 0;
          state.players.forEach(o => {
            if (!o.bankrupt && o.id !== p.id) {
              o.money -= each;
              p.money += each;
              totalGot += each;
            }
          });
          pushLog(`🃏 ${p.name}: ${card.text} (Kişi başı ${fmtMoney(each)}${rateLabel} → +${fmtMoney(totalGot)})`);
          pushPopup(title, `${p.name}: ${card.text} (Kişi başı ${fmtMoney(each)}${rateLabel})`, 'money', `+${fmtMoney(totalGot)}`, 'pos');
          triggerSfx('coin');
          if (!checkGameOutcomes()) state.phase = 'end';
        } else if (card.payEach) {
          const each = scaleCardAmount(card.payEach);
          let totalPaid = 0;
          state.players.forEach(o => {
            if (!o.bankrupt && o.id !== p.id) {
              p.money -= each;
              o.money += each;
              totalPaid += each;
            }
          });
          pushLog(`🃏 ${p.name}: ${card.text} (Kişi başı ${fmtMoney(each)}${rateLabel} → -${fmtMoney(totalPaid)})`);
          pushPopup(title, `${p.name}: ${card.text} (Kişi başı ${fmtMoney(each)}${rateLabel})`, totalPaid > 0 ? 'danger' : theme, `-${fmtMoney(totalPaid)}`, totalPaid > 0 ? 'neg' : '');
          if (totalPaid > 0) triggerSfx('bad');
          if (!checkGameOutcomes()) state.phase = 'end';
        } else {
          state.phase = 'end';
        }
      } else if (def.type === 'prop' || def.type === 'station' || def.type === 'util') {
        if (!st.owner) {
          state.phase = 'buy';
          pushLog(`🏷️ ${p.name}, ${def.name} karesine geldi (${fmtMoney(def.price)}).`);
        } else if (st.owner === p.id) {
          pushLog(`🏠 ${p.name} kendi mülküne (${def.name}) uğradı.`);
          state.phase = 'end';
        } else {
          const owner = state.players.find(x => x.id === st.owner);
          const rent = calcRent(p.pos);
          p.money -= rent;
          if (owner && !owner.bankrupt) owner.money += rent;
          pushLog(`💰 ${p.name}, ${owner ? owner.name : 'sahibine'} ${def.name} kirası olarak ${fmtMoney(rent)} ödedi!`);
          pushPopup(
            '💰 KİRA ÖDEMESİ!',
            `${p.name} → ${owner ? owner.name : 'Sahibi'}: ${def.name} kirası kesildi.`,
            'danger',
            `-${fmtMoney(rent)}`,
            'neg'
          );
          triggerSfx('bad');
          if (!checkGameOutcomes()) state.phase = 'end';
        }
      }
    }

    function executeHostCmd(playerId, cmd, arg) {
      if (!isHost || state.status !== 'playing') return;
      const p = currentPlayer();
      if (!p || p.id !== playerId || p.bankrupt) return;

      if (cmd === 'pay_bail' && state.phase === 'roll' && p.jailTurns > 0) {
        if (canSpend(p, 50)) {
          p.money -= 50;
          state.parkPot += 50;
          p.jailTurns = 0;
          pushLog(`🔓 ${p.name} 50₺ kefalet ödeyerek Kodesten çıktı!${p.money < 0 ? ' (Borçla)' : ''}`);
          pushPopup('🔓 KEFALET ÖDENDİ', `${p.name} kefalet ödeyerek Kodesten çıktı!`, 'gold', '-50₺', 'neg');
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

        const oldPos = p.pos;

        if (p.jailTurns > 0) {
          if (isDouble) {
            p.jailTurns = 0;
            pushLog(`🎲 ${p.name} çift attı (${d1}+${d2}) ve Kodesten kurtuldu!`);
            pushPopup('🔓 ÇİFT ZARLA ÖZGÜRLÜK!', `${p.name} çift attı (${d1}+${d2}) ve Kodesten çıktı!`, 'money', 'ÇİFT!', 'pos');
          } else {
            p.jailTurns--;
            if (p.jailTurns === 0) {
              p.money -= 50;
              state.parkPot += 50;
              pushLog(`🔓 ${p.name} 3 tur dolduğu için 50₺ ödeyip çıktı (${d1}+${d2}).`);
              pushPopup('🔓 KODES CEZASI BİTTİ', `${p.name} 3 tur dolduğu için 50₺ ceza ödeyip çıktı.`, 'chance', '-50₺', 'neg');
              if (checkGameOutcomes()) {
                state.animSeq++;
                state.lastAnim = { seq: state.animSeq, type: 'dice_only', playerId: p.id, fromPos: oldPos, steps: 0, finalPos: p.pos, dice: [d1, d2] };
                broadcastState();
                return;
              }
            } else {
              pushLog(`🚓 ${p.name} çift atamadı (${d1}+${d2}), Kodes devam (${p.jailTurns} tur).`);
              pushPopup('🚓 KODESTE KALDI', `${p.name} çift atamadı (${d1}+${d2}). Kalan süre: ${p.jailTurns} tur.`, 'danger', `${p.jailTurns} Tur`, 'neg');
              state.phase = 'end';
              state.animSeq++;
              state.lastAnim = { seq: state.animSeq, type: 'dice_only', playerId: p.id, fromPos: oldPos, steps: 0, finalPos: p.pos, dice: [d1, d2] };
              broadcastState();
              return;
            }
          }
        } else if (isDouble) {
          state.doublesCount++;
          if (state.doublesCount >= 3) {
            p.pos = JAIL_POS;
            p.jailTurns = 3;
            pushLog(`🚨 ${p.name} üst üste 3 çift attı ve Kodese girdi!`);
            pushPopup('🚨 3 KEZ ÇİFT ZAR — KODES!', `${p.name} üst üste 3 çift attığı için doğrudan Kodese girdi!`, 'danger', 'KODES', 'neg');
            triggerSfx('bad');
            state.phase = 'end';
            state.animSeq++;
            state.lastAnim = { seq: state.animSeq, type: 'dice_only', playerId: p.id, fromPos: oldPos, steps: 0, finalPos: JAIL_POS, dice: [d1, d2] };
            broadcastState();
            return;
          }
          state.canRollAgain = true;
        }

        const newPos = (oldPos + sum) % BOARD_DEF.length;
        const passedStart = (oldPos + sum) >= BOARD_DEF.length;
        p.pos = newPos;
        pushLog(`🎲 ${p.name} zar attı: ${d1} + ${d2} = ${sum}${isDouble ? ' (ÇİFT!)' : ''}`);

        let endedOnStart = false;
        if (passedStart) endedOnStart = handlePassStart(p);
        if (!endedOnStart && !p.bankrupt && state.status === 'playing') resolveLanding(p);

        state.animSeq++;
        state.lastAnim = {
          seq: state.animSeq,
          type: 'walk',
          playerId: p.id,
          fromPos: oldPos,
          steps: sum,
          finalPos: p.pos,
          dice: [d1, d2]
        };
        broadcastState();
        return;
      }

      if (cmd === 'buy' && state.phase === 'buy') {
        const def = BOARD_DEF[p.pos];
        const st = state.tiles[p.pos];
        if (!st.owner && canSpend(p, def.price)) {
          const onDebt = p.money < def.price;
          p.money -= def.price;
          st.owner = p.id;
          pushLog(`🏠 ${p.name}, ${def.name} mülkünü ${fmtMoney(def.price)}'ye satın aldı!${onDebt ? ' (Borçla)' : ''}`);
          pushPopup(
            onDebt ? '💳 BORÇLA TAPU ALINDI!' : '🏠 YENİ TAPU ALINDI!',
            `${p.name}, ${def.name} mülkünü ${onDebt ? 'borca girerek ' : ''}satın aldı.`,
            onDebt ? 'chance' : 'chest',
            `-${fmtMoney(def.price)}`,
            'neg'
          );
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

      if (cmd === 'build' && typeof arg === 'number') {
        const def = BOARD_DEF[arg];
        const st = state.tiles[arg];
        if (def && def.type === 'prop' && st.owner === p.id && ownsFullGroup(p.id, def.group) && st.houses < 4 && canSpend(p, def.houseCost)) {
          const onDebt = p.money < def.houseCost;
          p.money -= def.houseCost;
          st.houses++;
          const label = st.houses === 4 ? '🏨 OTEL' : `🏠 ${st.houses}. Ev`;
          pushLog(`🏗️ ${p.name}, ${def.name} üzerine ${label} dikti (-${fmtMoney(def.houseCost)})${onDebt ? ' (Borçla)' : ''}!`);
          pushPopup('🏗️ İNŞAAT TAMAMLANDI!', `${p.name}, ${def.name} üzerine ${label} dikti!`, 'gold', `-${fmtMoney(def.houseCost)}`, 'neg');
          triggerSfx('coin');
          broadcastState();
        }
        return;
      }

      if (cmd === 'sell' && typeof arg === 'number') {
        const def = BOARD_DEF[arg];
        const st = state.tiles[arg];
        if (def && st.owner === p.id) {
          const refund = Math.floor(def.price * 0.5) + (st.houses * Math.floor((def.houseCost || 0) * 0.5));
          p.money += refund;
          st.owner = null;
          st.houses = 0;
          pushLog(`💵 ${p.name}, ${def.name} tapusunu bankaya sattı (+${fmtMoney(refund)}).`);
          pushPopup('💵 TAPU SATILDI', `${p.name}, ${def.name} mülkünü bankaya sattı.`, 'chance', `+${fmtMoney(refund)}`, 'pos');
          triggerSfx('coin');
          checkGameOutcomes();
          broadcastState();
        }
        return;
      }

      if (cmd === 'end' && state.phase === 'end') {
        finishTurnWithDebtInterest(p);
        broadcastState();
      }
    }

    function dispatchCmd(cmd, arg) {
      if (state.status !== 'playing' || isAnimating) return;
      if (isHost) executeHostCmd(EXTRA_CLIENT_ID, cmd, arg);
      else if (state.matchId) sendEmlak({ action: 'cmd', matchId: state.matchId, id: EXTRA_CLIENT_ID, cmd, arg });
    }

    function scheduleBotIfNeeded() {
      clearBotTimer();
      if (!isHost || !running || isAnimating || state.status !== 'playing') return;
      const p = currentPlayer();
      if (!p || !p.isBot || p.bankrupt) return;

      botTimer = setTimeout(() => {
        if (!isHost || !running || isAnimating || state.status !== 'playing') return;
        const cur = currentPlayer();
        if (!cur || cur.id !== p.id) return;

        const botDebtComfort = -Math.min(3500, Math.round(state.debtLimit * 0.35));

        if (state.phase === 'roll') {
          if (cur.jailTurns > 0 && cur.money > -1500 && canSpend(cur, 50)) executeHostCmd(cur.id, 'pay_bail');
          else executeHostCmd(cur.id, 'roll');
        } else if (state.phase === 'buy') {
          const def = BOARD_DEF[cur.pos];
          if (canSpend(cur, def.price) && (cur.money - def.price >= botDebtComfort)) executeHostCmd(cur.id, 'buy');
          else executeHostCmd(cur.id, 'pass');
        } else if (state.phase === 'end') {
          if (cur.money < -state.debtLimit * 0.72) {
            const owned = state.tiles.find(t => t.owner === cur.id);
            if (owned) { executeHostCmd(cur.id, 'sell', owned.idx); return; }
          }
          const upgradable = state.tiles.find(t => {
            const d = BOARD_DEF[t.idx];
            return d.type === 'prop' && t.owner === cur.id && ownsFullGroup(cur.id, d.group) && t.houses < 4 && canSpend(cur, d.houseCost) && (cur.money - d.houseCost >= botDebtComfort);
          });
          if (upgradable) executeHostCmd(cur.id, 'build', upgradable.idx);
          else if (state.canRollAgain) executeHostCmd(cur.id, 'roll');
          else executeHostCmd(cur.id, 'end');
        }
      }, 650);
    }

    emlakRemoteHandler = (payload, senderName) => {
      if (payload.action === 'who') {
        if (payload.id) lobby.set(payload.id, { id: payload.id, name: payload.name || senderName, pawn: payload.pawn || 'pawn', lastSeen: Date.now() });
        sendEmlak({ action: 'presence', id: EXTRA_CLIENT_ID, name: getMyName(), pawn: myPawnType });
        if (isHost && state.status !== 'lobby') sendEmlak({ action: 'state', state });
        renderAll();
      } else if (payload.action === 'presence') {
        if (payload.id) lobby.set(payload.id, { id: payload.id, name: payload.name || senderName, pawn: payload.pawn || 'pawn', lastSeen: Date.now() });
        renderAll();
      } else if (payload.action === 'leave') {
        if (payload.id) lobby.delete(payload.id);
        renderAll();
      } else if (payload.action === 'abort') {
        if (payload.matchId === currentMatchId && !isHost) {
          clearAnimTimers();
          clearPopupTimers();
          closeMoneyChartModal();
          state.status = 'lobby';
          pushLog('⚠️ Masa kurucusu ayrıldı. Yeni oyun başlatabilirsiniz.');
          renderAll();
        }
      } else if (payload.action === 'cmd') {
        if (isHost && payload.matchId === currentMatchId && payload.id) {
          executeHostCmd(payload.id, payload.cmd, payload.arg);
        }
      } else if (payload.action === 'state' && payload.state) {
        if (payload.state.hostId !== EXTRA_CLIENT_ID) {
          clearBotTimer();
          isHost = false;
          if (currentMatchId !== payload.state.matchId) {
            autoOpenedChartMatchId = null;
            closeMoneyChartModal();
          }
          currentMatchId = payload.state.matchId;
          state = payload.state;
          handleStateArrival();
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
      const isMyTurn = curP && curP.id === EXTRA_CLIENT_ID && !isAnimating;

      if (def.type !== 'prop' && def.type !== 'station' && def.type !== 'util') {
        box.innerHTML = `
          <div style="font-weight:700; color:#fde047; margin-bottom:4px;">${def.icon || ''} ${def.name}</div>
          <div>${def.desc || (def.amount ? `Bu kareye gelen ${fmtMoney(def.amount)} vergi öder.` : '')}</div>
        `;
        return;
      }

      const grp = GROUPS[def.group];
      const fullSet = st.owner ? ownsFullGroup(st.owner, def.group) : false;
      const canBuild = isMyTurn && def.type === 'prop' && st.owner === EXTRA_CLIENT_ID && fullSet && st.houses < 4 && canSpend(curP, def.houseCost);
      const buildOnDebt = canBuild && curP.money < def.houseCost;
      const canSell = isMyTurn && st.owner === EXTRA_CLIENT_ID;

      let rentDisplay = '';
      if (def.type === 'util') rentDisplay = 'Zar × 5₺ (2 kurum: ×12₺)';
      else if (def.type === 'station') rentDisplay = st.owner ? `${fmtMoney(calcRent(selectedTile))} (25/50/100/200₺)` : '25 / 50 / 100 / 200₺';
      else rentDisplay = fmtMoney(st.owner ? calcRent(selectedTile) : def.rent);

      const housesText = def.type === 'prop'
        ? (st.houses === 4 ? '🏨 Otel (Maks)' : (st.houses > 0 ? '🏠'.repeat(st.houses) : 'Ev yok'))
        : (def.type === 'station' ? 'Tren Garı (4 gar = 200₺)' : 'Kamu Kurumu');

      const neededCount = def.type === 'prop' ? getGroupCount(def.group) : 0;

      box.innerHTML = `
        <div style="display:flex; align-items:center; gap:6px; margin-bottom:5px;">
          <span style="width:12px; height:12px; border-radius:3px; background:${grp.color}; display:inline-block;"></span>
          <b style="color:#f8fafc; font-size:13px;">${def.name}</b>
          <span style="font-size:10px; color:#94a3b8;">(${grp.name})</span>
        </div>
        <div>💰 Fiyat: <b>${fmtMoney(def.price)}</b> • 🧾 Kira: <b style="color:#34d399;">${rentDisplay}</b></div>
        <div>👤 Sahibi: <b style="color:${owner ? owner.color : '#94a3b8'};">${owner ? esc(owner.name) : 'Banka (Satılık)'}</b></div>
        <div>🏗️ Yapı: <b>${housesText}</b></div>
        ${def.type === 'prop' ? `<div style="font-size:10.5px; color:#94a3b8;">Ev ücreti: ${fmtMoney(def.houseCost)} (Aynı renkten ${neededCount} tapuyu toplayınca açılır!)</div>` : ''}
        <div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;">
          ${canBuild ? `<button style="background:${buildOnDebt ? '#d97706' : '#059669'}; padding:5px 9px; font-size:11px; flex:1;" id="btnEmBuild">🏗️ ${st.houses === 3 ? 'Otel Dik' : 'Ev Kur'} (${fmtMoney(def.houseCost)}${buildOnDebt ? ' • Borçla' : ''})</button>` : ''}
          ${canSell ? `<button style="background:#b91c1c; padding:5px 9px; font-size:11px;" id="btnEmSell">💵 Sat</button>` : ''}
        </div>
      `;

      const bBtn = document.getElementById('btnEmBuild');
      if (bBtn) bBtn.onclick = () => dispatchCmd('build', selectedTile);
      const sBtn = document.getElementById('btnEmSell');
      if (sBtn) sBtn.onclick = () => dispatchCmd('sell', selectedTile);
    }

    function buildActionHtml(curP, isMyTurn) {
      if (state.status === 'lobby') {
        return `<div style="font-size:12.5px; color:#cbd5e1; text-align:center;">Ayarları seçip <b>Online Başlat</b> veya <b>Botlarla Başlat</b> butonuna bas!</div>`;
      }
      if (state.status === 'finished') {
        return `
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; justify-content:center;">
            <div style="font-size:16px; font-weight:800; color:#fde047;">👑 KAZANAN: ${esc(state.winnerName || '-')}!</div>
            <button style="background:linear-gradient(135deg,#d97706,#eab308); color:#0f172a; font-weight:800;" id="actShowChart">📊 Oyun Sonu Para Grafiğini Aç</button>
          </div>
        `;
      }
      if (isAnimating) {
        return `<div style="font-size:13px; color:#fde047; text-align:center;">🎲 <b>${esc(curP ? curP.name : '')}</b> zar atıyor ve ilerliyor...</div>`;
      }
      if (!isMyTurn) {
        return `<div style="font-size:13px; color:#94a3b8; text-align:center;">⏳ <b>${esc(curP ? curP.name : '')}</b> hamlesini yapıyor...</div>`;
      }
      if (state.phase === 'roll') {
        if (curP.jailTurns > 0) {
          const bailAllowed = canSpend(curP, 50);
          const bailDebt = curP.money < 50;
          return `
            <button style="background:#2563eb;" id="actRoll">🎲 Çift Zar Dene</button>
            ${bailAllowed ? `<button style="background:#d97706;" id="actBail">🔓 50₺ Kefalet Öde${bailDebt ? ' (Borçla)' : ''}</button>` : ''}
          `;
        }
        return `<button style="background:#059669;" id="actRoll">🎲 Zar At</button>`;
      }
      if (state.phase === 'buy') {
        const d = BOARD_DEF[curP.pos];
        const canBuy = canSpend(curP, d.price);
        const onDebt = curP.money < d.price;
        const buyBg = !canBuy ? '#475569' : (onDebt ? '#d97706' : '#059669');
        const buyLabel = !canBuy
          ? `🚫 ${d.name} (Borç Limiti Aşılır)`
          : `🏠 ${d.name} Al (${fmtMoney(d.price)}${onDebt ? ' • Borçla' : ''})`;
        return `
          <button style="background:${buyBg};" id="actBuy" ${canBuy ? '' : 'disabled'}>${buyLabel}</button>
          <button style="background:#475569;" id="actPass">⏭️ Pas Geç</button>
        `;
      }
      if (state.phase === 'end') {
        const endWarn = curP.money < 0 ? ` (Faiz -%${state.interestRate})` : '';
        return state.canRollAgain
          ? `<button style="background:#2563eb;" id="actRoll">🎲 Çift Attın! Tekrar Zar At</button>`
          : `<button style="background:${curP.money < 0 ? '#dc2626' : '#d97706'};" id="actEnd">✅ Sırayı Bitir${endWarn}</button>`;
      }
      return '';
    }

    function bindActionButtons() {
      const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };
      bind('actRoll', () => dispatchCmd('roll'));
      bind('actBail', () => dispatchCmd('pay_bail'));
      bind('actBuy', () => dispatchCmd('buy'));
      bind('actPass', () => dispatchCmd('pass'));
      bind('actEnd', () => dispatchCmd('end'));
      bind('actShowChart', () => openMoneyChartModal());
    }

    function renderAll() {
      pruneLobby();
      const boardEl = document.getElementById('emBoard');
      const panel3DEl = document.getElementById('em3dPanel');
      const stageEl = document.getElementById('emBoardStage');
      const playersEl = document.getElementById('emPlayersList');
      const lobbyInfo = document.getElementById('emLobbyInfo');
      if (!boardEl || !playersEl) return;

      const is3DActive = !!(use3D && emlak3D);
      if (stageEl) stageEl.classList.toggle('emlak-3d-on', is3DActive);

      lobbyInfo.textContent = state.status === 'lobby'
        ? `${lobby.size} kişi lobide`
        : `${state.players.filter(p => !p.bankrupt).length}/${state.players.length} aktif`;

      if (state.status === 'lobby') {
        playersEl.innerHTML = Array.from(lobby.values()).map((p, i) => `
          <div class="em-player-row">
            <div style="display:flex; align-items:center; justify-content:space-between;">
              <div style="display:flex; align-items:center; gap:6px; min-width:0;">
                <span class="snake-dot" style="background:${P_COLORS[i % P_COLORS.length]};"></span>
                <span>${getPawnIcon(p.pawn)}</span>
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(p.name)}${p.id === EXTRA_CLIENT_ID ? ' (Sen)' : ''}</span>
              </div>
              <span style="color:#34d399; font-size:11px;">Hazır</span>
            </div>
          </div>
        `).join('');
      } else {
        playersEl.innerHTML = state.players.map((p, i) => {
          const nextPass = getNextPassReward(p);
          return `
            <div class="em-player-row ${state.status === 'playing' && i === state.turnIdx ? 'active-turn' : ''} ${p.bankrupt ? 'bankrupt' : ''}">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
                <div style="display:flex; align-items:center; gap:5px; min-width:0;">
                  <span class="snake-dot" style="background:${p.color};"></span>
                  <span>${getPawnIcon(p.pawn)}</span>
                  <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:108px;">
                    ${esc(p.name)}${p.jailTurns > 0 ? ' 🚓' : ''}
                  </span>
                </div>
                <b style="color:${p.money < 0 ? '#f87171' : '#fde047'}; white-space:nowrap;">${p.bankrupt ? 'İFLAS' : fmtMoney(p.money)}</b>
              </div>
              ${!p.bankrupt && p.money < 0 ? `
                <div class="em-debt-tag">
                  <span>📉 Borç: <b>${fmtMoney(-p.money)}</b></span>
                  <span>Limit: 10K₺</span>
                </div>
              ` : ''}
              ${!p.bankrupt ? `
                <div class="em-pass-tag">
                  <span>🏁 Geçiş: ${p.passCount || 0}</span>
                  <span>Sonraki: +${fmtMoney(nextPass)}</span>
                </div>
              ` : ''}
            </div>
          `;
        }).join('');
      }

      const curP = state.status === 'playing' ? currentPlayer() : null;
      const isMyTurn = curP && curP.id === EXTRA_CLIENT_ID;
      const actionHtml = buildActionHtml(curP, isMyTurn);
      const readoutText = isDiceRolling
        ? '🎲 Zarlar atılıyor...'
        : `🎲 ${visualDice[0]} + ${visualDice[1]} = ${visualDice[0] + visualDice[1]}${visualDice[0] === visualDice[1] && state.status === 'playing' ? ' (ÇİFT!)' : ''}`;

      if (is3DActive) {
        boardEl.style.display = 'none';
        boardEl.innerHTML = '';
        if (panel3DEl) panel3DEl.style.display = 'flex';

        const hudEl = document.getElementById('em3dTurnHud');
        if (hudEl) {
          hudEl.innerHTML = `
            <span style="color:${curP ? curP.color : '#60a5fa'};">
              ${state.status === 'playing' ? `🎯 Sıra: ${getPawnIcon(curP.pawn)} ${esc(curP.name)}` : '🏙️ EMLAK KRALI 3D'}
            </span>
            <span style="color:#f87171; font-size:11px;">📉 %${state.interestRate}</span>
            <span style="color:#34d399; font-size:11px;">📈 +%${state.passGrowthRate}</span>
            <span style="color:#93c5fd; font-size:11px;">🏦 %${state.passiveRate}</span>
            <span style="color:#c084fc; font-size:11px;">🃏 %${state.cardRate}</span>
            <span style="color:#fde047; font-size:11px;">🅿️ ${fmtMoney(state.parkPot)}</span>
          `;
        }
        const diceReadEl = document.getElementById('em3dDiceReadout');
        if (diceReadEl) diceReadEl.textContent = readoutText;

        const actBox = document.getElementById('em3dActions');
        if (actBox) actBox.innerHTML = actionHtml;

        const logBox = document.getElementById('em3dLog');
        if (logBox) logBox.innerHTML = state.log.map(line => `<div>${esc(line)}</div>`).join('');

        bindActionButtons();
        emlak3D.syncState(state, visualPos, selectedTile, glowTileIdx);
      } else {
        if (panel3DEl) panel3DEl.style.display = 'none';
        boardEl.style.display = 'grid';
        boardEl.innerHTML = '';

        BOARD_DEF.forEach(def => {
          const st = state.tiles[def.idx];
          const pos = tileGridPos(def.idx);
          const isCorner = (def.idx % 10 === 0);
          const owner = st.owner ? state.players.find(p => p.id === st.owner) : null;
          const canUp = isMyTurn && !isAnimating && def.type === 'prop' && st.owner === EXTRA_CLIENT_ID && ownsFullGroup(EXTRA_CLIENT_ID, def.group) && st.houses < 4 && canSpend(curP, def.houseCost);

          const tile = document.createElement('div');
          tile.dataset.idx = String(def.idx);
          tile.className = 'em-tile' +
            (isCorner ? ' corner' : '') +
            (selectedTile === def.idx ? ' selected' : '') +
            (canUp ? ' upgradable' : '') +
            (glowTileIdx === def.idx ? ' step-glow' : '');
          tile.style.gridRow = pos.row;
          tile.style.gridColumn = pos.col;
          tile.onclick = () => { selectedTile = def.idx; renderAll(); };

          const barColor = def.group ? GROUPS[def.group].color : (isCorner ? '#1d4ed8' : '#334155');
          const houseBadge = st.houses === 4 ? '🏨' : (st.houses > 0 ? `🏠×${st.houses}` : '');
          const subText = def.price ? `${def.price}₺` : (def.amount ? `-${def.amount}₺` : '');

          const tokensHere = state.players
            .filter(p => !p.bankrupt && ((visualPos[p.id] !== undefined ? visualPos[p.id] : p.pos) === def.idx))
            .map(p => `<span class="em-token ${hoppingPlayerId === p.id ? 'hopping' : ''}" style="background:${p.color};" title="${esc(p.name)}"></span>`)
            .join('');

          tile.innerHTML = `
            <div class="em-bar" style="background:${barColor};">${houseBadge}</div>
            ${owner ? `<span class="em-owner-dot" style="background:${owner.color};" title="Sahibi: ${esc(owner.name)}"></span>` : ''}
            <div class="em-tile-body">
              ${def.icon ? `<div style="font-size:13px; line-height:1;">${def.icon}</div>` : ''}
              <div class="em-name">${def.name}</div>
              ${subText ? `<div class="em-price">${subText}</div>` : ''}
            </div>
            <div class="em-tokens">${tokensHere}</div>
          `;
          boardEl.appendChild(tile);
        });

        const center = document.createElement('div');
        center.className = 'em-center';

        const d1Face = DICE_FACES[(visualDice[0] || 1) - 1] || '⚀';
        const d2Face = DICE_FACES[(visualDice[1] || 1) - 1] || '⚀';
        const dieCls = isDiceRolling ? 'rolling' : 'landed';

        center.innerHTML = `
          <div class="em-center-top">
            <div style="font-size:14px; font-weight:700; color:${curP ? curP.color : '#60a5fa'};">
              ${state.status === 'playing' ? `🎯 Sıra: ${getPawnIcon(curP.pawn)} ${esc(curP.name)}` : '🏙️ EMLAK KRALI (2D)'}
            </div>
            <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
              <span style="font-size:10.5px; background:#1e293b; padding:3px 7px; border-radius:10px; color:#f87171;">📉 %${state.interestRate}</span>
              <span style="font-size:10.5px; background:#1e293b; padding:3px 7px; border-radius:10px; color:#34d399;">📈 +%${state.passGrowthRate}</span>
              <span style="font-size:10.5px; background:#1e293b; padding:3px 7px; border-radius:10px; color:#93c5fd;">🏦 %${state.passiveRate}</span>
              <span style="font-size:10.5px; background:#1e293b; padding:3px 7px; border-radius:10px; color:#c084fc;">🃏 %${state.cardRate}</span>
              <span style="font-size:10.5px; background:#1e293b; padding:3px 7px; border-radius:10px; color:#fde047;">🅿️ ${fmtMoney(state.parkPot)}</span>
            </div>
          </div>

          <div class="em-dice-wrap">
            <div class="em-dice-row" id="emDiceRow">
              <div class="em-die ${dieCls}" id="emDie1">${d1Face}</div>
              <div style="font-size:20px; font-weight:800; color:#94a3b8;">+</div>
              <div class="em-die ${dieCls}" id="emDie2">${d2Face}</div>
            </div>
          </div>

          <div class="em-actions">${actionHtml}</div>

          <div class="em-log">
            ${state.log.map(line => `<div>${esc(line)}</div>`).join('')}
          </div>
        `;
        boardEl.appendChild(center);
        bindActionButtons();
      }

      renderInspector();
    }

    // Kamera butonları
    const isoBtn = document.getElementById('emCamIsoBtn');
    if (isoBtn && emlak3D) isoBtn.onclick = () => emlak3D.resetCamera();
    const topBtn = document.getElementById('emCamTopBtn');
    if (topBtn && emlak3D) topBtn.onclick = () => emlak3D.setTopView();

    // Grafik modalı fare etkileşimi ve kapatma
    const chartModal = document.getElementById('emChartModal');
    const chartCanvas = document.getElementById('emChartCanvas');
    const chartCloseBtn = document.getElementById('emChartCloseBtn');
    if (chartCloseBtn) chartCloseBtn.onclick = closeMoneyChartModal;
    if (chartModal) {
      chartModal.onclick = (e) => { if (e.target === chartModal) closeMoneyChartModal(); };
    }
    if (chartCanvas) {
      chartCanvas.addEventListener('mousemove', (e) => {
        const hist = state.moneyHistory || [];
        if (hist.length < 2) return;
        const rect = chartCanvas.getBoundingClientRect();
        const mx = (e.clientX - rect.left) * (chartCanvas.width / rect.width);
        const padLeft = 78, padRight = 24;
        const plotW = chartCanvas.width - padLeft - padRight;
        const ratio = Math.min(1, Math.max(0, (mx - padLeft) / plotW));
        drawMoneyChart(Math.round(ratio * (hist.length - 1)));
      });
      chartCanvas.addEventListener('mouseleave', () => drawMoneyChart(-1));
    }

    const pawnSel = document.getElementById('emPawnSelect');
    if (pawnSel) {
      pawnSel.onchange = () => {
        myPawnType = pawnSel.value;
        localStorage.setItem('bizimses_emlak_pawn', myPawnType);
        lobby.set(EXTRA_CLIENT_ID, { id: EXTRA_CLIENT_ID, name: getMyName(), pawn: myPawnType, lastSeen: Date.now() });
        sendEmlak({ action: 'presence', id: EXTRA_CLIENT_ID, name: getMyName(), pawn: myPawnType });
        if (state.status === 'lobby') renderAll();
      };
    }

    const toggle3DBtn = document.getElementById('em3dToggleBtn');
    if (toggle3DBtn && emlak3D) {
      toggle3DBtn.onclick = () => {
        use3D = !use3D;
        localStorage.setItem('bizimses_emlak_3d', use3D ? 'on' : 'off');
        toggle3DBtn.textContent = use3D ? '🧊 3D İzometrik' : '🧊 2D Mod';
        toggle3DBtn.classList.toggle('off', !use3D);
        emlak3D.setEnabled(use3D);
        renderAll();
      };
    }

    sendEmlak({ action: 'who', id: EXTRA_CLIENT_ID, name: getMyName(), pawn: myPawnType });
    const presenceTimer = setInterval(() => {
      sendEmlak({ action: 'presence', id: EXTRA_CLIENT_ID, name: getMyName(), pawn: myPawnType });
      if (state.status === 'lobby') renderAll();
    }, 3000);

    document.getElementById('emStartOnlineBtn').onclick = () => startMatchAsHost(false);
    document.getElementById('emStartBotBtn').onclick = () => startMatchAsHost(true);
    renderAll();

    extraCleanup = () => {
      running = false;
      clearBotTimer();
      clearAnimTimers();
      clearPopupTimers();
      closeMoneyChartModal();
      clearInterval(presenceTimer);
      if (emlak3D) {
        emlak3D.destroy();
        emlak3D = null;
      }
      if (isHost && state.status === 'playing') {
        sendEmlak({ action: 'abort', matchId: currentMatchId });
      }
      sendEmlak({ action: 'leave', id: EXTRA_CLIENT_ID });
    };
  }
})();
