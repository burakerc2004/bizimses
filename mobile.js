(function () {
  const IS_ELECTRON = /electron/i.test(navigator.userAgent || '');
  const isMobileViewport = () => window.innerWidth <= 900;

  // PWA Service Worker kaydı (Sadece mobil/web tarayıcılarda, Electron'da değil)
  if (!IS_ELECTRON && 'serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Telefonda ilk açılışta Emlak Kralı kasmaması için varsayılan 2D olsun (istenirse 3D açılabilir)
  if (isMobileViewport() && localStorage.getItem('bizimses_emlak_3d') === null) {
    localStorage.setItem('bizimses_emlak_3d', 'off');
  }

  // === MOBİL CSS ===
  if (!document.getElementById('bizimses-mobile-css')) {
    const st = document.createElement('style');
    st.id = 'bizimses-mobile-css';
    st.textContent = `
      /* MASAÜSTÜNDE GİZLİ MOBİL ELEMANLAR */
      #mobNavBar, #mobQuickMute, .mob-touch-pad, .mob-ms-bar, .mob-em-zoom-bar {
        display: none;
      }

      @media (max-width: 900px) {
        html, body {
          height: 100dvh;
          height: 100vh;
          overflow: hidden;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }
        @supports (height: 100dvh) {
          html, body, #appScreen { height: 100dvh !important; }
        }

        /* GİRİŞ EKRANI */
        #loginScreen {
          width: calc(100vw - 24px) !important;
          max-width: 390px;
          padding: 20px 18px !important;
          max-height: 92dvh;
          overflow-y: auto;
        }

        /* ANA EKRAN — ALT MENÜYE YER AÇ */
        #appScreen {
          flex-direction: column !important;
          padding-bottom: calc(58px + env(safe-area-inset-bottom, 0px));
        }

        /* SEKME GÖRÜNÜRLÜĞÜ */
        body.mob-mode .sidebar,
        body.mob-mode .main-area,
        body.mob-mode .room-chat-panel {
          display: none !important;
          width: 100% !important;
          max-width: 100% !important;
          height: 100% !important;
          border: none !important;
        }
        body.mob-mode.mob-tab-rooms .sidebar { display: flex !important; padding: 14px 14px 18px; }
        body.mob-mode.mob-tab-voice .main-area,
        body.mob-mode.mob-tab-games .main-area,
        body.mob-mode.mob-tab-party .main-area {
          display: flex !important;
          padding: 10px 10px 6px !important;
        }
        body.mob-mode.mob-tab-chat .room-chat-panel {
          display: flex !important;
        }
        body.mob-mode.mob-tab-chat .room-chat-panel.collapsed .rc-body,
        body.mob-mode.mob-tab-chat .room-chat-panel.collapsed .rc-form,
        body.mob-mode.mob-tab-chat .room-chat-panel.collapsed .rc-typing,
        body.mob-mode.mob-tab-chat .room-chat-panel.collapsed .rc-title-wrap {
          display: flex !important;
        }
        body.mob-mode .sidebar .nav-tabs { display: none !important; }
        body.mob-mode .sidebar .hint { display: none !important; }
        body.mob-mode .room-chat-panel #rcToggleBtn { display: none !important; }

        /* ÜST BAR */
        .top-bar {
          padding-bottom: 8px !important;
          margin-bottom: 8px !important;
          gap: 6px !important;
        }
        .room-title {
          font-size: 15px !important;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 44vw;
        }
        .status-badge {
          font-size: 10.5px !important;
          padding: 3px 7px !important;
        }
        .btn-refresh-conn {
          padding: 5px 8px !important;
          font-size: 11px !important;
        }
        #mobQuickMute {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #334155;
          border: 1px solid #475569;
          padding: 5px 9px;
          font-size: 13px;
          border-radius: 16px;
        }
        #mobQuickMute.muted { background: #dc2626; border-color: #f87171; }

        /* MOBİL ALT NAVİGASYON BARI */
        #mobNavBar {
          display: flex !important;
          position: fixed;
          left: 0; right: 0; bottom: 0;
          height: calc(58px + env(safe-area-inset-bottom, 0px));
          padding-bottom: env(safe-area-inset-bottom, 0px);
          background: rgba(15, 23, 42, 0.98);
          border-top: 1px solid #334155;
          z-index: 160;
          align-items: stretch;
          justify-content: space-around;
        }
        .mob-nav-btn {
          flex: 1;
          background: transparent;
          border: none;
          border-radius: 0;
          color: #94a3b8;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          padding: 4px 2px;
          font-size: 10px;
          font-weight: 700;
          position: relative;
        }
        .mob-nav-btn .m-ic { font-size: 18px; line-height: 1; }
        .mob-nav-btn.active {
          color: #60a5fa;
          background: rgba(37, 99, 235, 0.14);
        }
        .mob-nav-btn.active::before {
          content: '';
          position: absolute;
          top: 0; left: 16%; right: 16%;
          height: 3px;
          background: #3b82f6;
          border-radius: 0 0 4px 4px;
        }
        .mob-badge {
          position: absolute;
          top: 4px;
          right: calc(50% - 20px);
          background: #ef4444;
          color: #fff;
          font-size: 9.5px;
          font-weight: 800;
          min-width: 16px;
          height: 16px;
          padding: 0 4px;
          border-radius: 10px;
          display: none;
          align-items: center;
          justify-content: center;
        }
        .mob-badge.show { display: flex; }

        /* SES & YAYIN */
        .video-grid { grid-template-columns: 1fr !important; }
        .user-item { padding: 10px 11px !important; }
        .vol-slider { width: 84px !important; }

        /* SOUNDBOARD ÇEKMECESİ */
        #sbDrawer {
          left: 10px !important;
          right: 10px !important;
          top: 54px !important;
          width: auto !important;
          max-height: 70dvh;
          overflow-y: auto;
        }

        /* OYUNLAR GENEL */
        .games-banner { padding: 12px 14px !important; }
        .games-banner h3 { font-size: 15px !important; }
        .games-grid { grid-template-columns: 1fr !important; gap: 10px !important; }
        .game-topbar { padding: 8px 10px !important; gap: 6px !important; }
        .game-stage { padding: 10px 8px !important; }
        .game-canvas { width: 100% !important; height: auto !important; touch-action: none; }
        .game-side-panel, .em-side, .wh-panel { width: 100% !important; }
        .game-controls-hint { font-size: 11px !important; }

        /* TOMBALA */
        .tombala-card { padding: 7px !important; }
        .tombala-grid { gap: 3px !important; }
        .t-cell { height: 38px !important; font-size: 13px !important; border-radius: 4px !important; }
        .stone-ball { width: 52px !important; height: 52px !important; font-size: 22px !important; }

        /* ÇARK & WATCH PARTY */
        #whCanvas { width: 100% !important; max-width: 320px; height: auto !important; }
        .wh-winner { min-width: 0 !important; width: 100%; font-size: 13px !important; }
        .wp-bar input { min-width: 0 !important; }

        /* EMLAK KRALI MOBİL */
        .em-settings-bar { padding: 6px !important; gap: 5px !important; }
        .em-setting-chip { font-size: 10.5px !important; padding: 2px 6px !important; }
        .em-setting-chip input { width: 46px !important; font-size: 11px !important; }
        .em-setting-chip.pct input { width: 38px !important; }
        #emPopupStack { width: 92% !important; top: 44px !important; }
        .em-chart-box { padding: 12px !important; }
        .em-chart-canvas { height: 230px !important; }

        .mob-em-zoom-bar {
          display: flex !important;
          width: 100%;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          background: #1e293b;
          border: 1px solid #334155;
          border-radius: 8px;
          padding: 6px 10px;
          font-size: 11.5px;
          color: #cbd5e1;
        }

        /* MAYIN TARLASI KAZ / BAYRAK MOD BARI */
        .mob-ms-bar {
          display: flex !important;
          gap: 8px;
          margin-bottom: 10px;
          width: 100%;
          justify-content: center;
        }
        .mob-ms-btn {
          flex: 1;
          max-width: 170px;
          padding: 9px 10px;
          border-radius: 9px;
          background: #1e293b;
          border: 2px solid #475569;
          color: #cbd5e1;
          font-size: 13px;
          font-weight: 700;
        }
        .mob-ms-btn.active-dig {
          background: #2563eb; border-color: #60a5fa; color: #fff;
        }
        .mob-ms-btn.active-flag {
          background: #dc2626; border-color: #fca5a5; color: #fff;
        }

        /* DOKUNMATİK OYUN KONTROL PEDLERİ */
        .mob-touch-pad {
          display: flex !important;
          width: 100%;
          justify-content: center;
          align-items: center;
          margin-top: 10px;
          gap: 8px;
          user-select: none;
          touch-action: none;
        }
        .mob-dpad {
          display: grid;
          grid-template-columns: repeat(3, 62px);
          grid-template-rows: repeat(2, 54px);
          gap: 7px;
        }
        .mob-pad-btn {
          background: #1e293b;
          border: 2px solid #475569;
          color: #f8fafc;
          border-radius: 12px;
          font-size: 22px;
          font-weight: 900;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          touch-action: none;
        }
        .mob-pad-btn:active, .mob-pad-btn.pressed {
          background: #2563eb;
          border-color: #93c5fd;
          transform: scale(0.94);
        }
        .mob-lr-wrap {
          display: flex;
          width: 100%;
          gap: 10px;
        }
        .mob-lr-btn {
          flex: 1;
          height: 58px;
          font-size: 17px;
        }
        .mob-rhythm-wrap {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          width: 100%;
          max-width: 420px;
        }
        .mob-rhythm-btn {
          height: 68px;
          border-radius: 12px;
          font-size: 26px;
          font-weight: 900;
          color: #0f172a;
          border: 2px solid rgba(255,255,255,0.45);
          touch-action: none;
        }
        .mob-rhythm-btn:active {
          transform: scale(0.93);
          filter: brightness(1.22);
        }
      }
    `;
    document.head.appendChild(st);
  }

  // === EKRAN UYANIK TUTMA (WAKE LOCK) & MOBİL SES AÇMA ===
  let wakeLockObj = null;
  async function requestWakeLock() {
    if (!('wakeLock' in navigator) || !isMobileViewport()) return;
    try {
      wakeLockObj = await navigator.wakeLock.request('screen');
      wakeLockObj.addEventListener('release', () => { wakeLockObj = null; });
    } catch (e) {}
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      const app = document.getElementById('appScreen');
      if (app && app.style.display !== 'none') requestWakeLock();
    }
  });

  // Mobil tarayıcılarda ekran paylaşımı butonunu gizle (PC yayınları yine izlenebilir)
  if (!IS_ELECTRON) {
    const screenBtn = document.getElementById('screenBtn');
    if (screenBtn && isMobileViewport()) {
      screenBtn.style.display = 'none';
    }
  }

  // === MOBİL ALT MENÜ & SEKME YÖNETİMİ ===
  let activeMobTab = 'voice';

  function applyMobClasses() {
    const mob = isMobileViewport();
    document.body.classList.toggle('mob-mode', mob);
    ['rooms', 'voice', 'chat', 'games', 'party'].forEach(t => {
      document.body.classList.toggle(`mob-tab-${t}`, mob && activeMobTab === t);
    });
    document.querySelectorAll('.mob-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mobTab === activeMobTab);
    });
  }

  function setMobTab(tab) {
    activeMobTab = tab;
    if (tab === 'voice' && typeof window.switchMainTab === 'function') {
      window.switchMainTab('voice');
    } else if (tab === 'games' && typeof window.switchMainTab === 'function') {
      window.switchMainTab('games');
    } else if (tab === 'party' && typeof window.switchMainTab === 'function') {
      window.switchMainTab('party');
    } else if (tab === 'chat') {
      const panel = document.getElementById('roomChatPanel');
      const toggleBtn = document.getElementById('rcToggleBtn');
      if (panel && panel.classList.contains('collapsed') && toggleBtn) {
        toggleBtn.click();
      }
      setTimeout(() => {
        const body = document.getElementById('rcBody');
        if (body) body.scrollTop = body.scrollHeight;
      }, 60);
    }
    applyMobClasses();
    syncMobUnreadBadge();
  }

  function syncMobUnreadBadge() {
    const src = document.getElementById('rcUnreadBadge');
    const dst = document.getElementById('mobChatBadge');
    if (!src || !dst) return;
    if (activeMobTab === 'chat') {
      dst.classList.remove('show');
      return;
    }
    const show = src.classList.contains('show') && Number(src.textContent) > 0;
    dst.textContent = src.textContent;
    dst.classList.toggle('show', show);
  }

  function syncQuickMuteUI() {
    const qBtn = document.getElementById('mobQuickMute');
    const mBtn = document.getElementById('muteBtn');
    if (!qBtn || !mBtn) return;
    const muted = mBtn.classList.contains('active');
    qBtn.classList.toggle('muted', muted);
    qBtn.textContent = muted ? '🔇' : '🎙️';
  }

  function initMobileShell() {
    const appScreen = document.getElementById('appScreen');
    if (appScreen && !document.getElementById('mobNavBar')) {
      const nav = document.createElement('nav');
      nav.id = 'mobNavBar';
      nav.innerHTML = `
        <button class="mob-nav-btn" data-mob-tab="rooms"><span class="m-ic">🔊</span><span>Odalar</span></button>
        <button class="mob-nav-btn active" data-mob-tab="voice"><span class="m-ic">🎙️</span><span>Ses</span></button>
        <button class="mob-nav-btn" data-mob-tab="chat"><span class="m-ic">💬</span><span>Sohbet</span><span class="mob-badge" id="mobChatBadge">0</span></button>
        <button class="mob-nav-btn" data-mob-tab="games"><span class="m-ic">🎮</span><span>Oyunlar</span></button>
        <button class="mob-nav-btn" data-mob-tab="party"><span class="m-ic">🎉</span><span>Parti</span></button>
      `;
      nav.querySelectorAll('.mob-nav-btn').forEach(btn => {
        btn.onclick = () => setMobTab(btn.dataset.mobTab);
      });
      appScreen.appendChild(nav);
    }

    const topRight = document.querySelector('.top-right-tools');
    if (topRight && !document.getElementById('mobQuickMute')) {
      const qm = document.createElement('button');
      qm.id = 'mobQuickMute';
      qm.textContent = '🎙️';
      qm.title = 'Mikrofonu Aç / Kapat';
      qm.onclick = () => {
        if (typeof window.toggleMute === 'function') window.toggleMute();
        syncQuickMuteUI();
      };
      topRight.insertBefore(qm, topRight.firstChild);
    }

    // Bağlanınca Wake Lock başlat
    const joinBtn = document.getElementById('joinBtn');
    if (joinBtn) {
      joinBtn.addEventListener('click', () => {
        requestWakeLock();
        setTimeout(applyMobClasses, 400);
      });
    }

    // Odalardan birine tıklayınca otomatik Ses sekmesine geç
    if (typeof window.switchRoom === 'function') {
      const origSwitchRoom = window.switchRoom;
      window.switchRoom = function (...args) {
        const res = origSwitchRoom.apply(this, args);
        if (isMobileViewport() && activeMobTab === 'rooms') {
          activeMobTab = 'voice';
          applyMobClasses();
        }
        return res;
      };
    }

    if (typeof window.toggleMute === 'function') {
      const origToggleMute = window.toggleMute;
      window.toggleMute = function (...args) {
        const res = origToggleMute.apply(this, args);
        syncQuickMuteUI();
        return res;
      };
    }

    window.addEventListener('resize', () => {
      applyMobClasses();
      scaleEmlakBoardIfPresent();
    });

    setInterval(syncMobUnreadBadge, 700);
    applyMobClasses();
    syncQuickMuteUI();
  }

  // === SENTETİK TUŞ GÖNDERİCİ ===
  function fireKey(type, key) {
    window.dispatchEvent(new KeyboardEvent(type, {
      key,
      bubbles: true,
      cancelable: true
    }));
  }

  function bindHoldButton(btn, key) {
    const down = (e) => {
      e.preventDefault();
      btn.classList.add('pressed');
      fireKey('keydown', key);
    };
    const up = (e) => {
      e.preventDefault();
      btn.classList.remove('pressed');
      fireKey('keyup', key);
    };
    btn.addEventListener('touchstart', down, { passive: false });
    btn.addEventListener('touchend', up, { passive: false });
    btn.addEventListener('touchcancel', up, { passive: false });
    btn.addEventListener('mousedown', down);
    btn.addEventListener('mouseup', up);
    btn.addEventListener('mouseleave', up);
  }

  function bindTapKey(btn, key) {
    const hit = (e) => {
      e.preventDefault();
      fireKey('keydown', key);
    };
    btn.addEventListener('touchstart', hit, { passive: false });
    btn.addEventListener('mousedown', hit);
  }

  // === OYUNLARA DOKUNMATİK KONTROL ENJEKSİYONU ===
  let msFlagMode = false;
  let emlakZoomed = false;

  function scaleEmlakBoardIfPresent() {
    const shell = document.querySelector('.emlak-board-shell');
    const stage = document.getElementById('emBoardStage');
    const board = document.getElementById('emBoard');
    if (!shell || !stage || !board) return;

    if (!isMobileViewport() || stage.classList.contains('emlak-3d-on')) {
      stage.style.transform = '';
      stage.style.transformOrigin = '';
      stage.style.marginBottom = '';
      stage.style.marginRight = '';
      return;
    }

    const baseW = board.offsetWidth || 858;
    const baseH = board.offsetHeight || 704;
    const availW = Math.max(260, shell.clientWidth - 4);
    const scale = emlakZoomed ? 0.78 : Math.min(1, availW / baseW);

    stage.style.transformOrigin = 'top left';
    stage.style.transform = `scale(${scale})`;
    stage.style.marginBottom = `-${Math.round(baseH * (1 - scale))}px`;
    stage.style.marginRight = `-${Math.round(baseW * (1 - scale))}px`;
  }

  function enhanceActiveGameForTouch() {
    const root = document.getElementById('gamesContainer');
    if (!root) return;

    // 1. ONLINE YILAN ARENASI: D-Pad + Swipe
    const snakeCanvas = document.getElementById('snakeCanvas');
    if (snakeCanvas && !snakeCanvas.dataset.mobReady) {
      snakeCanvas.dataset.mobReady = '1';
      let sx = 0, sy = 0;
      snakeCanvas.addEventListener('touchstart', (e) => {
        if (!e.touches[0]) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }, { passive: true });
      snakeCanvas.addEventListener('touchmove', (e) => {
        if (!e.touches[0]) return;
        e.preventDefault();
        const dx = e.touches[0].clientX - sx;
        const dy = e.touches[0].clientY - sy;
        if (Math.hypot(dx, dy) < 22) return;
        if (Math.abs(dx) > Math.abs(dy)) fireKey('keydown', dx > 0 ? 'ArrowRight' : 'ArrowLeft');
        else fireKey('keydown', dy > 0 ? 'ArrowDown' : 'ArrowUp');
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }, { passive: false });

      const pad = document.createElement('div');
      pad.className = 'mob-touch-pad';
      pad.innerHTML = `
        <div class="mob-dpad">
          <div></div>
          <button class="mob-pad-btn" data-k="ArrowUp">↑</button>
          <div></div>
          <button class="mob-pad-btn" data-k="ArrowLeft">←</button>
          <button class="mob-pad-btn" data-k="ArrowDown">↓</button>
          <button class="mob-pad-btn" data-k="ArrowRight">→</button>
        </div>
      `;
      pad.querySelectorAll('button[data-k]').forEach(b => bindTapKey(b, b.dataset.k));
      snakeCanvas.insertAdjacentElement('afterend', pad);
    }

    // 2. KUZEY KUTBU TIRMANIŞI: Sol / Sağ basılı tutma + Tekrar
    const jumpCanvas = document.getElementById('jumpCanvas');
    if (jumpCanvas && !jumpCanvas.dataset.mobReady) {
      jumpCanvas.dataset.mobReady = '1';
      const pad = document.createElement('div');
      pad.className = 'mob-touch-pad';
      pad.innerHTML = `
        <div class="mob-lr-wrap">
          <button class="mob-pad-btn mob-lr-btn" id="mobJumpLeft">◀ SOL</button>
          <button class="mob-pad-btn" style="width:62px; height:58px; font-size:18px;" id="mobJumpRetry" title="Tekrar">🔄</button>
          <button class="mob-pad-btn mob-lr-btn" id="mobJumpRight">SAĞ ▶</button>
        </div>
      `;
      jumpCanvas.insertAdjacentElement('afterend', pad);
      bindHoldButton(document.getElementById('mobJumpLeft'), 'ArrowLeft');
      bindHoldButton(document.getElementById('mobJumpRight'), 'ArrowRight');
      bindTapKey(document.getElementById('mobJumpRetry'), ' ');
    }

    // 3. YILBAŞI RİTİM: 4 Renkli Dokunmatik Ped
    const rhythmCanvas = document.getElementById('rhythmCanvas');
    if (rhythmCanvas && !rhythmCanvas.dataset.mobReady) {
      rhythmCanvas.dataset.mobReady = '1';
      const pad = document.createElement('div');
      pad.className = 'mob-touch-pad';
      pad.innerHTML = `
        <div class="mob-rhythm-wrap">
          <button class="mob-rhythm-btn" style="background:#38bdf8;" data-k="ArrowLeft">←</button>
          <button class="mob-rhythm-btn" style="background:#f43f5e;" data-k="ArrowDown">↓</button>
          <button class="mob-rhythm-btn" style="background:#fbbf24;" data-k="ArrowUp">↑</button>
          <button class="mob-rhythm-btn" style="background:#34d399;" data-k="ArrowRight">→</button>
        </div>
      `;
      pad.querySelectorAll('button[data-k]').forEach(b => bindTapKey(b, b.dataset.k));
      rhythmCanvas.insertAdjacentElement('afterend', pad);
      rhythmCanvas.addEventListener('touchstart', () => fireKey('keydown', ' '), { passive: true });
    }

    // 4. KAR TOPU PANAYIRI: Sıfır gecikmeli dokunma -> mousedown
    const snowCanvas = document.getElementById('snowballCanvas');
    if (snowCanvas && !snowCanvas.dataset.mobReady) {
      snowCanvas.dataset.mobReady = '1';
      snowCanvas.addEventListener('touchstart', (e) => {
        const t = e.touches && e.touches[0];
        if (!t) return;
        e.preventDefault();
        snowCanvas.dispatchEvent(new MouseEvent('mousedown', {
          clientX: t.clientX,
          clientY: t.clientY,
          bubbles: true
        }));
      }, { passive: false });
    }

    // 5. MAYIN TARLASI: Kaz / Bayrak Modu
    const msGrid = document.getElementById('msGrid');
    if (msGrid && !msGrid.dataset.mobReady) {
      msGrid.dataset.mobReady = '1';
      msFlagMode = false;

      const wrap = msGrid.closest('.ms-board-wrap');
      if (wrap && !document.getElementById('mobMsBar')) {
        const bar = document.createElement('div');
        bar.id = 'mobMsBar';
        bar.className = 'mob-ms-bar';
        bar.innerHTML = `
          <button class="mob-ms-btn active-dig" id="mobMsDig">⛏️ Kaz (Aç)</button>
          <button class="mob-ms-btn" id="mobMsFlag">🚩 Bayrak Koy</button>
        `;
        wrap.insertAdjacentElement('beforebegin', bar);

        const digBtn = document.getElementById('mobMsDig');
        const flagBtn = document.getElementById('mobMsFlag');
        const updateMsBtns = () => {
          digBtn.classList.toggle('active-dig', !msFlagMode);
          flagBtn.classList.toggle('active-flag', msFlagMode);
        };
        digBtn.onclick = () => { msFlagMode = false; updateMsBtns(); };
        flagBtn.onclick = () => { msFlagMode = true; updateMsBtns(); };
      }

      // Bayrak modundayken kapalı kareye dokununca sağ tık (contextmenu) tetikle
      msGrid.addEventListener('click', (e) => {
        if (!msFlagMode || !isMobileViewport()) return;
        const cell = e.target.closest('.ms-cell');
        if (!cell || cell.classList.contains('revealed')) return;
        e.preventDefault();
        e.stopPropagation();
        cell.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
      }, true);
    }

    // 6. EMLAK KRALI: Tahta Ölçekleme + Yakınlaştır Butonu + Dokunmatik Grafik
    const emShell = root.querySelector('.emlak-board-shell');
    if (emShell && !emShell.dataset.mobReady) {
      emShell.dataset.mobReady = '1';
      emlakZoomed = false;

      const zBar = document.createElement('div');
      zBar.className = 'mob-em-zoom-bar';
      zBar.innerHTML = `
        <span>🗺️ 40 Kareli Harita</span>
        <button style="background:#2563eb; padding:5px 10px; font-size:11.5px;" id="mobEmZoomBtn">🔍 Yakınlaştır (Kaydır)</button>
      `;
      emShell.insertAdjacentElement('beforebegin', zBar);

      const zBtn = document.getElementById('mobEmZoomBtn');
      zBtn.onclick = () => {
        emlakZoomed = !emlakZoomed;
        zBtn.textContent = emlakZoomed ? '📱 Ekrana Sığdır' : '🔍 Yakınlaştır (Kaydır)';
        scaleEmlakBoardIfPresent();
      };

      const toggle3D = document.getElementById('em3dToggleBtn');
      if (toggle3D) {
        toggle3D.addEventListener('click', () => setTimeout(scaleEmlakBoardIfPresent, 60));
      }
    }

    const chartCanvas = document.getElementById('emChartCanvas');
    if (chartCanvas && !chartCanvas.dataset.mobReady) {
      chartCanvas.dataset.mobReady = '1';
      const forwardMove = (e) => {
        const t = e.touches && e.touches[0];
        if (!t) return;
        e.preventDefault();
        chartCanvas.dispatchEvent(new MouseEvent('mousemove', {
          clientX: t.clientX,
          clientY: t.clientY,
          bubbles: true
        }));
      };
      chartCanvas.addEventListener('touchstart', forwardMove, { passive: false });
      chartCanvas.addEventListener('touchmove', forwardMove, { passive: false });
    }

    scaleEmlakBoardIfPresent();
  }

  // Oyun sahnesi değiştikçe dokunmatik kontrolleri otomatik ekle
  const gamesContainer = document.getElementById('gamesContainer');
  if (gamesContainer) {
    const obs = new MutationObserver(() => enhanceActiveGameForTouch());
    obs.observe(gamesContainer, { childList: true, subtree: true });
  }

  initMobileShell();
})();
