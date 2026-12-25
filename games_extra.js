(function () {
  // === EK STİLLER (ODA SOHBETİ + MAYIN TARLASI + EMLAK KRALI ANİMASYON & KREDİ) ===
  if (!document.getElementById('bizimses-extra-v5-css')) {
    const st = document.createElement('style');
    st.id = 'bizimses-extra-v5-css';
    st.textContent = `
      /* ODA YAZILI SOHBET PANELİ */
      #voiceView.has-room-chat {
        flex-direction: row !important;
        gap: 14px;
      }
      .voice-left-col {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        min-width: 0;
      }
      .room-chat-panel {
        width: 280px;
        flex-shrink: 0;
        background: rgba(17, 24, 39, 0.92);
        border: 1px solid #334155;
        border-radius: 12px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        transition: width 0.2s ease;
      }
      .room-chat-panel.collapsed {
        width: 44px;
      }
      .room-chat-panel.collapsed .rc-body,
      .room-chat-panel.collapsed .rc-form,
      .room-chat-panel.collapsed .rc-title-text {
        display: none;
      }
      .rc-header {
        padding: 10px 12px;
        background: #1e293b;
        border-bottom: 1px solid #334155;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        font-size: 13px;
        font-weight: 700;
        color: #93c5fd;
      }
      .rc-toggle-btn {
        background: #334155;
        color: #e2e8f0;
        padding: 3px 7px;
        font-size: 11px;
        border-radius: 6px;
      }
      .rc-toggle-btn:hover { background: #475569; }
      .rc-body {
        flex: 1;
        overflow-y: auto;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        user-select: text;
      }
      .rc-empty {
        margin: auto;
        text-align: center;
        font-size: 12px;
        color: #64748b;
        padding: 16px;
      }
      .rc-msg {
        background: #1e293b;
        border: 1px solid #334155;
        border-radius: 10px;
        padding: 7px 9px;
        max-width: 94%;
        align-self: flex-start;
        word-break: break-word;
      }
      .rc-msg.mine {
        background: #1d4ed8;
        border-color: #3b82f6;
        align-self: flex-end;
      }
      .rc-msg-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 3px;
        font-size: 10.5px;
        color: #cbd5e1;
      }
      .rc-msg.mine .rc-msg-head { color: #dbeafe; }
      .rc-msg-author { font-weight: 700; }
      .rc-msg-actions { display: flex; align-items: center; gap: 5px; }
      .rc-del-btn {
        background: rgba(15, 23, 42, 0.45);
        color: #fecaca;
        padding: 1px 5px;
        font-size: 10px;
        border-radius: 5px;
        cursor: pointer;
        border: 1px solid rgba(248, 113, 113, 0.35);
      }
      .rc-del-btn:hover { background: #dc2626; color: #fff; }
      .rc-msg-text {
        font-size: 12.5px;
        color: #f8fafc;
        line-height: 1.38;
        white-space: pre-wrap;
      }
      .rc-form {
        padding: 8px;
        background: #1e293b;
        border-top: 1px solid #334155;
        display: flex;
        gap: 6px;
      }
      .rc-form input {
        margin: 0;
        padding: 8px 10px;
        font-size: 12.5px;
        flex: 1;
        background: #0f172a;
        border: 1px solid #475569;
        border-radius: 8px;
        color: #fff;
      }
      .rc-send-btn {
        background: #2563eb;
        padding: 8px 12px;
        font-size: 12px;
        border-radius: 8px;
        white-space: nowrap;
      }
      .rc-send-btn:hover { background: #1d4ed8; }
      .chat-unread-pill {
        background: #ef4444;
        color: #fff;
        font-size: 10px;
        font-weight: 800;
        padding: 1px 6px;
        border-radius: 10px;
        margin-left: auto;
      }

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

      /* ONLINE EMLAK KRALI */
      .emlak-wrap {
        display: flex; gap: 14px; align-items: flex-start; justify-content: center;
        flex-wrap: wrap; width: 100%;
      }
      .emlak-board-shell {
        position: relative;
        display: inline-block;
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
      .em-tile.step-glow {
        border-color: #38bdf8 !important;
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.7) !important;
        z-index: 3;
      }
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
        transition: transform 0.12s ease;
      }
      @keyframes emTokenHop {
        0% { transform: scale(1) translateY(0); }
        45% { transform: scale(1.45) translateY(-6px); box-shadow: 0 5px 10px rgba(255,255,255,0.6); }
        100% { transform: scale(1.1) translateY(0); }
      }
      .em-token.hopping {
        animation: emTokenHop 0.15s ease-out;
      }
      .em-owner-dot {
        position: absolute; top: 13px; right: 3px; width: 8px; height: 8px;
        border-radius: 50%; border: 1px solid #fff;
      }
      .em-center {
        grid-row: 2 / 7; grid-column: 2 / 7;
        background: radial-gradient(circle at top, #172554, #0f172a 75%);
        border: 1px solid #334155; border-radius: 10px; padding: 10px 12px;
        display: flex; flex-direction: column; justify-content: space-between; gap: 6px;
      }
      .em-center-top {
        display: flex; justify-content: space-between; align-items: center; gap: 6px;
        border-bottom: 1px solid rgba(148,163,184,0.2); padding-bottom: 6px; flex-wrap: wrap;
      }
      .em-dice-row {
        display: flex; align-items: center; justify-content: center; gap: 12px; margin: 2px 0;
      }
      .em-die {
        width: 46px; height: 46px; border-radius: 10px; background: #f8fafc; color: #0f172a;
        font-size: 24px; font-weight: 900; display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 10px rgba(0,0,0,0.4); border: 2px solid #cbd5e1;
      }
      @keyframes emDiceShake {
        0% { transform: rotate(-16deg) scale(1.06) translateY(-2px); background: #fef08a; }
        25% { transform: rotate(15deg) scale(0.95) translateY(2px); background: #fff; }
        50% { transform: rotate(-12deg) scale(1.08) translateY(-3px); background: #e0f2fe; }
        75% { transform: rotate(14deg) scale(0.96) translateY(1px); background: #fff; }
        100% { transform: rotate(-16deg) scale(1.06) translateY(-2px); background: #fef08a; }
      }
      @keyframes emDicePop {
        0% { transform: scale(1.25); }
        100% { transform: scale(1); }
      }
      .em-die.rolling { animation: emDiceShake 0.22s linear infinite; border-color: #f59e0b; }
      .em-die.landed { animation: emDicePop 0.25s ease-out; }

      .em-actions {
        display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; align-items: center;
      }
      .em-actions button { padding: 7px 11px; font-size: 11.5px; }
      .em-debt-alert {
        width: 100%; background: rgba(127, 29, 29, 0.55); border: 1px solid #ef4444;
        border-radius: 8px; padding: 6px 8px; text-align: center; font-size: 11px; color: #fecaca;
      }
      .em-log {
        background: rgba(2,6,23,0.75); border: 1px solid #1e293b; border-radius: 8px;
        padding: 7px 9px; height: 96px; overflow-y: auto; font-size: 11px;
        color: #cbd5e1; display: flex; flex-direction: column; gap: 3px;
      }
      .em-side {
        width: 255px; background: #1e293b; border: 1px solid #334155;
        border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px;
      }
      .em-player-row {
        display: flex; flex-direction: column; gap: 3px;
        background: #0f172a; border: 1px solid #334155; border-radius: 8px;
        padding: 7px 9px; font-size: 12px;
      }
      .em-player-row.active-turn { border-color: #fde047; background: rgba(253,224,71,0.1); }
      .em-player-row.bankrupt { opacity: 0.42; text-decoration: line-through; }
      .em-loan-tag {
        font-size: 10.5px; color: #fca5a5; background: rgba(220, 38, 38, 0.2);
        border: 1px solid rgba(239, 68, 68, 0.4); border-radius: 6px; padding: 2px 6px;
        display: flex; justify-content: space-between; align-items: center;
      }
      .em-card-box {
        background: #0f172a; border: 1px solid #334155; border-radius: 9px;
        padding: 10px; font-size: 11.5px; color: #cbd5e1; line-height: 1.5;
      }

      /* KISA SÜRELİ ORTAK BİLDİRİM KARTI (BANNER) */
      #emBannerSlot {
        position: absolute;
        top: 84px;
        left: 50%;
        transform: translateX(-50%);
        width: 348px;
        z-index: 25;
        pointer-events: none;
        display: flex;
        justify-content: center;
      }
      @keyframes emBannerIn {
        0% { opacity: 0; transform: translateY(-16px) scale(0.92); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      .em-toast-banner {
        width: 100%;
        padding: 12px 14px;
        border-radius: 12px;
        text-align: center;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.65);
        border: 2px solid #60a5fa;
        background: rgba(15, 23, 42, 0.96);
        animation: emBannerIn 0.24s ease-out;
        transition: opacity 0.35s ease, transform 0.35s ease;
      }
      .em-toast-banner.fade-out { opacity: 0; transform: translateY(-10px) scale(0.96); }
      .em-toast-banner.theme-danger { border-color: #ef4444; background: linear-gradient(135deg, rgba(127,29,29,0.96), rgba(30,41,59,0.96)); }
      .em-toast-banner.theme-chance { border-color: #f59e0b; background: linear-gradient(135deg, rgba(120,53,15,0.96), rgba(30,41,59,0.96)); }
      .em-toast-banner.theme-chest  { border-color: #06b6d4; background: linear-gradient(135deg, rgba(22,78,99,0.96), rgba(30,41,59,0.96)); }
      .em-toast-banner.theme-gold   { border-color: #eab308; background: linear-gradient(135deg, rgba(113,63,18,0.96), rgba(15,23,42,0.96)); }
      .em-toast-title { font-size: 14px; font-weight: 800; color: #fef08a; margin-bottom: 3px; }
      .em-toast-text  { font-size: 12px; color: #f8fafc; line-height: 1.35; }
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
    tone(523.25, 0.14, 'sine', 0.11, 0);
    tone(659.25, 0.14, 'sine', 0.11, 0.08);
    tone(783.99, 0.22, 'triangle', 0.11, 0.16);
  }

  function playLeaveChime() {
    tone(493.88, 0.14, 'sine', 0.10, 0);
    tone(329.63, 0.24, 'triangle', 0.10, 0.10);
  }

  function playChatPop() { tone(720, 0.07, 'sine', 0.06, 0); }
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

  function getMyName() {
    return (window.getMyUsername ? window.getMyUsername() : 'Oyuncu') || 'Oyuncu';
  }

  function formatHHMM(date) {
    const h = String(date.getHours()).padStart(2, '0');
    const m = String(date.getMinutes()).padStart(2, '0');
    return `${h}:${m}`;
  }

  const EXTRA_CLIENT_ID = 'ex_' + Math.random().toString(36).slice(2, 9) + '_' + Date.now().toString(36);

  // =========================================================================
  // 1. ÖZELLİK: ODA YAZILI SOHBETİ (CHAT) + MESAJ SİLME + OKUNMAMIŞ SAYACI
  // =========================================================================
  let currentChatRoomId = 'genel';
  const chatHistoryByRoom = {}; // roomId -> [{ id, senderId, senderName, text, time }]
  let unreadChatCount = 0;

  function getRoomMsgs(roomId) {
    if (!chatHistoryByRoom[roomId]) chatHistoryByRoom[roomId] = [];
    return chatHistoryByRoom[roomId];
  }

  function updateUnreadBadge() {
    const voiceTabBtn = document.getElementById('tabVoiceBtn');
    if (!voiceTabBtn) return;
    let badge = voiceTabBtn.querySelector('.chat-unread-pill');
    if (unreadChatCount > 0) {
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'chat-unread-pill';
        voiceTabBtn.appendChild(badge);
      }
      badge.textContent = String(unreadChatCount);
    } else if (badge) {
      badge.remove();
    }
  }

  function renderRoomChat() {
    const body = document.getElementById('rcBody');
    if (!body) return;
    const msgs = getRoomMsgs(currentChatRoomId);

    if (!msgs.length) {
      body.innerHTML = `<div class="rc-empty">💬 Bu odada henüz mesaj yok.<br>Aşağıdan arkadaşlarına yazabilirsin!</div>`;
      return;
    }

    body.innerHTML = msgs.map(m => {
      const isMine = m.senderId === EXTRA_CLIENT_ID;
      return `
        <div class="rc-msg ${isMine ? 'mine' : ''}" data-msgid="${esc(m.id)}">
          <div class="rc-msg-head">
            <span class="rc-msg-author">${esc(m.senderName)}${isMine ? ' (Sen)' : ''}</span>
            <span class="rc-msg-actions">
              <span>${esc(m.time)}</span>
              ${isMine ? `<button class="rc-del-btn" data-del="${esc(m.id)}" title="Mesajı Herkesten Sil">🗑️</button>` : ''}
            </span>
          </div>
          <div class="rc-msg-text">${esc(m.text)}</div>
        </div>
      `;
    }).join('');

    body.querySelectorAll('.rc-del-btn').forEach(btn => {
      btn.onclick = () => deleteChatMessage(btn.dataset.del);
    });

    body.scrollTop = body.scrollHeight;
  }

  function sendChatMessage() {
    const input = document.getElementById('rcInput');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    const msg = {
      id: `${EXTRA_CLIENT_ID}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      roomId: currentChatRoomId,
      senderId: EXTRA_CLIENT_ID,
      senderName: getMyName(),
      text: text.slice(0, 400),
      time: formatHHMM(new Date())
    };

    const arr = getRoomMsgs(currentChatRoomId);
    arr.push(msg);
    if (arr.length > 120) arr.shift();

    input.value = '';
    renderRoomChat();

    if (window.broadcastGameEvent) {
      window.broadcastGameEvent({ game: 'chat', action: 'msg', msg });
    }
  }

  function deleteChatMessage(msgId) {
    const arr = getRoomMsgs(currentChatRoomId);
    const idx = arr.findIndex(m => m.id === msgId && m.senderId === EXTRA_CLIENT_ID);
    if (idx === -1) return;

    arr.splice(idx, 1);
    renderRoomChat();

    if (window.broadcastGameEvent) {
      window.broadcastGameEvent({
        game: 'chat',
        action: 'delete',
        roomId: currentChatRoomId,
        msgId,
        senderId: EXTRA_CLIENT_ID
      });
    }
  }

  function handleRemoteChat(payload, senderName) {
    if (payload.action === 'msg' && payload.msg) {
      const m = payload.msg;
      const roomId = m.roomId || currentChatRoomId;
      const arr = getRoomMsgs(roomId);
      if (arr.some(x => x.id === m.id)) return;
      arr.push({
        id: m.id,
        roomId,
        senderId: m.senderId || 'remote',
        senderName: m.senderName || senderName || 'Arkadaş',
        text: String(m.text || '').slice(0, 400),
        time: m.time || formatHHMM(new Date())
      });
      if (arr.length > 120) arr.shift();
      playChatPop();

      const voiceView = document.getElementById('voiceView');
      const isVoiceVisible = voiceView && voiceView.style.display !== 'none';
      if (!isVoiceVisible) {
        unreadChatCount++;
        updateUnreadBadge();
      }
      if (roomId === currentChatRoomId) renderRoomChat();
    } else if (payload.action === 'delete' && payload.msgId) {
      const roomId = payload.roomId || currentChatRoomId;
      const arr = getRoomMsgs(roomId);
      const idx = arr.findIndex(m => m.id === payload.msgId && m.senderId === payload.senderId);
      if (idx !== -1) {
        arr.splice(idx, 1);
        if (roomId === currentChatRoomId) renderRoomChat();
      }
    }
  }

  function initRoomChatUI() {
    const voiceView = document.getElementById('voiceView');
    const screenStage = document.getElementById('screenStage');
    const userList = document.getElementById('userList');
    if (!voiceView || !screenStage || !userList || document.getElementById('roomChatPanel')) return;

    voiceView.classList.add('has-room-chat');

    const leftCol = document.createElement('div');
    leftCol.className = 'voice-left-col';
    leftCol.appendChild(screenStage);
    leftCol.appendChild(userList);

    const chatPanel = document.createElement('div');
    chatPanel.className = 'room-chat-panel';
    chatPanel.id = 'roomChatPanel';
    chatPanel.innerHTML = `
      <div class="rc-header">
        <span class="rc-title-text">💬 Oda Sohbeti</span>
        <button class="rc-toggle-btn" id="rcToggleBtn" title="Sohbeti Daralt/Genişlet">❯</button>
      </div>
      <div class="rc-body" id="rcBody"></div>
      <div class="rc-form">
        <input type="text" id="rcInput" placeholder="Mesaj yaz..." maxlength="400" autocomplete="off">
        <button class="rc-send-btn" id="rcSendBtn">Gönder</button>
      </div>
    `;

    voiceView.appendChild(leftCol);
    voiceView.appendChild(chatPanel);

    document.getElementById('rcSendBtn').onclick = sendChatMessage;
    document.getElementById('rcInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendChatMessage();
      }
    });
    document.getElementById('rcToggleBtn').onclick = () => {
      chatPanel.classList.toggle('collapsed');
      document.getElementById('rcToggleBtn').textContent = chatPanel.classList.contains('collapsed') ? '💬' : '❯';
    };

    renderRoomChat();
  }
  initRoomChatUI();

  // Ses sekmesine dönünce okunmamış sayacını sıfırla
  if (typeof window.switchMainTab === 'function') {
    const origSwitchMainTab = window.switchMainTab;
    window.switchMainTab = function (tab, ...rest) {
      if (tab === 'voice') {
        unreadChatCount = 0;
        updateUnreadBadge();
      }
      return origSwitchMainTab.call(this, tab, ...rest);
    };
  }

  // =========================================================================
  // 2. ÖZELLİK: SESLİ SOHBET GİRİŞ / ÇIKIŞ BİLDİRİM SESLERİ
  // =========================================================================
  let knownVoicePeers = new Set();
  let lastRoomSwitchTs = 0;

  if (typeof window.switchRoom === 'function') {
    const origSwitchRoom = window.switchRoom;
    window.switchRoom = function (roomId, ...rest) {
      currentChatRoomId = roomId || 'genel';
      lastRoomSwitchTs = Date.now();
      knownVoicePeers = new Set();
      playJoinChime();
      const res = origSwitchRoom.call(this, roomId, ...rest);
      renderRoomChat();
      return res;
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
  // 3. OYUN MERKEZİ ENTEGRASYONU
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
          <p>Zar ve piyon animasyonlu, banka kredili & faizli klasik emlak oyunu! 3 geçişte kredini ödeyemezsen batarsın.</p>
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
    if (payload && payload.game === 'chat') {
      handleRemoteChat(payload, senderName);
      return;
    }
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
  // 7. OYUN: ONLINE EMLAK KRALI (ZAR + PİYON ANİMASYONU + BİLDİRİM + KREDİ/FAİZ)
  // =========================================================================
  function startEmlakGame() {
    const root = getContainer();

    const DICE_FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    const MAX_LOAN_CAP = 2500;

    const GROUPS = {
      brown:  { color: '#92400e', name: 'Kahverengi' },
      blue:   { color: '#0284c7', name: 'Açık Mavi' },
      pink:   { color: '#db2777', name: 'Pembe' },
      orange: { color: '#ea580c', name: 'Turuncu' },
      red:    { color: '#dc2626', name: 'Kırmızı' },
      navy:   { color: '#4338ca', name: 'Lacivert' },
      rail:   { color: '#475569', name: 'İstasyon' }
    };

    const BOARD_DEF = [
      { idx: 0,  type: 'start',   name: 'BAŞLANGIÇ',   icon: '🏁', desc: 'Geçince +200₺ maaş alırsın. Kredin varsa 3. geçişte ödemen gerekir!' },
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
        <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
          <select id="emInterestSelect" style="width:auto; margin:0; padding:6px 8px; font-size:12px;" title="Tur Başı Kredi Faiz Oranı">
            <option value="5">🏦 Faiz: %5</option>
            <option value="10" selected>🏦 Faiz: %10</option>
            <option value="15">🏦 Faiz: %15</option>
            <option value="20">🏦 Faiz: %20</option>
            <option value="25">🏦 Faiz: %25</option>
            <option value="30">🏦 Faiz: %30</option>
          </select>
          <button style="background:#059669; padding:6px 11px; font-size:12px;" id="emStartOnlineBtn">🎲 Online Başlat</button>
          <button style="background:#4f46e5; padding:6px 11px; font-size:12px;" id="emStartBotBtn">🤖 Botlarla Başlat</button>
        </div>
      </div>
      <div class="game-stage" style="padding:12px;">
        <div class="emlak-wrap">
          <div class="emlak-board-shell">
            <div class="emlak-board" id="emBoard"></div>
            <div id="emBannerSlot"></div>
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
    `;

    const lobby = new Map();
    lobby.set(EXTRA_CLIENT_ID, { id: EXTRA_CLIENT_ID, name: getMyName(), lastSeen: Date.now() });

    let isHost = false;
    let currentMatchId = null;
    let selectedTile = 1;
    let lastSfxSeq = 0;
    let lastPlayedAnimSeq = 0;
    let lastShownBannerSeq = 0;
    let botTimer = null;
    let bannerTimer = null;
    let animTimers = [];
    let running = true;

    // İstemci tarafı görsel animasyon durumu
    let isAnimating = false;
    let isDiceRolling = false;
    let visualDice = [1, 1];
    let visualPos = {};
    let hoppingPlayerId = null;
    let glowTileIdx = -1;

    let state = {
      status: 'lobby', // lobby | playing | finished
      matchId: null,
      hostId: null,
      interestRate: 10,
      players: [],
      tiles: BOARD_DEF.map(t => ({ idx: t.idx, owner: null, houses: 0 })),
      turnIdx: 0,
      phase: 'roll', // roll | buy | debt | end
      dice: [1, 1],
      doublesCount: 0,
      canRollAgain: false,
      parkPot: 100,
      winnerName: null,
      log: ['🏙️ Faiz oranını seç ve arkadaşların gelince oyunu başlat!'],
      sfxSeq: 0,
      sfxType: null,
      animSeq: 0,
      lastAnim: null,
      bannerSeq: 0,
      banner: null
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

    function pruneLobby() {
      const now = Date.now();
      lobby.set(EXTRA_CLIENT_ID, { id: EXTRA_CLIENT_ID, name: getMyName(), lastSeen: now });
      for (const [id, info] of lobby.entries()) {
        if (id !== EXTRA_CLIENT_ID && now - info.lastSeen > 9000) lobby.delete(id);
      }
    }

    function pushLog(msg) {
      state.log.unshift(msg);
      if (state.log.length > 24) state.log.pop();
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

    function setBanner(title, text, theme = 'info') {
      state.bannerSeq++;
      state.banner = { seq: state.bannerSeq, title, text, theme };
    }

    function showToastBanner(banner) {
      const slot = document.getElementById('emBannerSlot');
      if (!slot || !banner) return;
      if (bannerTimer) { clearTimeout(bannerTimer); bannerTimer = null; }

      slot.innerHTML = `
        <div class="em-toast-banner theme-${esc(banner.theme || 'info')}" id="emActiveBanner">
          <div class="em-toast-title">${esc(banner.title)}</div>
          <div class="em-toast-text">${esc(banner.text)}</div>
        </div>
      `;

      bannerTimer = setTimeout(() => {
        const el = document.getElementById('emActiveBanner');
        if (el) el.classList.add('fade-out');
        bannerTimer = setTimeout(() => {
          if (slot) slot.innerHTML = '';
        }, 360);
      }, 3300);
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

        // Hareket eden piyonun eski yerini koru, diğerlerini eşitle
        state.players.forEach(p => {
          visualPos[p.id] = (p.id === anim.playerId) ? anim.fromPos : p.pos;
        });

        renderAll();

        // 1. Aşama: Zar sallanma animasyonu (520ms)
        const rollIv = setInterval(() => {
          if (!running) { clearInterval(rollIv); return; }
          visualDice = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
          playDiceTick();
          const d1El = document.getElementById('emDie1');
          const d2El = document.getElementById('emDie2');
          if (d1El) d1El.textContent = DICE_FACES[visualDice[0] - 1];
          if (d2El) d2El.textContent = DICE_FACES[visualDice[1] - 1];
        }, 70);
        animTimers.push(rollIv);

        const afterRoll = setTimeout(() => {
          clearInterval(rollIv);
          if (!running) return;
          isDiceRolling = false;
          visualDice = [anim.dice[0], anim.dice[1]];
          renderAll();

          // 2. Aşama: Adım adım piyon yürüyüşü
          if (anim.type === 'walk' && anim.steps > 0) {
            let step = 0;
            const walkNext = () => {
              if (!running) return;
              step++;
              visualPos[anim.playerId] = (anim.fromPos + step) % BOARD_DEF.length;
              hoppingPlayerId = anim.playerId;
              glowTileIdx = visualPos[anim.playerId];
              playStep(step);
              renderAll();

              if (step < anim.steps) {
                animTimers.push(setTimeout(walkNext, 145));
              } else {
                // Varış karesinde kısa bekleme, ardından ışınlanma (Kodes/Başlangıç) varsa tamamla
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
                  if (state.banner && state.banner.seq !== lastShownBannerSeq) {
                    lastShownBannerSeq = state.banner.seq;
                    showToastBanner(state.banner);
                  }
                  renderAll();
                  scheduleBotIfNeeded();
                }, needsTeleport ? 340 : 140));
              }
            };
            animTimers.push(setTimeout(walkNext, 160));
          } else {
            // Sadece zar atışı (ör. kodeste çift atamadı)
            animTimers.push(setTimeout(() => {
              if (!running) return;
              syncVisualPosFromState();
              isAnimating = false;
              if (state.sfxSeq && state.sfxSeq !== lastSfxSeq) {
                lastSfxSeq = state.sfxSeq;
                playEmlakSfx(state.sfxType);
              }
              if (state.banner && state.banner.seq !== lastShownBannerSeq) {
                lastShownBannerSeq = state.banner.seq;
                showToastBanner(state.banner);
              }
              renderAll();
              scheduleBotIfNeeded();
            }, 220));
          }
        }, 520);
        animTimers.push(afterRoll);
        return;
      }

      // Animasyonsuz anlık durum güncellemesi
      if (!isAnimating) {
        syncVisualPosFromState();
        visualDice = [state.dice[0], state.dice[1]];
        if (state.sfxSeq && state.sfxSeq !== lastSfxSeq) {
          lastSfxSeq = state.sfxSeq;
          playEmlakSfx(state.sfxType);
        }
        if (state.banner && state.banner.seq !== lastShownBannerSeq) {
          lastShownBannerSeq = state.banner.seq;
          showToastBanner(state.banner);
        }
      }
      renderAll();
      scheduleBotIfNeeded();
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
      handleStateArrival();
    }

    function startMatchAsHost(fillBots) {
      pruneLobby();
      clearBotTimer();
      clearAnimTimers();
      isHost = true;
      currentMatchId = 'em_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
      const rateSel = document.getElementById('emInterestSelect');
      const rate = rateSel ? Number(rateSel.value) || 10 : 10;

      const list = Array.from(lobby.values()).slice(0, 6);
      if (fillBots || list.length < 2) {
        const targetCount = fillBots ? 4 : 2;
        let bIdx = 0;
        while (list.length < targetCount && bIdx < BOT_NAMES.length) {
          list.push({ id: 'ebot_' + bIdx, name: BOT_NAMES[bIdx], isBot: true });
          bIdx++;
        }
      }

      lastPlayedAnimSeq = 0;
      lastShownBannerSeq = 0;
      lastSfxSeq = 0;

      state = {
        status: 'playing',
        matchId: currentMatchId,
        hostId: EXTRA_CLIENT_ID,
        interestRate: rate,
        players: list.map((p, i) => ({
          id: p.id,
          name: p.name,
          isBot: !!p.isBot,
          color: P_COLORS[i % P_COLORS.length],
          pos: 0,
          money: 1500,
          loan: 0,
          loanPasses: 0,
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
        log: [`🎉 ${getMyName()} oyunu başlattı! Kredi Faizi: %${rate} • Sıra: ${list[0].name}`],
        sfxSeq: 1,
        sfxType: 'coin',
        animSeq: 0,
        lastAnim: null,
        bannerSeq: 1,
        banner: {
          seq: 1,
          title: '🏙️ EMLAK KRALI BAŞLADI!',
          text: `Kredi faiz oranı: Tur başı %${rate}. İlk sıra ${list[0].name} oyuncusunda!`,
          theme: 'gold'
        }
      };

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
        setBanner('👑 EMLAK KRALI BELLİ OLDU!', `${state.winnerName || 'Kimse'} masadaki herkesi eleyip oyunu kazandı!`, 'gold');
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
      p.bankrupt = true;
      p.money = 0;
      p.loan = 0;
      p.loanPasses = 0;
      state.tiles.forEach(t => {
        if (t.owner === p.id) { t.owner = null; t.houses = 0; }
      });
      pushLog(`💀 ${p.name} ${reasonText}`);
      setBanner('💀 İFLAS!', `${p.name} ${reasonText}`, 'danger');
      triggerSfx('bad');

      const alive = state.players.filter(x => !x.bankrupt);
      if (alive.length <= 1) {
        state.status = 'finished';
        state.winnerName = alive[0] ? alive[0].name : null;
        pushLog(`👑 ${state.winnerName} SON KALAN OLARAK OYUNU KAZANDI!`);
        setBanner('👑 OYUN BİTTİ!', `${state.winnerName} Emlak Kralı oldu!`, 'gold');
        triggerSfx('win');
      } else if (currentPlayer().id === p.id) {
        advanceTurn();
      }
    }

    function getMinLoanNeeded(p) {
      const deficit = Math.max(0, -p.money);
      return Math.max(200, Math.ceil((deficit + 100) / 50) * 50);
    }

    function canTakeLoanAmount(p, amount) {
      return p.loanPasses < 3 && (p.loan + amount) <= MAX_LOAN_CAP;
    }

    function checkDebtOrContinue(p) {
      if (p.money >= 0) return false;
      // Para 0'ın altına düştü -> direkt elenmek yerine Kredi / Satış kurtarma aşamasına gir
      state.phase = 'debt';
      pushLog(`⚠️ ${p.name} eksi bakiyede (${p.money}₺)! Bankadan kredi çekebilir veya mülk satabilir.`);
      setBanner(
        '⚠️ NAKİT BİTTİ — BANKA KREDİSİ!',
        `${p.name} ${Math.abs(p.money)}₺ açıkta! Bankadan kredi çekebilir veya mülk satabilir.`,
        'danger'
      );
      return true;
    }

    // Başlangıçtan geçerken maaş + kredi 3 geçiş kontrolü
    function handlePassStart(p) {
      p.money += 200;
      pushLog(`🏁 ${p.name} Başlangıçtan geçti (+200₺)!`);

      if (p.loan > 0) {
        p.loanPasses++;
        if (p.loanPasses >= 3) {
          if (p.money >= p.loan) {
            const paid = p.loan;
            p.money -= paid;
            p.loan = 0;
            p.loanPasses = 0;
            pushLog(`✅ ${p.name} 3. Başlangıç geçişinde ${paid}₺ kredisini ödeyip kurtuldu!`);
            setBanner('✅ KREDİ SON ANDA ÖDENDİ!', `${p.name} 3. geçişte ${paid}₺ banka borcunu kapattı!`, 'gold');
            triggerSfx('coin');
            return false;
          } else {
            const owed = p.loan;
            forceBankruptcy(p, `3. Başlangıç geçişinde ${owed}₺ kredisini ödeyemedi ve BATTI!`);
            return true; // battı
          }
        } else {
          pushLog(`🏦 ${p.name} kredi vadesi: ${p.loanPasses}/3 Başlangıç geçişi (Borç: ${p.loan}₺)`);
          setBanner(
            `🏦 KREDİ UYARISI (${p.loanPasses}/3)`,
            `${p.name} Başlangıçtan geçti! Kalan kredi borcu: ${p.loan}₺. 3. geçişte ödenmezse iflas!`,
            'chance'
          );
        }
      }
      return false;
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
        setBanner('🅿️ SERBEST PARK İKRAMİYESİ!', `${p.name} vergi havuzunda biriken +${gain}₺'yi kaptı!`, 'gold');
        triggerSfx('coin');
        state.phase = 'end';
      } else if (def.type === 'gotojail') {
        p.pos = 6;
        p.jailTurns = 3;
        state.canRollAgain = false;
        pushLog(`🚨 ${p.name} Kodese gönderildi!`);
        setBanner('🚨 KODESE GİRDİN!', `${p.name} doğrudan Kodese gönderildi! (3 tur veya 50₺ kefalet)`, 'danger');
        triggerSfx('bad');
        state.phase = 'end';
      } else if (def.type === 'tax') {
        p.money -= def.amount;
        state.parkPot += def.amount;
        pushLog(`💸 ${p.name} ${def.amount}₺ ${def.name} ödedi.`);
        setBanner(`💸 ${def.name.toUpperCase()}`, `${p.name} vergi havuzuna ${def.amount}₺ ödedi.`, 'danger');
        triggerSfx('bad');
        if (!checkDebtOrContinue(p)) state.phase = 'end';
      } else if (def.type === 'chance' || def.type === 'chest') {
        const card = CARDS[Math.floor(Math.random() * CARDS.length)];
        const isChance = def.type === 'chance';
        const title = isChance ? '🎲 ŞANS KARTI!' : '📦 HAZİNE SANDIĞI!';
        const theme = isChance ? 'chance' : 'chest';
        pushLog(`🃏 ${p.name}: ${card.text}`);
        setBanner(title, `${p.name}: ${card.text}`, theme);

        if (card.money) {
          p.money += card.money;
          triggerSfx('coin');
          state.phase = 'end';
        } else if (card.tax) {
          p.money -= card.tax;
          state.parkPot += card.tax;
          triggerSfx('bad');
          if (!checkDebtOrContinue(p)) state.phase = 'end';
        } else if (card.goStart) {
          p.pos = 0;
          const defaulted = handlePassStart(p);
          if (!defaulted) {
            triggerSfx('coin');
            state.phase = 'end';
          }
        } else if (card.goJail) {
          p.pos = 6;
          p.jailTurns = 3;
          state.canRollAgain = false;
          setBanner('🚨 KODESE DÜŞTÜN!', `${p.name}: ${card.text}`, 'danger');
          triggerSfx('bad');
          state.phase = 'end';
        } else if (card.collectEach) {
          state.players.forEach(o => {
            if (!o.bankrupt && o.id !== p.id) {
              const pay = Math.min(Math.max(0, o.money), card.collectEach);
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
          if (!checkDebtOrContinue(p)) state.phase = 'end';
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
          setBanner('💰 KİRA ÖDENDİ!', `${p.name} → ${owner ? owner.name : 'Sahibi'}: ${def.name} için ${rent}₺ kira.`, 'danger');
          triggerSfx('bad');
          if (!checkDebtOrContinue(p)) state.phase = 'end';
        }
      }
    }

    function executeHostCmd(playerId, cmd, arg) {
      if (!isHost || state.status !== 'playing') return;
      const p = currentPlayer();
      if (!p || p.id !== playerId || p.bankrupt) return;

      if (cmd === 'pay_bail' && state.phase === 'roll' && p.jailTurns > 0) {
        if (p.money >= 50) {
          p.money -= 50;
          state.parkPot += 50;
          p.jailTurns = 0;
          pushLog(`🔓 ${p.name} 50₺ kefalet ödeyerek Kodesten çıktı!`);
          setBanner('🔓 KEFALET ÖDENDİ', `${p.name} 50₺ ödeyerek Kodesten çıktı!`, 'gold');
          triggerSfx('coin');
          broadcastState();
        }
        return;
      }

      if (cmd === 'roll' && (state.phase === 'roll' || (state.phase === 'end' && state.canRollAgain))) {
        const isStartOfTurnRoll = (state.phase === 'roll');

        // Kullanıcı roundu başına (aynı kişi tekrar zar atınca) kredi faizi işler
        if (isStartOfTurnRoll && p.loan > 0) {
          const interest = Math.max(1, Math.round(p.loan * (state.interestRate / 100)));
          p.loan += interest;
          pushLog(`📈 ${p.name} tur faizi (+%${state.interestRate}): +${interest}₺ → Toplam borç: ${p.loan}₺`);
        }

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
          } else {
            p.jailTurns--;
            if (p.jailTurns === 0) {
              p.money -= 50;
              state.parkPot += 50;
              pushLog(`🔓 ${p.name} 3 tur dolduğu için 50₺ ödeyip çıktı (${d1}+${d2}).`);
              if (checkDebtOrContinue(p)) {
                state.animSeq++;
                state.lastAnim = { seq: state.animSeq, type: 'dice_only', playerId: p.id, fromPos: oldPos, steps: 0, finalPos: p.pos, dice: [d1, d2] };
                broadcastState();
                return;
              }
            } else {
              pushLog(`🚓 ${p.name} çift atamadı (${d1}+${d2}), Kodes devam (${p.jailTurns} tur).`);
              setBanner('🚓 KODESTE KALDI', `${p.name} çift atamadı (${d1}+${d2}). Kalan: ${p.jailTurns} tur.`, 'danger');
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
            p.pos = 6;
            p.jailTurns = 3;
            pushLog(`🚨 ${p.name} üst üste 3 çift attı ve Kodese girdi!`);
            setBanner('🚨 3 KEZ ÇİFT ZAR — KODES!', `${p.name} üst üste 3 çift attığı için Kodese girdi!`, 'danger');
            triggerSfx('bad');
            state.phase = 'end';
            state.animSeq++;
            state.lastAnim = { seq: state.animSeq, type: 'dice_only', playerId: p.id, fromPos: oldPos, steps: 0, finalPos: 6, dice: [d1, d2] };
            broadcastState();
            return;
          }
          state.canRollAgain = true;
        }

        const newPos = (oldPos + sum) % BOARD_DEF.length;
        const passedStart = (oldPos + sum) >= BOARD_DEF.length;
        p.pos = newPos;
        pushLog(`🎲 ${p.name} zar attı: ${d1} + ${d2} = ${sum}${isDouble ? ' (ÇİFT!)' : ''}`);

        let defaultedOnStart = false;
        if (passedStart) {
          defaultedOnStart = handlePassStart(p);
        }

        if (!defaultedOnStart && !p.bankrupt) {
          resolveLanding(p);
        }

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

      if (cmd === 'take_loan') {
        const amount = Math.max(100, Math.floor(Number(arg) || 300));
        if (canTakeLoanAmount(p, amount)) {
          p.money += amount;
          p.loan += amount;
          pushLog(`🏦 ${p.name} bankadan ${amount}₺ kredi çekti! (Toplam borç: ${p.loan}₺, Faiz: %${state.interestRate})`);
          setBanner(
            '🏦 BANKA KREDİSİ ÇEKİLDİ!',
            `${p.name} ${amount}₺ kredi aldı! Tur başı %${state.interestRate} faiz işler (Vade: ${p.loanPasses}/3 geçiş).`,
            'gold'
          );
          triggerSfx('coin');
          if (state.phase === 'debt' && p.money >= 0) {
            state.phase = 'end';
          }
          broadcastState();
        }
        return;
      }

      if (cmd === 'repay_loan' && p.loan > 0) {
        const reqAmt = arg === 'all' ? p.loan : Math.min(p.loan, Math.floor(Number(arg) || 100));
        if (reqAmt > 0 && p.money >= reqAmt) {
          p.money -= reqAmt;
          p.loan -= reqAmt;
          if (p.loan <= 0) {
            p.loan = 0;
            p.loanPasses = 0;
            pushLog(`✅ ${p.name} banka kredisini tamamen kapattı (-${reqAmt}₺)!`);
            setBanner('✅ BORÇ TEMİZLENDİ!', `${p.name} tüm banka kredisini ödeyip kapattı!`, 'gold');
          } else {
            pushLog(`💳 ${p.name} krediden ${reqAmt}₺ ödedi (Kalan borç: ${p.loan}₺).`);
          }
          triggerSfx('coin');
          broadcastState();
        }
        return;
      }

      if (cmd === 'declare_bankrupt' && state.phase === 'debt') {
        forceBankruptcy(p, 'borçlarını ödeyemedi ve iflas etti!');
        broadcastState();
        return;
      }

      if (cmd === 'build' && typeof arg === 'number' && state.phase !== 'debt') {
        const def = BOARD_DEF[arg];
        const st = state.tiles[arg];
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

      if (cmd === 'sell' && typeof arg === 'number') {
        const def = BOARD_DEF[arg];
        const st = state.tiles[arg];
        if (def && st.owner === p.id) {
          const refund = Math.floor(def.price * 0.5) + (st.houses * Math.floor((def.houseCost || 0) * 0.5));
          p.money += refund;
          st.owner = null;
          st.houses = 0;
          pushLog(`💵 ${p.name}, ${def.name} tapusunu bankaya sattı (+${refund}₺).`);
          triggerSfx('coin');
          if (state.phase === 'debt' && p.money >= 0) {
            state.phase = 'end';
          }
          broadcastState();
        }
        return;
      }

      if (cmd === 'end' && state.phase === 'end') {
        advanceTurn();
        broadcastState();
      }
    }

    function dispatchCmd(cmd, arg) {
      if (state.status !== 'playing' || isAnimating) return;
      if (isHost) {
        executeHostCmd(EXTRA_CLIENT_ID, cmd, arg);
      } else if (state.matchId) {
        sendEmlak({ action: 'cmd', matchId: state.matchId, id: EXTRA_CLIENT_ID, cmd, arg });
      }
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

        if (state.phase === 'debt') {
          const need = getMinLoanNeeded(cur);
          if (canTakeLoanAmount(cur, need)) {
            executeHostCmd(cur.id, 'take_loan', need);
          } else {
            const owned = state.tiles.find(t => t.owner === cur.id);
            if (owned) executeHostCmd(cur.id, 'sell', owned.idx);
            else executeHostCmd(cur.id, 'declare_bankrupt');
          }
        } else if (state.phase === 'roll') {
          if (cur.loan > 0 && cur.money >= cur.loan + 200) {
            executeHostCmd(cur.id, 'repay_loan', 'all');
          } else if (cur.jailTurns > 0 && cur.money >= 250) {
            executeHostCmd(cur.id, 'pay_bail');
          } else {
            executeHostCmd(cur.id, 'roll');
          }
        } else if (state.phase === 'buy') {
          const def = BOARD_DEF[cur.pos];
          if (cur.money - def.price >= 160 && cur.loan === 0) executeHostCmd(cur.id, 'buy');
          else executeHostCmd(cur.id, 'pass');
        } else if (state.phase === 'end') {
          if (cur.loan > 0 && cur.money >= cur.loan + 150) {
            executeHostCmd(cur.id, 'repay_loan', 'all');
            return;
          }
          const upgradable = state.tiles.find(t => {
            const d = BOARD_DEF[t.idx];
            return d.type === 'prop' && t.owner === cur.id && ownsFullGroup(cur.id, d.group) && t.houses < 4 && cur.money >= d.houseCost + 240 && cur.loan === 0;
          });
          if (upgradable) {
            executeHostCmd(cur.id, 'build', upgradable.idx);
          } else if (state.canRollAgain) {
            executeHostCmd(cur.id, 'roll');
          } else {
            executeHostCmd(cur.id, 'end');
          }
        }
      }, 650);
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
          clearAnimTimers();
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
      const canBuild = isMyTurn && state.phase !== 'debt' && def.type === 'prop' && st.owner === EXTRA_CLIENT_ID && fullSet && st.houses < 4 && curP.money >= def.houseCost;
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

      // Sağ Oyuncu Listesi (Bakiye + Kredi & 3 Geçiş Sayacı)
      if (state.status === 'lobby') {
        playersEl.innerHTML = Array.from(lobby.values()).map((p, i) => `
          <div class="em-player-row">
            <div style="display:flex; align-items:center; justify-content:space-between;">
              <div style="display:flex; align-items:center; gap:6px; min-width:0;">
                <span class="snake-dot" style="background:${P_COLORS[i % P_COLORS.length]};"></span>
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(p.name)}${p.id === EXTRA_CLIENT_ID ? ' (Sen)' : ''}</span>
              </div>
              <span style="color:#34d399; font-size:11px;">Hazır</span>
            </div>
          </div>
        `).join('');
      } else {
        playersEl.innerHTML = state.players.map((p, i) => `
          <div class="em-player-row ${state.status === 'playing' && i === state.turnIdx ? 'active-turn' : ''} ${p.bankrupt ? 'bankrupt' : ''}">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
              <div style="display:flex; align-items:center; gap:6px; min-width:0;">
                <span class="snake-dot" style="background:${p.color};"></span>
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:118px;">
                  ${esc(p.name)}${p.jailTurns > 0 ? ' 🚓' : ''}
                </span>
              </div>
              <b style="color:${p.money < 0 ? '#f87171' : '#fde047'}; white-space:nowrap;">${p.bankrupt ? 'İFLAS' : p.money + '₺'}</b>
            </div>
            ${!p.bankrupt && p.loan > 0 ? `
              <div class="em-loan-tag">
                <span>🏦 Borç: <b>${p.loan}₺</b></span>
                <span>Geçiş: <b>${p.loanPasses}/3</b></span>
              </div>
            ` : ''}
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
        const canUp = isMyTurn && !isAnimating && state.phase !== 'debt' && def.type === 'prop' && st.owner === EXTRA_CLIENT_ID && ownsFullGroup(EXTRA_CLIENT_ID, def.group) && st.houses < 4 && curP.money >= def.houseCost;

        const tile = document.createElement('div');
        tile.className = 'em-tile' +
          (selectedTile === def.idx ? ' selected' : '') +
          (canUp ? ' upgradable' : '') +
          (glowTileIdx === def.idx ? ' step-glow' : '');
        tile.style.gridRow = pos.row;
        tile.style.gridColumn = pos.col;
        tile.onclick = () => { selectedTile = def.idx; renderAll(); };

        const barColor = def.group ? GROUPS[def.group].color : '#334155';
        const houseBadge = st.houses === 4 ? '🏨' : (st.houses > 0 ? '🏠'.repeat(st.houses) : '');
        const subText = def.price ? `${def.price}₺` : (def.amount ? `-${def.amount}₺` : '');

        const tokensHere = state.players
          .filter(p => !p.bankrupt && ((visualPos[p.id] !== undefined ? visualPos[p.id] : p.pos) === def.idx))
          .map(p => `<span class="em-token ${hoppingPlayerId === p.id ? 'hopping' : ''}" style="background:${p.color};" title="${esc(p.name)}"></span>`)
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

      // Orta Kontrol Alanı
      const center = document.createElement('div');
      center.className = 'em-center';

      let actionHtml = '';
      if (state.status === 'lobby') {
        actionHtml = `<div style="font-size:12px; color:#cbd5e1; text-align:center;">Yukarıdan <b>Faiz Oranını</b> seçip <b>Online Başlat</b> veya <b>Botlarla Başlat</b> butonuna bas!</div>`;
      } else if (state.status === 'finished') {
        actionHtml = `<div style="font-size:16px; font-weight:800; color:#fde047; text-align:center;">👑 KAZANAN: ${esc(state.winnerName || '-')}!</div>`;
      } else if (isAnimating) {
        actionHtml = `<div style="font-size:12px; color:#fde047; text-align:center;">🎲 <b>${esc(curP ? curP.name : '')}</b> hamlesi oynatılıyor...</div>`;
      } else if (isMyTurn) {
        if (state.phase === 'debt') {
          const minLoan = getMinLoanNeeded(curP);
          const bigLoan = minLoan + 300;
          const canMin = canTakeLoanAmount(curP, minLoan);
          const canBig = canTakeLoanAmount(curP, bigLoan);
          actionHtml = `
            <div class="em-debt-alert">
              ⚠️ <b>${Math.abs(curP.money)}₺</b> açığın var! Kredi çek (Faiz: %${state.interestRate}) veya kendi mülküne tıklayıp sat.
            </div>
            ${canMin ? `<button style="background:#059669;" id="actLoanMin">🏦 Kredi Çek (${minLoan}₺)</button>` : ''}
            ${canBig ? `<button style="background:#2563eb;" id="actLoanBig">🏦 Büyük Kredi (${bigLoan}₺)</button>` : ''}
            <button style="background:#b91c1c;" id="actBankrupt">🏳️ İflas Et</button>
          `;
        } else if (state.phase === 'roll') {
          if (curP.jailTurns > 0) {
            actionHtml = `
              <button style="background:#2563eb;" id="actRoll">🎲 Çift Zar Dene</button>
              ${curP.money >= 50 ? `<button style="background:#d97706;" id="actBail">🔓 50₺ Kefalet Öde</button>` : ''}
            `;
          } else {
            actionHtml = `<button style="background:#059669;" id="actRoll">🎲 Zar At</button>`;
          }
          if (curP.loan > 0 && curP.money >= curP.loan) {
            actionHtml += `<button style="background:#0d9488;" id="actRepayAll">💳 Krediyi Kapat (${curP.loan}₺)</button>`;
          } else if (curP.loan > 0 && curP.money >= 100) {
            actionHtml += `<button style="background:#0d9488;" id="actRepay100">💳 100₺ Borç Öde</button>`;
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
          if (curP.loan > 0 && curP.money >= curP.loan) {
            actionHtml += `<button style="background:#0d9488;" id="actRepayAll">💳 Krediyi Kapat (${curP.loan}₺)</button>`;
          } else if (curP.loan > 0 && curP.money >= 100) {
            actionHtml += `<button style="background:#0d9488;" id="actRepay100">💳 100₺ Borç Öde</button>`;
          }
        }
      } else {
        actionHtml = `<div style="font-size:12px; color:#94a3b8; text-align:center;">⏳ <b>${esc(curP ? curP.name : '')}</b> hamlesini yapıyor...</div>`;
      }

      const d1Face = DICE_FACES[(visualDice[0] || 1) - 1] || '⚀';
      const d2Face = DICE_FACES[(visualDice[1] || 1) - 1] || '⚀';
      const dieCls = isDiceRolling ? 'rolling' : 'landed';

      center.innerHTML = `
        <div class="em-center-top">
          <div style="font-size:12px; font-weight:700; color:${curP ? curP.color : '#60a5fa'};">
            ${state.status === 'playing' ? `🎯 Sıra: ${esc(curP.name)}` : '🏙️ EMLAK KRALI'}
          </div>
          <div style="display:flex; gap:5px; align-items:center;">
            <span style="font-size:10.5px; background:#1e293b; padding:3px 7px; border-radius:10px; color:#93c5fd;">🏦 %${state.interestRate}</span>
            <span style="font-size:10.5px; background:#1e293b; padding:3px 7px; border-radius:10px; color:#fde047;">🅿️ ${state.parkPot}₺</span>
          </div>
        </div>

        <div class="em-dice-row">
          <div class="em-die ${dieCls}" id="emDie1">${d1Face}</div>
          <div style="font-size:16px; font-weight:800; color:#94a3b8;">+</div>
          <div class="em-die ${dieCls}" id="emDie2">${d2Face}</div>
        </div>

        <div class="em-actions">${actionHtml}</div>

        <div class="em-log">
          ${state.log.map(line => `<div>${esc(line)}</div>`).join('')}
        </div>
      `;
      boardEl.appendChild(center);

      const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };
      bind('actRoll', () => dispatchCmd('roll'));
      bind('actBail', () => dispatchCmd('pay_bail'));
      bind('actBuy', () => dispatchCmd('buy'));
      bind('actPass', () => dispatchCmd('pass'));
      bind('actEnd', () => dispatchCmd('end'));
      bind('actBankrupt', () => dispatchCmd('declare_bankrupt'));
      bind('actRepayAll', () => dispatchCmd('repay_loan', 'all'));
      bind('actRepay100', () => dispatchCmd('repay_loan', 100));
      if (curP) {
        const minL = getMinLoanNeeded(curP);
        bind('actLoanMin', () => dispatchCmd('take_loan', minL));
        bind('actLoanBig', () => dispatchCmd('take_loan', minL + 300));
      }

      renderInspector();
    }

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
      clearAnimTimers();
      if (bannerTimer) { clearTimeout(bannerTimer); bannerTimer = null; }
      clearInterval(presenceTimer);
      if (isHost && state.status === 'playing') {
        sendEmlak({ action: 'abort', matchId: currentMatchId });
      }
      sendEmlak({ action: 'leave', id: EXTRA_CLIENT_ID });
    };
  }
})();
