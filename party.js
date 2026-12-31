(function () {
  // === KUZEN ORTAMI MODÜLÜ: SOUNDBOARD + YOUTUBE WATCH PARTY + KARAR ÇARKI ===
  if (!document.getElementById('bizimses-party-css')) {
    const st = document.createElement('style');
    st.id = 'bizimses-party-css';
    st.textContent = `
      .nav-btn.party-tab {
        background: linear-gradient(135deg, #312e81, #4c1d95);
        border-color: #8b5cf6; color: #ede9fe;
      }
      .nav-btn.party-tab:hover { background: linear-gradient(135deg, #4338ca, #6d28d9); }
      .nav-btn.party-tab.active {
        background: linear-gradient(135deg, #4f46e5, #9333ea);
        border-color: #c4b5fd; color: #fff; box-shadow: 0 0 12px rgba(139,92,246,0.4);
      }

      /* ÜST BAR SOUNDBOARD BUTONU & AÇILIR PANEL */
      .btn-sb-open {
        background: linear-gradient(135deg, #7c3aed, #db2777);
        border: 1px solid #f472b6; color: #fff;
        padding: 4px 10px; font-size: 11.5px; border-radius: 16px;
      }
      .btn-sb-open:hover { filter: brightness(1.12); }

      #sbDrawer {
        display: none; position: fixed; top: 58px; right: 62px; width: 340px;
        background: rgba(15, 23, 42, 0.97); border: 1.5px solid #8b5cf6;
        border-radius: 14px; padding: 12px; z-index: 120;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65);
      }
      #sbDrawer.open { display: block; }
      .sb-head {
        display: flex; align-items: center; justify-content: space-between;
        border-bottom: 1px solid #334155; padding-bottom: 8px; margin-bottom: 10px;
      }
      .sb-grid {
        display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px;
      }
      .sb-btn {
        background: #1e293b; border: 1px solid #334155; color: #f8fafc;
        padding: 9px 8px; border-radius: 9px; font-size: 12px; text-align: left;
        display: flex; align-items: center; gap: 6px; transition: 0.12s;
      }
      .sb-btn:hover { background: #312e81; border-color: #818cf8; transform: translateY(-1px); }
      .sb-btn:active { transform: scale(0.96); }
      .sb-vol-row {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        margin-top: 10px; padding-top: 8px; border-top: 1px solid #334155;
        font-size: 11.5px; color: #cbd5e1;
      }
      .sb-vol-row input[type="range"] { width: 120px; margin: 0; accent-color: #a855f7; }

      #sbToast {
        position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
        background: rgba(88, 28, 135, 0.95); border: 1.5px solid #c084fc;
        color: #fef08a; padding: 7px 16px; border-radius: 20px;
        font-size: 12.5px; font-weight: 700; z-index: 220; display: none;
        box-shadow: 0 8px 24px rgba(0,0,0,0.5); pointer-events: none;
      }

      /* PARTY SEKMESİ (YOUTUBE WATCH PARTY & KARAR ÇARKI) */
      #partyView {
        display: none; flex-direction: column; flex: 1; overflow-y: auto; gap: 12px; padding-right: 4px;
      }
      .party-subtabs {
        display: flex; gap: 8px; flex-wrap: wrap;
        background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 8px;
      }
      .party-subbtn {
        background: #0f172a; color: #cbd5e1; border: 1px solid #334155;
        padding: 8px 14px; font-size: 13px; border-radius: 8px;
      }
      .party-subbtn.active { background: #4f46e5; border-color: #818cf8; color: #fff; }

      /* WATCH PARTY */
      .wp-card {
        background: rgba(15, 23, 42, 0.92); border: 1px solid #334155;
        border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 10px;
      }
      .wp-bar { display: flex; gap: 8px; flex-wrap: wrap; }
      .wp-bar input { margin: 0; flex: 1; min-width: 220px; padding: 9px 11px; font-size: 13px; }
      .wp-player-wrap {
        width: 100%; max-width: 820px; aspect-ratio: 16 / 9; margin: 0 auto;
        background: #020617; border-radius: 12px; border: 2px solid #334155;
        overflow: hidden; position: relative; display: flex; align-items: center; justify-content: center;
      }
      .wp-player-wrap iframe { width: 100%; height: 100%; border: none; }
      .wp-placeholder {
        text-align: center; color: #94a3b8; font-size: 13px; padding: 20px; line-height: 1.6;
      }
      .wp-status {
        font-size: 12px; color: #93c5fd; background: #1e293b; border: 1px solid #334155;
        padding: 7px 11px; border-radius: 8px; display: flex; justify-content: space-between;
        align-items: center; flex-wrap: wrap; gap: 8px;
      }

      /* KARAR ÇARKI */
      .wh-layout {
        display: flex; gap: 18px; flex-wrap: wrap; align-items: flex-start; justify-content: center;
        background: rgba(15, 23, 42, 0.92); border: 1px solid #334155; border-radius: 14px; padding: 16px;
      }
      .wh-stage {
        display: flex; flex-direction: column; align-items: center; gap: 10px;
      }
      .wh-canvas-wrap { position: relative; display: inline-block; }
      .wh-winner {
        min-height: 36px; padding: 8px 16px; border-radius: 10px;
        background: #1e293b; border: 1px solid #475569; color: #fde047;
        font-size: 14px; font-weight: 800; text-align: center; min-width: 280px;
      }
      .wh-panel {
        width: 270px; background: #1e293b; border: 1px solid #334155;
        border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 9px;
      }
      .wh-add-row { display: flex; gap: 6px; }
      .wh-add-row input { margin: 0; padding: 7px 9px; font-size: 12.5px; flex: 1; }
      .wh-presets { display: flex; gap: 5px; flex-wrap: wrap; }
      .wh-preset-btn {
        background: #0f172a; border: 1px solid #475569; color: #cbd5e1;
        padding: 4px 8px; font-size: 11px; border-radius: 6px;
      }
      .wh-preset-btn:hover { background: #334155; color: #fff; }
      .wh-list {
        max-height: 220px; overflow-y: auto; display: flex; flex-direction: column; gap: 5px;
      }
      .wh-item {
        background: #0f172a; border: 1px solid #334155; border-radius: 7px;
        padding: 6px 8px; font-size: 12px; display: flex; align-items: center;
        justify-content: space-between; gap: 6px;
      }
      .wh-del {
        background: #7f1d1d; color: #fecaca; padding: 2px 6px; font-size: 10px; border-radius: 5px;
      }
    `;
    document.head.appendChild(st);
  }

  function esc(text) {
    return String(text || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function getMyName() {
    return (window.getMyUsername ? window.getMyUsername() : 'Oyuncu') || 'Oyuncu';
  }

  function sendParty(payload) {
    if (window.broadcastGameEvent) {
      window.broadcastGameEvent(Object.assign({ game: 'party' }, payload));
    }
  }

  // =========================================================================
  // 1. SOUNDBOARD (WEB AUDIO SENTEZLİ 10 EFEKT — DOSYASIZ & ANINDA SENKRON)
  // =========================================================================
  let sbAudioCtx = null;
  function getAudio() {
    if (!sbAudioCtx) sbAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (sbAudioCtx.state === 'suspended') sbAudioCtx.resume().catch(() => {});
    return sbAudioCtx;
  }

  let sbVolume = Number(localStorage.getItem('bizimses_sb_vol') || 0.75);
  let sbMuted = localStorage.getItem('bizimses_sb_mute') === '1';

  function createNoiseBuffer(ctx, durationSec) {
    const len = Math.floor(ctx.sampleRate * durationSec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function playOsc(ctx, freqStart, freqEnd, dur, type, vol, delay = 0) {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + dur);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol * sbVolume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  function playNoiseBurst(ctx, dur, filterFreq, vol, delay = 0, q = 1.2) {
    const now = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, dur);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(q, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol * sbVolume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  const SOUNDBOARD_ITEMS = [
    { id: 'clap',    icon: '👏', label: 'Alkış' },
    { id: 'badum',   icon: '🥁', label: 'Ba-Dum-Tss' },
    { id: 'drama',   icon: '😱', label: 'Dun Dun Duuun' },
    { id: 'horn',    icon: '🎺', label: 'Hava Kornası' },
    { id: 'goal',    icon: '⚽', label: 'Gol / Zafer!' },
    { id: 'fail',    icon: '💀', label: 'Üzgün Trombon' },
    { id: 'boom',    icon: '💥', label: 'Vine Boom' },
    { id: 'siren',   icon: '🚨', label: 'Polis Sireni' },
    { id: 'cash',    icon: '💰', label: 'Ka-Ching!' },
    { id: 'cricket', icon: '🦗', label: 'Sessizlik...' }
  ];

  function playSoundEffect(id) {
    if (sbMuted || sbVolume <= 0.01) return;
    try {
      const ctx = getAudio();
      if (id === 'clap') {
        for (let i = 0; i < 14; i++) {
          const d = i * 0.075 + Math.random() * 0.03;
          playNoiseBurst(ctx, 0.09, 1100 + Math.random() * 500, 0.24, d, 1.4);
        }
      } else if (id === 'badum') {
        playOsc(ctx, 175, 70, 0.13, 'triangle', 0.35, 0);
        playOsc(ctx, 145, 58, 0.15, 'triangle', 0.35, 0.16);
        playNoiseBurst(ctx, 0.12, 950, 0.25, 0.16, 1.0);
        playNoiseBurst(ctx, 0.7, 5200, 0.26, 0.34, 0.6);
      } else if (id === 'drama') {
        [0, 0.22, 0.44].forEach(d => {
          playOsc(ctx, 196, 196, 0.18, 'sawtooth', 0.22, d);
          playOsc(ctx, 98, 98, 0.18, 'triangle', 0.24, d);
        });
        playOsc(ctx, 155.56, 150, 0.95, 'sawtooth', 0.26, 0.68);
        playOsc(ctx, 77.78, 75, 0.95, 'triangle', 0.28, 0.68);
      } else if (id === 'horn') {
        [0, 0.22, 0.44].forEach((d, idx) => {
          const dur = idx === 2 ? 0.65 : 0.16;
          [440, 446, 554.37, 659.25].forEach(f => playOsc(ctx, f, f * 0.985, dur, 'sawtooth', 0.12, d));
        });
      } else if (id === 'goal') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          playOsc(ctx, f, f, i === 3 ? 0.55 : 0.16, 'triangle', 0.24, i * 0.11);
          playOsc(ctx, f / 2, f / 2, i === 3 ? 0.55 : 0.16, 'sawtooth', 0.11, i * 0.11);
        });
        playNoiseBurst(ctx, 0.9, 1400, 0.16, 0.35, 0.8);
      } else if (id === 'fail') {
        playOsc(ctx, 293.66, 285, 0.28, 'sawtooth', 0.2, 0);
        playOsc(ctx, 277.18, 269, 0.28, 'sawtooth', 0.2, 0.3);
        playOsc(ctx, 261.63, 254, 0.28, 'sawtooth', 0.2, 0.6);
        playOsc(ctx, 246.94, 212, 0.78, 'sawtooth', 0.22, 0.9);
      } else if (id === 'boom') {
        playOsc(ctx, 130, 32, 0.65, 'sine', 0.55, 0);
        playOsc(ctx, 90, 28, 0.55, 'triangle', 0.35, 0);
        playNoiseBurst(ctx, 0.32, 240, 0.25, 0, 0.8);
      } else if (id === 'siren') {
        playOsc(ctx, 640, 960, 0.35, 'sawtooth', 0.16, 0);
        playOsc(ctx, 960, 640, 0.35, 'sawtooth', 0.16, 0.35);
        playOsc(ctx, 640, 960, 0.35, 'sawtooth', 0.16, 0.70);
      } else if (id === 'cash') {
        playOsc(ctx, 1318.5, 1318.5, 0.08, 'sine', 0.22, 0);
        playOsc(ctx, 2093, 2093, 0.45, 'triangle', 0.24, 0.08);
        playNoiseBurst(ctx, 0.12, 3400, 0.14, 0.02, 2.0);
      } else if (id === 'cricket') {
        [0, 0.55].forEach(base => {
          [0, 0.06, 0.12].forEach(step => playOsc(ctx, 4100, 4250, 0.04, 'sine', 0.14, base + step));
        });
      }
    } catch (e) {}
  }

  let toastTimer = null;
  function showSBToast(text) {
    const el = document.getElementById('sbToast');
    if (!el) return;
    el.textContent = text;
    el.style.display = 'block';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.style.display = 'none'; }, 2400);
  }

  let lastSBClick = 0;
  function triggerSoundboard(id) {
    const now = Date.now();
    if (now - lastSBClick < 900) return;
    lastSBClick = now;
    const item = SOUNDBOARD_ITEMS.find(x => x.id === id);
    playSoundEffect(id);
    showSBToast(`🔊 ${getMyName()}: ${item ? item.icon + ' ' + item.label : id}`);
    sendParty({ module: 'soundboard', sfxId: id, senderName: getMyName() });
  }

  // =========================================================================
  // 2. ORTAK YOUTUBE İZLEME (WATCH PARTY)
  // =========================================================================
  let ytApiLoaded = false;
  let ytApiLoading = false;
  const ytApiQueue = [];
  let ytPlayer = null;
  let wpVideoId = null;
  let wpIgnoreUntil = 0;

  function loadYouTubeAPI(cb) {
    if (window.YT && window.YT.Player) { ytApiLoaded = true; cb(); return; }
    ytApiQueue.push(cb);
    if (ytApiLoading) return;
    ytApiLoading = true;
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      ytApiLoaded = true;
      if (prev) try { prev(); } catch (e) {}
      while (ytApiQueue.length) {
        const fn = ytApiQueue.shift();
        try { fn(); } catch (e) {}
      }
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }

  function extractYouTubeId(raw) {
    const str = String(raw || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
    const m = str.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  function setWpStatus(text) {
    const el = document.getElementById('wpStatusText');
    if (el) el.textContent = text;
  }

  function mountOrLoadVideo(videoId, startTime = 0, shouldPlay = true, fromRemote = false) {
    if (!videoId) return;
    wpVideoId = videoId;
    if (fromRemote) wpIgnoreUntil = Date.now() + 1200;

    loadYouTubeAPI(() => {
      const host = document.getElementById('wpPlayerHost');
      if (!host) return;

      if (ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
        if (fromRemote) wpIgnoreUntil = Date.now() + 1200;
        if (shouldPlay) ytPlayer.loadVideoById({ videoId, startSeconds: startTime });
        else ytPlayer.cueVideoById({ videoId, startSeconds: startTime });
        return;
      }

      host.innerHTML = `<div id="wpYtFrame"></div>`;
      ytPlayer = new YT.Player('wpYtFrame', {
        width: '100%',
        height: '100%',
        videoId,
        playerVars: {
          autoplay: shouldPlay ? 1 : 0,
          start: Math.floor(startTime),
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin
        },
        events: {
          onReady: (ev) => {
            if (shouldPlay) ev.target.playVideo();
          },
          onStateChange: (ev) => {
            if (Date.now() < wpIgnoreUntil || !ytPlayer) return;
            const t = Math.round((ytPlayer.getCurrentTime() || 0) * 10) / 10;
            if (ev.data === YT.PlayerState.PLAYING) {
              setWpStatus(`▶️ ${getMyName()} oynattı (${formatSec(t)})`);
              sendParty({ module: 'watch', action: 'sync', videoId: wpVideoId, time: t, playing: true, senderName: getMyName() });
            } else if (ev.data === YT.PlayerState.PAUSED) {
              setWpStatus(`⏸️ ${getMyName()} duraklattı (${formatSec(t)})`);
              sendParty({ module: 'watch', action: 'sync', videoId: wpVideoId, time: t, playing: false, senderName: getMyName() });
            }
          },
          onError: (ev) => {
            if (ev.data === 101 || ev.data === 150) {
              setWpStatus('⚠️ Bu video sahibi tarafından gömülü oynatmaya kapatılmış; başka bir video deneyin!');
            } else {
              setWpStatus('⚠️ Video yüklenemedi (Kod: ' + ev.data + ')');
            }
          }
        }
      });
    });
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function handleWatchPartyRemote(payload, senderName) {
    const who = payload.senderName || senderName || 'Arkadaş';
    if (payload.action === 'load' && payload.videoId) {
      setWpStatus(`🎬 ${who} yeni video açtı!`);
      mountOrLoadVideo(payload.videoId, payload.time || 0, payload.playing !== false, true);
    } else if (payload.action === 'sync' && payload.videoId) {
      if (!ytPlayer || wpVideoId !== payload.videoId) {
        mountOrLoadVideo(payload.videoId, payload.time || 0, !!payload.playing, true);
        setWpStatus(`🔄 ${who} ile senkronize edildi (${formatSec(payload.time)})`);
        return;
      }
      wpIgnoreUntil = Date.now() + 1100;
      const curT = ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
      if (Math.abs(curT - (payload.time || 0)) > 1.8) {
        ytPlayer.seekTo(payload.time || 0, true);
      }
      if (payload.playing) ytPlayer.playVideo();
      else ytPlayer.pauseVideo();
      setWpStatus(`${payload.playing ? '▶️' : '⏸️'} ${who} (${formatSec(payload.time)})`);
    } else if (payload.action === 'req-state') {
      if (wpVideoId && ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
        const playing = ytPlayer.getPlayerState && ytPlayer.getPlayerState() === 1;
        sendParty({
          module: 'watch',
          action: 'sync',
          videoId: wpVideoId,
          time: ytPlayer.getCurrentTime() || 0,
          playing,
          senderName: getMyName()
        });
      }
    }
  }

  // =========================================================================
  // 3. KARAR ÇARKI (KUZEN ÇARKI — P2P CANLI SENKRON)
  // =========================================================================
  const WHEEL_COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#6366f1'];
  const WHEEL_PRESETS = {
    oyun: ['CS2', 'Valorant', 'Minecraft', 'Emlak Kralı', 'Yılan Arenası', 'Tombala'],
    yemek: ['Döner', 'Burger', 'Pizza', 'Pide', 'Çiğköfte', 'Tantuni'],
    ceza: ['Kahve Ismarla', 'Şarkı Söyle', '10 Şınav', 'Profil Foto Seç', 'Pas (Şanslısın)']
  };

  let wheelItems = [...WHEEL_PRESETS.oyun];
  let wheelRot = 0;
  let wheelSpinning = false;
  let wheelRaf = null;

  function drawWheel() {
    const canvas = document.getElementById('whCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2, r = W / 2 - 14;

    ctx.clearRect(0, 0, W, H);

    const n = Math.max(1, wheelItems.length);
    const slice = (Math.PI * 2) / n;

    // Dış halka
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.stroke();

    for (let i = 0; i < n; i++) {
      const startA = wheelRot + i * slice;
      const endA = startA + slice;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, startA, endA);
      ctx.closePath();
      ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Dilim metni
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(startA + slice / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = n > 10 ? 'bold 11px Segoe UI' : 'bold 13px Segoe UI';
      const txt = String(wheelItems[i] || '').slice(0, 16);
      ctx.fillText(txt, r - 14, 5);
      ctx.restore();
    }

    // Orta göbek
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 14px Segoe UI';
    ctx.textAlign = 'center';
    ctx.fillText('🎯', cx, cy + 5);

    // Üst işaretçi ok (-PI/2)
    ctx.beginPath();
    ctx.moveTo(cx - 12, 2);
    ctx.lineTo(cx + 12, 2);
    ctx.lineTo(cx, 26);
    ctx.closePath();
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function renderWheelList() {
    const list = document.getElementById('whList');
    if (!list) return;
    list.innerHTML = wheelItems.map((txt, idx) => `
      <div class="wh-item">
        <span style="display:flex; align-items:center; gap:6px; min-width:0;">
          <span style="width:10px; height:10px; border-radius:50%; background:${WHEEL_COLORS[idx % WHEEL_COLORS.length]}; flex-shrink:0;"></span>
          <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(txt)}</span>
        </span>
        <button class="wh-del" data-wh-del="${idx}" title="Sil">✕</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-wh-del]').forEach(btn => {
      btn.onclick = () => {
        if (wheelSpinning || wheelItems.length <= 2) return;
        wheelItems.splice(Number(btn.dataset.whDel), 1);
        syncWheelItems();
      };
    });
    drawWheel();
  }

  function syncWheelItems() {
    renderWheelList();
    sendParty({ module: 'wheel', action: 'items', items: wheelItems });
  }

  function playWheelSpinAnim(startRot, endRot, duration, winnerText, spinnerName) {
    if (wheelRaf) cancelAnimationFrame(wheelRaf);
    wheelSpinning = true;
    const winEl = document.getElementById('whWinner');
    if (winEl) winEl.textContent = `🎡 ${spinnerName} çarkı çevirdi...`;

    const startTime = performance.now();
    const n = Math.max(1, wheelItems.length);
    const slice = (Math.PI * 2) / n;
    let lastWedge = -1;

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const easeOut = 1 - Math.pow(1 - t, 4);
      wheelRot = startRot + (endRot - startRot) * easeOut;

      const rel = (((-Math.PI / 2) - wheelRot) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const curWedge = Math.floor(rel / slice) % n;
      if (curWedge !== lastWedge) {
        lastWedge = curWedge;
        if (!sbMuted) {
          try { playOsc(getAudio(), 720, 500, 0.035, 'triangle', 0.14, 0); } catch (e) {}
        }
      }

      drawWheel();

      if (t < 1) {
        wheelRaf = requestAnimationFrame(step);
      } else {
        wheelRot = endRot % (Math.PI * 2);
        wheelSpinning = false;
        drawWheel();
        if (winEl) winEl.textContent = `🏆 KAZANAN: ${winnerText}!`;
        playSoundEffect('goal');
      }
    }
    wheelRaf = requestAnimationFrame(step);
  }

  function spinWheelLocal() {
    if (wheelSpinning || wheelItems.length < 2) return;
    const n = wheelItems.length;
    const slice = (Math.PI * 2) / n;
    const winnerIdx = Math.floor(Math.random() * n);
    const jitter = (Math.random() - 0.5) * 0.65;

    const desiredMod = (((-Math.PI / 2) - (winnerIdx + 0.5 + jitter) * slice) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const curMod = ((wheelRot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    let delta = desiredMod - curMod;
    if (delta < 0) delta += Math.PI * 2;

    const spins = 6 + Math.floor(Math.random() * 3);
    const startRot = curMod;
    const endRot = startRot + spins * Math.PI * 2 + delta;
    const duration = 4200;
    const winnerText = wheelItems[winnerIdx];
    const spinnerName = getMyName();

    sendParty({
      module: 'wheel',
      action: 'spin',
      items: wheelItems,
      startRot,
      endRot,
      duration,
      winnerText,
      spinnerName
    });
    playWheelSpinAnim(startRot, endRot, duration, winnerText, spinnerName);
  }

  // =========================================================================
  // 4. ARAYÜZ ENTEGRASYONU (SOL MENÜ SEKME + ÜST BAR SOUNDBOARD)
  // =========================================================================
  function initPartyUI() {
    // 1. Üst bara Soundboard butonu + çekmece + toast
    const topRight = document.querySelector('.top-right-tools');
    if (topRight && !document.getElementById('btnOpenSB')) {
      const sbBtn = document.createElement('button');
      sbBtn.id = 'btnOpenSB';
      sbBtn.className = 'btn-sb-open';
      sbBtn.textContent = '🎛️ Soundboard';
      sbBtn.onclick = () => {
        const dr = document.getElementById('sbDrawer');
        if (dr) dr.classList.toggle('open');
      };
      topRight.insertBefore(sbBtn, topRight.firstChild);
    }

    if (!document.getElementById('sbDrawer')) {
      const drawer = document.createElement('div');
      drawer.id = 'sbDrawer';
      drawer.innerHTML = `
        <div class="sb-head">
          <b style="font-size:13px; color:#c4b5fd;">🎛️ Kuzen Soundboard</b>
          <button style="background:#334155; padding:3px 8px; font-size:11px;" id="sbCloseBtn">✕</button>
        </div>
        <div class="sb-grid">
          ${SOUNDBOARD_ITEMS.map(item => `
            <button class="sb-btn" data-sfx="${item.id}">
              <span>${item.icon}</span><span>${item.label}</span>
            </button>
          `).join('')}
        </div>
        <div class="sb-vol-row">
          <button style="background:${sbMuted ? '#dc2626' : '#334155'}; padding:4px 8px; font-size:11px;" id="sbMuteBtn">${sbMuted ? '🔇 Kapalı' : '🔊 Açık'}</button>
          <input type="range" id="sbVolRange" min="0" max="100" value="${Math.round(sbVolume * 100)}">
        </div>
      `;
      document.body.appendChild(drawer);

      document.getElementById('sbCloseBtn').onclick = () => drawer.classList.remove('open');
      drawer.querySelectorAll('.sb-btn').forEach(btn => {
        btn.onclick = () => triggerSoundboard(btn.dataset.sfx);
      });
      const muteBtn = document.getElementById('sbMuteBtn');
      muteBtn.onclick = () => {
        sbMuted = !sbMuted;
        localStorage.setItem('bizimses_sb_mute', sbMuted ? '1' : '0');
        muteBtn.textContent = sbMuted ? '🔇 Kapalı' : '🔊 Açık';
        muteBtn.style.background = sbMuted ? '#dc2626' : '#334155';
      };
      document.getElementById('sbVolRange').oninput = (e) => {
        sbVolume = Number(e.target.value) / 100;
        localStorage.setItem('bizimses_sb_vol', String(sbVolume));
      };
    }

    if (!document.getElementById('sbToast')) {
      const toast = document.createElement('div');
      toast.id = 'sbToast';
      document.body.appendChild(toast);
    }

    // 2. Sol menüye "🎉 İzle & Çark" sekmesi
    const navTabs = document.querySelector('.nav-tabs');
    if (navTabs && !document.getElementById('tabPartyBtn')) {
      const btn = document.createElement('button');
      btn.id = 'tabPartyBtn';
      btn.className = 'nav-btn party-tab';
      btn.textContent = '🎉 İzle & Çark';
      btn.onclick = () => window.switchMainTab('party');
      navTabs.appendChild(btn);
    }

    // 3. Ana alana #partyView ekle
    const mainArea = document.querySelector('.main-area');
    if (mainArea && !document.getElementById('partyView')) {
      const view = document.createElement('div');
      view.id = 'partyView';
      view.innerHTML = `
        <div class="party-subtabs">
          <button class="party-subbtn active" id="subWatchBtn">🎬 YouTube Watch Party</button>
          <button class="party-subbtn" id="subWheelBtn">🎡 Kuzen Karar Çarkı</button>
        </div>

        <!-- YOUTUBE WATCH PARTY -->
        <div id="wpSection" class="wp-card">
          <div class="wp-bar">
            <input type="text" id="wpUrlInput" placeholder="YouTube linki yapıştır (örn: https://youtu.be/...)">
            <button style="background:#dc2626;" id="wpLoadBtn">▶️ Herkeste Aç</button>
            <button style="background:#2563eb;" id="wpSyncBtn">🔄 Zamanı Eşitle</button>
          </div>
          <div class="wp-status">
            <span id="wpStatusText">🎬 Bir YouTube linki yapıştır, odadaki herkes 1080p senkronize izlesin!</span>
            <span style="font-size:11px; color:#64748b;">Oynat / Durdur / İleri Sar herkeste eşleşir</span>
          </div>
          <div class="wp-player-wrap" id="wpPlayerHost">
            <div class="wp-placeholder">
              <div style="font-size:38px; margin-bottom:6px;">🍿📺</div>
              Yukarıya bir YouTube linki yapıştırıp <b>Herkeste Aç</b> butonuna bas!
            </div>
          </div>
        </div>

        <!-- KARAR ÇARKI -->
        <div id="whSection" class="wh-layout" style="display:none;">
          <div class="wh-stage">
            <div class="wh-canvas-wrap">
              <canvas id="whCanvas" width="370" height="370"></canvas>
            </div>
            <div class="wh-winner" id="whWinner">🎡 Çevirmeye hazır!</div>
            <button style="background:linear-gradient(135deg,#059669,#10b981); padding:11px 28px; font-size:14px;" id="whSpinBtn">🎲 Çarkı Çevir!</button>
          </div>

          <div class="wh-panel">
            <div style="font-size:13px; font-weight:700; color:#fde047;">📝 Seçenekler (Odada Ortak)</div>
            <div class="wh-presets">
              <button class="wh-preset-btn" data-preset="oyun">🎮 Oyun</button>
              <button class="wh-preset-btn" data-preset="yemek">🍕 Yemek</button>
              <button class="wh-preset-btn" data-preset="ceza">🎲 İddia/Ceza</button>
            </div>
            <div class="wh-add-row">
              <input type="text" id="whAddInput" placeholder="Yeni seçenek ekle..." maxlength="24">
              <button style="background:#2563eb; padding:7px 11px;" id="whAddBtn">+</button>
            </div>
            <div class="wh-list" id="whList"></div>
          </div>
        </div>
      `;
      mainArea.appendChild(view);

      // Alt sekmeler
      const subWatch = document.getElementById('subWatchBtn');
      const subWheel = document.getElementById('subWheelBtn');
      const wpSec = document.getElementById('wpSection');
      const whSec = document.getElementById('whSection');

      subWatch.onclick = () => {
        subWatch.classList.add('active'); subWheel.classList.remove('active');
        wpSec.style.display = 'flex'; whSec.style.display = 'none';
      };
      subWheel.onclick = () => {
        subWheel.classList.add('active'); subWatch.classList.remove('active');
        whSec.style.display = 'flex'; wpSec.style.display = 'none';
        renderWheelList();
      };

      // Watch Party butonları
      const loadFromInput = () => {
        const inp = document.getElementById('wpUrlInput');
        const vid = extractYouTubeId(inp.value);
        if (!vid) { setWpStatus('❌ Geçerli bir YouTube linki gir!'); return; }
        inp.value = '';
        setWpStatus(`🎬 ${getMyName()} videoyu başlattı!`);
        mountOrLoadVideo(vid, 0, true, false);
        sendParty({ module: 'watch', action: 'load', videoId: vid, time: 0, playing: true, senderName: getMyName() });
      };
      document.getElementById('wpLoadBtn').onclick = loadFromInput;
      document.getElementById('wpUrlInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') loadFromInput();
      });
      document.getElementById('wpSyncBtn').onclick = () => {
        if (wpVideoId && ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
          const t = Math.round((ytPlayer.getCurrentTime() || 0) * 10) / 10;
          const playing = ytPlayer.getPlayerState && ytPlayer.getPlayerState() === 1;
          setWpStatus(`🔄 ${getMyName()} zamanı eşitledi (${formatSec(t)})`);
          sendParty({ module: 'watch', action: 'sync', videoId: wpVideoId, time: t, playing, senderName: getMyName() });
        } else {
          sendParty({ module: 'watch', action: 'req-state' });
          setWpStatus('🔄 Odadaki aktif video isteniyor...');
        }
      };

      // Çark butonları
      document.getElementById('whSpinBtn').onclick = spinWheelLocal;
      const addWheelOpt = () => {
        if (wheelSpinning) return;
        const inp = document.getElementById('whAddInput');
        const val = inp.value.trim();
        if (!val || wheelItems.length >= 14) return;
        wheelItems.push(val);
        inp.value = '';
        syncWheelItems();
      };
      document.getElementById('whAddBtn').onclick = addWheelOpt;
      document.getElementById('whAddInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addWheelOpt();
      });
      view.querySelectorAll('.wh-preset-btn').forEach(b => {
        b.onclick = () => {
          if (wheelSpinning) return;
          wheelItems = [...(WHEEL_PRESETS[b.dataset.preset] || WHEEL_PRESETS.oyun)];
          syncWheelItems();
        };
      });

      renderWheelList();
    }
  }
  initPartyUI();

  // Sekme geçişini bağla
  if (typeof window.switchMainTab === 'function') {
    const prevSwitchTab = window.switchMainTab;
    window.switchMainTab = function (tab, ...rest) {
      const partyView = document.getElementById('partyView');
      const tabPartyBtn = document.getElementById('tabPartyBtn');
      const voiceView = document.getElementById('voiceView');
      const gamesView = document.getElementById('gamesView');
      const tabVoiceBtn = document.getElementById('tabVoiceBtn');
      const tabGamesBtn = document.getElementById('tabGamesBtn');

      if (tab === 'party') {
        if (window.GameCenter) window.GameCenter.stopCurrent();
        if (voiceView) voiceView.style.display = 'none';
        if (gamesView) gamesView.style.display = 'none';
        if (partyView) partyView.style.display = 'flex';
        if (tabVoiceBtn) tabVoiceBtn.classList.remove('active');
        if (tabGamesBtn) tabGamesBtn.classList.remove('active');
        if (tabPartyBtn) tabPartyBtn.classList.add('active');
        sendParty({ module: 'watch', action: 'req-state' });
        drawWheel();
        return;
      }

      if (partyView) partyView.style.display = 'none';
      if (tabPartyBtn) tabPartyBtn.classList.remove('active');
      return prevSwitchTab.call(this, tab, ...rest);
    };
  }

  // P2P olaylarını dinle
  const prevRemote = window.onRemoteGameEvent;
  window.onRemoteGameEvent = function (payload, senderName) {
    if (payload && payload.game === 'party') {
      if (payload.module === 'soundboard' && payload.sfxId) {
        const item = SOUNDBOARD_ITEMS.find(x => x.id === payload.sfxId);
        playSoundEffect(payload.sfxId);
        showSBToast(`🔊 ${payload.senderName || senderName}: ${item ? item.icon + ' ' + item.label : payload.sfxId}`);
      } else if (payload.module === 'watch') {
        handleWatchPartyRemote(payload, senderName);
      } else if (payload.module === 'wheel') {
        if (payload.action === 'items' && Array.isArray(payload.items)) {
          wheelItems = payload.items.slice(0, 14);
          renderWheelList();
        } else if (payload.action === 'spin') {
          if (Array.isArray(payload.items)) {
            wheelItems = payload.items.slice(0, 14);
            renderWheelList();
          }
          playWheelSpinAnim(
            payload.startRot || 0,
            payload.endRot || 20,
            payload.duration || 4200,
            payload.winnerText || '?',
            payload.spinnerName || senderName || 'Arkadaş'
          );
        }
      }
      return;
    }
    if (prevRemote) prevRemote(payload, senderName);
  };
})();
