(function () {
  // === ODA SOHBETİ & BİLDİRİM SESLERİ STİLLERİ ===
  if (!document.getElementById('bizimses-chat-css')) {
    const st = document.createElement('style');
    st.id = 'bizimses-chat-css';
    st.textContent = `
      .main-area { min-width: 0; }

      .room-chat-panel {
        width: 280px;
        height: 100vh;
        flex-shrink: 0;
        background: rgba(17, 24, 39, 0.96);
        border-left: 1px solid #1e293b;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        transition: width 0.2s ease;
        z-index: 3;
      }
      .room-chat-panel.collapsed {
        width: 46px;
      }
      .room-chat-panel.collapsed .rc-body,
      .room-chat-panel.collapsed .rc-form,
      .room-chat-panel.collapsed .rc-title-wrap {
        display: none;
      }
      .room-chat-panel.collapsed .rc-header {
        flex-direction: column;
        padding: 12px 4px;
        gap: 10px;
        border-bottom: none;
      }
      .room-chat-panel.collapsed .rc-header-btns {
        flex-direction: column;
        gap: 10px;
      }

      .rc-header {
        padding: 12px 12px;
        background: #1e293b;
        border-bottom: 1px solid #334155;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-shrink: 0;
      }
      .rc-title-wrap {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .rc-title-text {
        font-size: 13px;
        font-weight: 700;
        color: #93c5fd;
        white-space: nowrap;
      }
      .rc-room-sub {
        font-size: 10.5px;
        color: #64748b;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .rc-header-btns {
        display: flex;
        align-items: center;
        gap: 5px;
      }
      .rc-sound-btn {
        background: #1d4ed8;
        color: #e0f2fe;
        padding: 4px 7px;
        font-size: 12px;
        border-radius: 7px;
        border: 1px solid #3b82f6;
      }
      .rc-sound-btn:hover { background: #2563eb; }
      .rc-sound-btn.muted {
        background: #334155;
        color: #94a3b8;
        border-color: #475569;
      }
      .rc-toggle-btn {
        position: relative;
        background: #334155;
        color: #e2e8f0;
        padding: 4px 8px;
        font-size: 12px;
        border-radius: 7px;
      }
      .rc-toggle-btn:hover { background: #475569; }
      .rc-unread-badge {
        position: absolute;
        top: -6px;
        right: -6px;
        background: #ef4444;
        color: #fff;
        font-size: 10px;
        font-weight: 800;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: 10px;
        display: none;
        align-items: center;
        justify-content: center;
        border: 1.5px solid #0f172a;
      }
      .rc-unread-badge.show { display: flex; }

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
        line-height: 1.5;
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
        padding: 9px;
        background: #1e293b;
        border-top: 1px solid #334155;
        display: flex;
        gap: 6px;
        flex-shrink: 0;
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
    `;
    document.head.appendChild(st);
  }

  // === SES MOTORU (GİRİŞ/ÇIKIŞ + OPSİYONEL MESAJ SESİ) ===
  let chatAudioCtx = null;
  function getAudio() {
    if (!chatAudioCtx) {
      chatAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (chatAudioCtx.state === 'suspended') {
      chatAudioCtx.resume().catch(() => {});
    }
    return chatAudioCtx;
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

  let chatSoundEnabled = localStorage.getItem('bizimses_chat_sound') !== 'off';
  function playChatNotify(forcePreview = false) {
    if (!chatSoundEnabled && !forcePreview) return;
    tone(698.46, 0.075, 'sine', 0.13, 0);
    tone(987.77, 0.11, 'triangle', 0.11, 0.065);
  }

  // === YARDIMCILAR ===
  const CHAT_CLIENT_ID = 'ch_' + Math.random().toString(36).slice(2, 9) + '_' + Date.now().toString(36);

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

  // === SOHBET DURUMU ===
  let currentChatRoomId = 'genel';
  let currentMainTab = 'voice';
  let isCollapsed = false;
  let userCollapsedInVoice = false;
  let unreadCount = 0;
  const chatHistoryByRoom = {};

  function getRoomMsgs(roomId) {
    if (!chatHistoryByRoom[roomId]) chatHistoryByRoom[roomId] = [];
    return chatHistoryByRoom[roomId];
  }

  function updateUnreadBadge() {
    const badge = document.getElementById('rcUnreadBadge');
    if (!badge) return;
    if (unreadCount > 0 && isCollapsed) {
      badge.textContent = unreadCount > 99 ? '99+' : String(unreadCount);
      badge.classList.add('show');
    } else {
      badge.classList.remove('show');
    }
  }

  function updateChatSoundBtn() {
    const btn = document.getElementById('rcSoundBtn');
    if (!btn) return;
    btn.textContent = chatSoundEnabled ? '🔔' : '🔕';
    btn.classList.toggle('muted', !chatSoundEnabled);
    btn.title = chatSoundEnabled
      ? 'Mesaj Bildirim Sesi: Açık (Kapatmak için tıkla)'
      : 'Mesaj Bildirim Sesi: Kapalı (Açmak için tıkla)';
  }

  function updateRoomSubLabel() {
    const sub = document.getElementById('rcRoomSub');
    if (!sub) return;
    sub.textContent = `#${currentChatRoomId}`;
  }

  function setCollapsed(collapsed) {
    const panel = document.getElementById('roomChatPanel');
    const toggleBtn = document.getElementById('rcToggleBtn');
    if (!panel || !toggleBtn) return;

    isCollapsed = !!collapsed;
    panel.classList.toggle('collapsed', isCollapsed);

    const iconNode = document.getElementById('rcToggleIcon');
    if (iconNode) iconNode.textContent = isCollapsed ? '💬' : '❯';

    if (!isCollapsed) {
      unreadCount = 0;
      const body = document.getElementById('rcBody');
      if (body) body.scrollTop = body.scrollHeight;
    }
    updateUnreadBadge();
  }

  function renderRoomChat() {
    const body = document.getElementById('rcBody');
    if (!body) return;
    const msgs = getRoomMsgs(currentChatRoomId);

    if (!msgs.length) {
      body.innerHTML = `<div class="rc-empty">💬 <b>#${esc(currentChatRoomId)}</b> odasında henüz mesaj yok.<br>Aşağıdan arkadaşlarına yazabilirsin!</div>`;
      return;
    }

    body.innerHTML = msgs.map(m => {
      const isMine = m.senderId === CHAT_CLIENT_ID;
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
      id: `${CHAT_CLIENT_ID}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      roomId: currentChatRoomId,
      senderId: CHAT_CLIENT_ID,
      senderName: getMyName(),
      text: text.slice(0, 400),
      time: formatHHMM(new Date())
    };

    const arr = getRoomMsgs(currentChatRoomId);
    arr.push(msg);
    if (arr.length > 150) arr.shift();

    input.value = '';
    renderRoomChat();

    if (window.broadcastGameEvent) {
      window.broadcastGameEvent({ game: 'chat', action: 'msg', msg });
    }
  }

  function deleteChatMessage(msgId) {
    const arr = getRoomMsgs(currentChatRoomId);
    const idx = arr.findIndex(m => m.id === msgId && m.senderId === CHAT_CLIENT_ID);
    if (idx === -1) return;

    arr.splice(idx, 1);
    renderRoomChat();

    if (window.broadcastGameEvent) {
      window.broadcastGameEvent({
        game: 'chat',
        action: 'delete',
        roomId: currentChatRoomId,
        msgId,
        senderId: CHAT_CLIENT_ID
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
      if (arr.length > 150) arr.shift();

      playChatNotify();

      if (isCollapsed) {
        unreadCount++;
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

  // === SOHBET PANELİNİ #appScreen SAĞ KENARINA EKLE ===
  function initRoomChatUI() {
    const appScreen = document.getElementById('appScreen');
    if (!appScreen || document.getElementById('roomChatPanel')) return;

    const chatPanel = document.createElement('aside');
    chatPanel.className = 'room-chat-panel';
    chatPanel.id = 'roomChatPanel';
    chatPanel.innerHTML = `
      <div class="rc-header">
        <div class="rc-title-wrap">
          <span class="rc-title-text">💬 Oda Sohbeti</span>
          <span class="rc-room-sub" id="rcRoomSub">#genel</span>
        </div>
        <div class="rc-header-btns">
          <button class="rc-sound-btn" id="rcSoundBtn">🔔</button>
          <button class="rc-toggle-btn" id="rcToggleBtn" title="Sohbeti Aç / Gizle">
            <span id="rcToggleIcon">❯</span>
            <span class="rc-unread-badge" id="rcUnreadBadge">0</span>
          </button>
        </div>
      </div>
      <div class="rc-body" id="rcBody"></div>
      <div class="rc-form">
        <input type="text" id="rcInput" placeholder="Mesaj yaz..." maxlength="400" autocomplete="off">
        <button class="rc-send-btn" id="rcSendBtn">Gönder</button>
      </div>
    `;

    appScreen.appendChild(chatPanel);

    document.getElementById('rcSendBtn').onclick = sendChatMessage;
    document.getElementById('rcInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendChatMessage();
      }
    });
    document.getElementById('rcSoundBtn').onclick = () => {
      chatSoundEnabled = !chatSoundEnabled;
      localStorage.setItem('bizimses_chat_sound', chatSoundEnabled ? 'on' : 'off');
      updateChatSoundBtn();
      if (chatSoundEnabled) playChatNotify(true);
    };
    document.getElementById('rcToggleBtn').onclick = () => {
      const nextState = !isCollapsed;
      if (currentMainTab === 'voice') userCollapsedInVoice = nextState;
      setCollapsed(nextState);
    };

    updateChatSoundBtn();
    updateRoomSubLabel();
    renderRoomChat();
  }
  initRoomChatUI();

  // === SEKME DEĞİŞİMİ: OYUNLARDA OTOMATİK DARALT, SESTE AÇ ===
  if (typeof window.switchMainTab === 'function') {
    const origSwitchMainTab = window.switchMainTab;
    window.switchMainTab = function (tab, ...rest) {
      currentMainTab = tab;
      const res = origSwitchMainTab.call(this, tab, ...rest);
      if (tab === 'games') {
        setCollapsed(true);
      } else {
        setCollapsed(userCollapsedInVoice);
      }
      return res;
    };
  }

  // === SESLİ SOHBET GİRİŞ / ÇIKIŞ SESLERİ VE ODA DEĞİŞİMİ ===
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
      updateRoomSubLabel();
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

  // === P2P MESAJ YÖNLENDİRİCİSİ ===
  const prevRemoteEvent = window.onRemoteGameEvent;
  window.onRemoteGameEvent = function (payload, senderName) {
    if (payload && payload.game === 'chat') {
      handleRemoteChat(payload, senderName);
      return;
    }
    if (prevRemoteEvent) prevRemoteEvent(payload, senderName);
  };
})();
