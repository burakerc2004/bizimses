(function () {
  // === ONLINE EMLAK KRALI — GERÇEK İZOMETRİK 3D TAHTA, ZAR, PİYON & EV/OTEL MOTORU ===
  const PAWN_TYPES = [
    { id: 'pawn',   label: 'Klasik Piyon',   icon: '♟️' },
    { id: 'car',    label: 'Spor Araba',     icon: '🚗' },
    { id: 'hat',    label: 'Silindir Şapka', icon: '🎩' },
    { id: 'rocket', label: 'Roket',          icon: '🚀' },
    { id: 'crown',  label: 'Kral Tacı',      icon: '👑' },
    { id: 'gem',    label: 'Elmas',          icon: '💎' }
  ];

  const PAWN_MAP = {};
  PAWN_TYPES.forEach(p => { PAWN_MAP[p.id] = p; });

  const TILE_SIZE = 50; // 11x11 tahta = 550x550 dünya birimi

  function isAvailable() {
    if (typeof window.THREE === 'undefined') return false;
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  function tileGridRC(idx) {
    if (idx <= 10) return { row: 10, col: 10 - idx };
    if (idx <= 20) return { row: 10 - (idx - 10), col: 0 };
    if (idx <= 30) return { row: 0, col: idx - 20 };
    return { row: idx - 30, col: 10 };
  }

  function tileWorldCoords(idx) {
    const { row, col } = tileGridRC(idx);
    return {
      x: (col - 5) * TILE_SIZE,
      z: (row - 5) * TILE_SIZE
    };
  }

  function tileRotationY(idx) {
    if (idx <= 10) return 0;
    if (idx <= 19) return -Math.PI / 2;
    if (idx <= 30) return Math.PI;
    return Math.PI / 2;
  }

  // Yüksek çözünürlüklü 3D zar yüzü dokusu (1-6)
  function createDieFaceTexture(num) {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, size, size);

    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.28, size / 2, size / 2, size * 0.72);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(1, 'rgba(148,163,184,0.38)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, size - 6, size - 6);

    const pipPos = {
      1: [[0.5, 0.5]],
      2: [[0.28, 0.28], [0.72, 0.72]],
      3: [[0.26, 0.26], [0.5, 0.5], [0.74, 0.74]],
      4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
      5: [[0.26, 0.26], [0.74, 0.26], [0.5, 0.5], [0.26, 0.74], [0.74, 0.74]],
      6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]]
    };

    const coords = pipPos[num] || pipPos[1];
    const radius = num === 1 ? 16 : 11.5;

    coords.forEach(([px, py]) => {
      const cx = px * size;
      const cy = py * size;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = num === 1 ? '#dc2626' : '#0f172a';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx - radius * 0.25, cy - radius * 0.25, radius * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fill();
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  // Three.js BoxGeometry yüz sırası: 0:+X(3), 1:-X(4), 2:+Y(1), 3:-Y(6), 4:+Z(2), 5:-Z(5)
  function getTargetDieQuaternion(num) {
    const eulerMap = {
      1: new THREE.Euler(0, 0, 0),
      2: new THREE.Euler(-Math.PI / 2, 0, 0),
      3: new THREE.Euler(0, 0, Math.PI / 2),
      4: new THREE.Euler(0, 0, -Math.PI / 2),
      5: new THREE.Euler(Math.PI / 2, 0, 0),
      6: new THREE.Euler(Math.PI, 0, 0)
    };
    const q = new THREE.Quaternion();
    q.setFromEuler(eulerMap[num] || eulerMap[1]);
    return q;
  }

  // 40 karelik tahtanın her bir karesi için keskin 256x256 doku
  function createTileTexture(def, groups, maxAniso) {
    const S = 256;
    const canvas = document.createElement('canvas');
    canvas.width = S;
    canvas.height = S;
    const ctx = canvas.getContext('2d');

    const isCorner = (def.idx % 10 === 0);
    ctx.fillStyle = isCorner ? '#172554' : '#1e293b';
    ctx.fillRect(0, 0, S, S);

    // Üst şerit (tahtanın iç kenarına bakar — 3D ev/oteller buraya oturur)
    let barColor = '#334155';
    if (def.group && groups[def.group]) barColor = groups[def.group].color;
    else if (isCorner) barColor = '#1d4ed8';
    else if (def.type === 'chance') barColor = '#d97706';
    else if (def.type === 'chest') barColor = '#0891b2';
    else if (def.type === 'tax') barColor = '#dc2626';

    const barH = isCorner ? 34 : 56;
    ctx.fillStyle = barColor;
    ctx.fillRect(0, 0, S, barH);

    // Şerit altı ayırıcı çizgi
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(0, barH, S, 3);

    // Kare dış çerçevesi
    ctx.strokeStyle = isCorner ? '#60a5fa' : '#475569';
    ctx.lineWidth = isCorner ? 8 : 6;
    ctx.strokeRect(3, 3, S - 6, S - 6);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // İkon + Semt Adı + Fiyat
    const icon = def.icon || (def.type === 'station' ? '🚂' : (def.type === 'util' ? (def.idx === 12 ? '⚡' : '💧') : ''));
    const name = String(def.name || '');

    if (icon) {
      ctx.font = isCorner ? '62px Segoe UI Emoji, Segoe UI, sans-serif' : '50px Segoe UI Emoji, Segoe UI, sans-serif';
      ctx.fillText(icon, S / 2, isCorner ? 110 : 112);
    }

    // Yazıyı kareye sığdır
    let fontSize = name.length > 10 ? 28 : (name.length > 7 ? 33 : 38);
    ctx.font = `800 ${fontSize}px Segoe UI, sans-serif`;
    while (ctx.measureText(name).width > S - 26 && fontSize > 20) {
      fontSize -= 2;
      ctx.font = `800 ${fontSize}px Segoe UI, sans-serif`;
    }
    ctx.fillStyle = isCorner ? '#fef08a' : '#f8fafc';
    ctx.fillText(name, S / 2, icon ? (isCorner ? 178 : 172) : 134);

    // Alt fiyat / vergi etiketi
    const sub = def.price ? `${def.price}₺` : (def.amount ? `-${def.amount}₺` : (def.idx === 0 ? '+MAAŞ' : ''));
    if (sub) {
      ctx.font = '700 30px Segoe UI, sans-serif';
      ctx.fillStyle = def.amount ? '#fca5a5' : (def.idx === 0 ? '#34d399' : '#93c5fd');
      ctx.fillText(sub, S / 2, 222);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = Math.min(8, maxAniso || 4);
    return tex;
  }

  // Tahtanın orta çuha dokusu
  function createCenterFeltTexture(maxAniso) {
    const S = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = S;
    canvas.height = S;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(S / 2, S / 2, 60, S / 2, S / 2, S * 0.65);
    grad.addColorStop(0, '#0f3d2e');
    grad.addColorStop(0.65, '#0b2924');
    grad.addColorStop(1, '#071822');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, S, S);

    // İç altın süs çerçevesi
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.lineWidth = 6;
    ctx.strokeRect(32, 32, S - 64, S - 64);
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.22)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, S - 96, S - 96);

    // Ortadaki zar alanı halkası
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, 165, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.34)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Başlık & köşe kart destesi süsleri
    ctx.save();
    ctx.translate(S / 2, 175);
    ctx.fillStyle = 'rgba(253, 224, 71, 0.88)';
    ctx.font = '900 58px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('EMLAK KRALI', 0, 0);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.72)';
    ctx.font = '700 24px Segoe UI, sans-serif';
    ctx.fillText('BİZİMTAYFA 3D MASA', 0, 42);
    ctx.restore();

    // Şans & Hazine dekoratif kart alanları
    function drawDeckBox(x, y, rot, color, label, emoji) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 5;
      ctx.fillRect(-100, -64, 200, 128);
      ctx.strokeRect(-100, -64, 200, 128);
      ctx.textAlign = 'center';
      ctx.font = '44px Segoe UI Emoji, sans-serif';
      ctx.fillText(emoji, 0, -6);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 22px Segoe UI, sans-serif';
      ctx.fillText(label, 0, 40);
      ctx.restore();
    }
    drawDeckBox(225, 790, -0.35, '#f59e0b', 'ŞANS', '🎲');
    drawDeckBox(799, 790, 0.35, '#06b6d4', 'HAZİNE', '📦');

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = Math.min(8, maxAniso || 4);
    return tex;
  }

  // 3D Ev ve Otel Modelleri
  function createHouseMesh() {
    const g = new THREE.Group();
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 6.5, 7.5),
      new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.4, metalness: 0.1 })
    );
    wall.position.y = 3.25;
    wall.castShadow = true;
    wall.receiveShadow = true;
    g.add(wall);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(6.8, 5, 4),
      new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.5 })
    );
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 9;
    roof.castShadow = true;
    g.add(roof);
    return g;
  }

  function createHotelMesh() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(17, 11.5, 9.5),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.15 })
    );
    body.position.y = 5.75;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(18.5, 2.2, 10.8),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.3, metalness: 0.55 })
    );
    roof.position.y = 12.4;
    roof.castShadow = true;
    g.add(roof);
    return g;
  }

  // 6 Farklı Low-Poly 3D Piyon Oluşturucu
  function buildPawnModel(type, hexColor) {
    const group = new THREE.Group();
    const color = new THREE.Color(hexColor || '#22c55e');

    const mainMat = new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.3 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.35 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25, metalness: 0.65 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.2 });

    if (type === 'car') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(20, 5.5, 11), mainMat);
      body.position.y = 5.2;
      group.add(body);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(10, 4.8, 9), accentMat);
      cabin.position.set(-1.2, 10, 0);
      group.add(cabin);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(9, 1.3, 8.2), mainMat);
      roof.position.set(-1.2, 12.8, 0);
      group.add(roof);
      const wheelGeo = new THREE.CylinderGeometry(2.8, 2.8, 2, 14);
      wheelGeo.rotateX(Math.PI / 2);
      [[-6, 2.8, 5.8], [6, 2.8, 5.8], [-6, 2.8, -5.8], [6, 2.8, -5.8]].forEach(([x, y, z]) => {
        const w = new THREE.Mesh(wheelGeo, darkMat);
        w.position.set(x, y, z);
        group.add(w);
      });
      const lightGeo = new THREE.BoxGeometry(1.2, 1.8, 2);
      [-3.2, 3.2].forEach(z => {
        const hl = new THREE.Mesh(lightGeo, goldMat);
        hl.position.set(10.2, 5.5, z);
        group.add(hl);
      });
    } else if (type === 'hat') {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 12, 2.2, 20), mainMat);
      brim.position.y = 1.1;
      group.add(brim);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 7.2, 15, 20), mainMat);
      crown.position.y = 9.5;
      group.add(crown);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(7.7, 7.4, 2.8, 20), goldMat);
      band.position.y = 3.8;
      group.add(band);
      const topCap = new THREE.Mesh(new THREE.CylinderGeometry(8.3, 8.3, 1, 20), accentMat);
      topCap.position.y = 17.2;
      group.add(topCap);
    } else if (type === 'rocket') {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.8, 15, 16), accentMat);
      body.position.y = 10;
      group.add(body);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(5.2, 8.5, 16), mainMat);
      nose.position.y = 21.8;
      group.add(nose);
      const win = new THREE.Mesh(new THREE.SphereGeometry(2.1, 12, 10), mainMat);
      win.position.set(0, 12.2, 4.8);
      group.add(win);
      const finGeo = new THREE.BoxGeometry(2, 7.5, 5.5);
      for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const fin = new THREE.Mesh(finGeo, mainMat);
        fin.position.set(Math.sin(ang) * 6.2, 4.8, Math.cos(ang) * 6.2);
        fin.rotation.y = ang;
        group.add(fin);
      }
      const flame = new THREE.Mesh(new THREE.ConeGeometry(3.6, 5.2, 12), goldMat);
      flame.rotation.x = Math.PI;
      flame.position.y = 2.2;
      group.add(flame);
    } else if (type === 'crown') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(9.8, 8.6, 6.5, 18), mainMat);
      base.position.y = 3.2;
      group.add(base);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(9.2, 1.2, 8, 20), goldMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 6.4;
      group.add(rim);
      const spikeGeo = new THREE.ConeGeometry(2.7, 8.2, 8);
      const pearlGeo = new THREE.SphereGeometry(1.5, 10, 10);
      for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5;
        const sx = Math.cos(ang) * 7.8;
        const sz = Math.sin(ang) * 7.8;
        const sp = new THREE.Mesh(spikeGeo, goldMat);
        sp.position.set(sx, 10, sz);
        group.add(sp);
        const pearl = new THREE.Mesh(pearlGeo, accentMat);
        pearl.position.set(sx, 14.5, sz);
        group.add(pearl);
      }
    } else if (type === 'gem') {
      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 9.5, 3.2, 14), darkMat);
      pedestal.position.y = 1.6;
      group.add(pedestal);
      const gemMat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.12,
        metalness: 0.45,
        emissive: color.clone().multiplyScalar(0.18)
      });
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(9, 0), gemMat);
      crystal.scale.set(0.95, 1.32, 0.95);
      crystal.position.y = 15.5;
      crystal.name = 'spinGem';
      group.add(crystal);
    } else {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 10.5, 3.5, 18), mainMat);
      base.position.y = 1.8;
      group.add(base);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(4, 7.6, 12.5, 18), mainMat);
      body.position.y = 9.5;
      group.add(body);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(4.8, 1.4, 10, 18), accentMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 15.8;
      group.add(collar);
      const head = new THREE.Mesh(new THREE.SphereGeometry(5.8, 16, 14), mainMat);
      head.position.y = 21.2;
      group.add(head);
    }

    group.traverse(c => {
      if (c.isMesh) {
        c.castShadow = true;
        c.receiveShadow = true;
      }
    });

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(10.5, 18),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.45;

    const wrapper = new THREE.Group();
    wrapper.add(shadow);
    wrapper.add(group);
    wrapper.userData.model = group;
    wrapper.userData.shadow = shadow;
    return wrapper;
  }

  // === ANA İZOMETRİK 3D TAHTA SAHNESİ ===
  function createBoard3D(canvasHost, opts) {
    if (!isAvailable() || !canvasHost) return null;

    const boardDef = (opts && opts.boardDef) || [];
    const groups = (opts && opts.groups) || {};
    const onTileClick = (opts && opts.onTileClick) || null;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 20, 3500);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'default' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';

    canvasHost.innerHTML = '';
    canvasHost.appendChild(renderer.domElement);

    const maxAniso = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4;

    // Işıklandırma + Gerçek Gölge
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 0.85);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.92);
    dirLight.position.set(280, 560, 260);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 100;
    dirLight.shadow.camera.far = 1500;
    const sc = 360;
    dirLight.shadow.camera.left = -sc;
    dirLight.shadow.camera.right = sc;
    dirLight.shadow.camera.top = sc;
    dirLight.shadow.camera.bottom = -sc;
    dirLight.shadow.bias = -0.0012;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.32);
    rimLight.position.set(-320, 260, -280);
    scene.add(rimLight);

    // === 1. KALIN 3D MASA TABANI VE YEŞİL ÇUHA MERKEZ ===
    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    const outerFrame = new THREE.Mesh(
      new THREE.BoxGeometry(588, 22, 588),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.25 })
    );
    outerFrame.position.y = -11.5;
    outerFrame.receiveShadow = true;
    boardGroup.add(outerFrame);

    // Altın masa kenar şeridi
    const goldTrim = new THREE.Mesh(
      new THREE.BoxGeometry(592, 3.5, 592),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.65 })
    );
    goldTrim.position.y = -3.5;
    boardGroup.add(goldTrim);

    const centerFeltTex = createCenterFeltTexture(maxAniso);
    const centerFelt = new THREE.Mesh(
      new THREE.PlaneGeometry(450, 450),
      new THREE.MeshStandardMaterial({ map: centerFeltTex, roughness: 0.85, metalness: 0.04 })
    );
    centerFelt.rotation.x = -Math.PI / 2;
    centerFelt.position.y = 0.05;
    centerFelt.receiveShadow = true;
    boardGroup.add(centerFelt);

    // === 2. 40 KARELİ 3D DÖŞEME + EV/OTEL & SAHİP ŞERİTLERİ ===
    const tileHitMeshes = [];
    const tileSlots = [];
    const tileTextures = [];

    const tileTopGeo = new THREE.PlaneGeometry(TILE_SIZE - 1.2, TILE_SIZE - 1.2);
    const tileBaseGeo = new THREE.BoxGeometry(TILE_SIZE - 1, 2, TILE_SIZE - 1);
    const tileBaseMat = new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.8 });

    boardDef.forEach(def => {
      const { x, z } = tileWorldCoords(def.idx);
      const rotY = tileRotationY(def.idx);

      const tg = new THREE.Group();
      tg.position.set(x, 0, z);
      tg.rotation.y = rotY;
      boardGroup.add(tg);

      const base = new THREE.Mesh(tileBaseGeo, tileBaseMat);
      base.position.y = -1;
      base.receiveShadow = true;
      tg.add(base);

      const tex = createTileTexture(def, groups, maxAniso);
      tileTextures.push(tex);
      const topMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62, metalness: 0.06 });
      const topMesh = new THREE.Mesh(tileTopGeo, topMat);
      topMesh.rotation.x = -Math.PI / 2;
      topMesh.position.y = 0.1;
      topMesh.receiveShadow = true;
      topMesh.userData.tileIdx = def.idx;
      tg.add(topMesh);
      tileHitMeshes.push(topMesh);

      const propGroup = new THREE.Group();
      tg.add(propGroup);

      tileSlots[def.idx] = {
        group: tg,
        propGroup,
        ownerId: null,
        ownerColor: null,
        houses: -1
      };
    });

    // Seçili kare (altın) ve yürüme parlaması (mavi) 3D çerçeveleri
    function makeHighlightFrame(hexColor, yPos) {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: hexColor, transparent: true, opacity: 0.92 });
      const w = TILE_SIZE - 0.5;
      const t = 2.6;
      const h = 1.6;
      const bars = [
        [w, h, t, 0, yPos, -w / 2 + t / 2],
        [w, h, t, 0, yPos,  w / 2 - t / 2],
        [t, h, w, -w / 2 + t / 2, yPos, 0],
        [t, h, w,  w / 2 - t / 2, yPos, 0]
      ];
      bars.forEach(([bw, bh, bd, bx, by, bz]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
        m.position.set(bx, by, bz);
        g.add(m);
      });
      g.visible = false;
      boardGroup.add(g);
      return g;
    }

    const selectFrame = makeHighlightFrame(0xfde047, 1.0);
    const glowFrame = makeHighlightFrame(0x38bdf8, 1.5);

    // === 3. 3D ZARLAR (ORTA ÇUHA ALANINDA) ===
    const dieSize = 34;
    const faceOrder = [3, 4, 1, 6, 2, 5];
    const dieTextures = faceOrder.map(n => createDieFaceTexture(n));
    const dieMaterials = dieTextures.map(tex => new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.25,
      metalness: 0.08
    }));
    const dieGeo = new THREE.BoxGeometry(dieSize, dieSize, dieSize);

    function makeDieObj(yaw) {
      const container = new THREE.Group();
      const mesh = new THREE.Mesh(dieGeo, dieMaterials);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      container.add(mesh);

      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(dieSize * 0.62, 20),
        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.35;
      boardGroup.add(shadow);
      boardGroup.add(container);

      return {
        container,
        mesh,
        shadow,
        baseYaw: yaw,
        targetVal: 1,
        targetQuat: getTargetDieQuaternion(1),
        startQuat: new THREE.Quaternion(),
        spinAxis: new THREE.Vector3(1, 0.7, 0.4).normalize(),
        spinTurns: 4,
        scatterX: 0,
        scatterZ: 0
      };
    }

    const diceObjs = [makeDieObj(-0.2), makeDieObj(0.25)];
    let diceAnim = { active: false, start: 0, dur: 640 };

    // Aktif sıra oyuncusu halkası
    const turnRing = new THREE.Mesh(
      new THREE.RingGeometry(11.5, 14.8, 24),
      new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false })
    );
    turnRing.rotation.x = -Math.PI / 2;
    turnRing.position.y = 0.65;
    turnRing.visible = false;
    boardGroup.add(turnRing);

    const pawns = new Map();
    let activeTurnPlayerId = null;

    // === 4. MOUSE İLE 360° DÖNDÜRME + YAKINLAŞTIRMA + KAREYE TIKLAMA ===
    const DEFAULT_CAM = { azimuth: 0.42, polar: 0.78, radius: 790 };
    let cam = { ...DEFAULT_CAM };
    let targetCam = { ...DEFAULT_CAM };

    const raycaster = new THREE.Raycaster();
    const ndcVec = new THREE.Vector2();

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let movedDist = 0;

    function updateCameraPos() {
      const sinP = Math.sin(cam.polar);
      camera.position.set(
        cam.radius * sinP * Math.sin(cam.azimuth),
        cam.radius * Math.cos(cam.polar),
        cam.radius * sinP * Math.cos(cam.azimuth)
      );
      camera.lookAt(0, 0, 0);
    }

    function onPointerDown(e) {
      if (e.button !== undefined && e.button !== 0 && e.button !== 2) return;
      isDragging = true;
      movedDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      movedDist += Math.hypot(dx, dy);

      targetCam.azimuth -= dx * 0.0085;
      targetCam.polar = Math.max(0.18, Math.min(1.22, targetCam.polar - dy * 0.0065));
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';

      // Sürükleme değilse (tıklamaysa) 3D kare seç
      if (movedDist < 7 && onTileClick) {
        const rect = renderer.domElement.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          ndcVec.set(
            ((e.clientX - rect.left) / rect.width) * 2 - 1,
            -((e.clientY - rect.top) / rect.height) * 2 + 1
          );
          raycaster.setFromCamera(ndcVec, camera);
          const hits = raycaster.intersectObjects(tileHitMeshes, false);
          if (hits.length > 0 && hits[0].object.userData.tileIdx !== undefined) {
            onTileClick(hits[0].object.userData.tileIdx);
          }
        }
      }
    }

    function onWheel(e) {
      e.preventDefault();
      targetCam.radius = Math.max(430, Math.min(1250, targetCam.radius + e.deltaY * 0.55));
    }

    function onContextMenu(e) { e.preventDefault(); }

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });
    renderer.domElement.addEventListener('contextmenu', onContextMenu);

    // === 5. BOYUTLANDIRMA VE DURUM SENKRONU ===
    let width = 1;
    let height = 1;
    let enabled = true;
    let destroyed = false;
    let rafId = null;

    function syncSize() {
      const rect = canvasHost.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      const nw = Math.round(rect.width);
      const nh = Math.round(rect.height);
      if (nw !== width || nh !== height) {
        width = nw;
        height = nh;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      }
    }

    function disposeObject(obj) {
      obj.traverse(child => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) child.material.forEach(m => m.dispose());
          else child.material.dispose();
        }
      });
    }

    function updateTileStructures(state) {
      const playerMap = {};
      (state.players || []).forEach(p => { playerMap[p.id] = p; });

      (state.tiles || []).forEach(t => {
        const slot = tileSlots[t.idx];
        if (!slot) return;
        const owner = t.owner ? playerMap[t.owner] : null;
        const ownerColor = owner ? owner.color : null;
        const houses = t.houses || 0;

        if (slot.ownerId === (t.owner || null) && slot.ownerColor === ownerColor && slot.houses === houses) {
          return;
        }

        // Eski yapıları temizle
        while (slot.propGroup.children.length) {
          const ch = slot.propGroup.children[0];
          slot.propGroup.remove(ch);
          disposeObject(ch);
        }

        slot.ownerId = t.owner || null;
        slot.ownerColor = ownerColor;
        slot.houses = houses;

        // Sahip renk şeridi (karenin dış kenarında)
        if (ownerColor) {
          const strip = new THREE.Mesh(
            new THREE.BoxGeometry(TILE_SIZE - 8, 2.2, 4.2),
            new THREE.MeshStandardMaterial({
              color: new THREE.Color(ownerColor),
              roughness: 0.3,
              metalness: 0.25,
              emissive: new THREE.Color(ownerColor).multiplyScalar(0.18)
            })
          );
          strip.position.set(0, 1.1, 21.5);
          strip.castShadow = true;
          slot.propGroup.add(strip);
        }

        // 3D Evler (1-3) veya Otel (4) — renk şeridinin üstüne (local z = -19)
        if (houses === 4) {
          const hotel = createHotelMesh();
          hotel.position.set(0, 0.2, -18.5);
          slot.propGroup.add(hotel);
        } else if (houses > 0) {
          const xs = houses === 1 ? [0] : (houses === 2 ? [-7.5, 7.5] : [-12.5, 0, 12.5]);
          xs.forEach(hx => {
            const hMesh = createHouseMesh();
            hMesh.position.set(hx, 0.2, -18.8);
            slot.propGroup.add(hMesh);
          });
        }
      });
    }

    function getPawnSlotVec(tileIdx, slotIdx, slotCount) {
      const base = tileWorldCoords(tileIdx);
      let ox = 0;
      let oz = 0;
      if (slotCount > 1) {
        const rad = slotCount <= 2 ? 9.5 : 12;
        const ang = (slotIdx * Math.PI * 2) / slotCount - Math.PI / 4;
        ox = Math.cos(ang) * rad;
        oz = Math.sin(ang) * rad;
      }
      return new THREE.Vector3(base.x + ox, 0, base.z + oz);
    }

    function setDiceInstant(d1, d2) {
      const vals = [d1 || 1, d2 || 1];
      diceAnim.active = false;
      diceObjs.forEach((d, i) => {
        d.targetVal = vals[i];
        d.targetQuat = getTargetDieQuaternion(vals[i]);
        d.mesh.quaternion.copy(d.targetQuat);
        d.container.rotation.set(0, d.baseYaw, 0);
      });
    }

    function rollDice(d1, d2, durationMs = 640) {
      const vals = [d1 || 1, d2 || 1];
      diceAnim.active = true;
      diceAnim.start = performance.now();
      diceAnim.dur = Math.max(420, durationMs);

      diceObjs.forEach((d, i) => {
        d.targetVal = vals[i];
        d.targetQuat = getTargetDieQuaternion(vals[i]);
        d.startQuat.copy(d.mesh.quaternion);
        d.spinAxis.set(
          (Math.random() > 0.5 ? 1 : -1) * (0.7 + Math.random() * 0.6),
          (Math.random() - 0.5) * 0.9,
          (Math.random() > 0.5 ? 1 : -1) * (0.6 + Math.random() * 0.6)
        ).normalize();
        d.spinTurns = 3.5 + Math.random() * 1.8;
        d.baseYaw = (i === 0 ? -0.25 : 0.25) + (Math.random() - 0.5) * 0.28;
        d.scatterX = (i === 0 ? -1 : 1) * (24 + Math.random() * 20);
        d.scatterZ = (Math.random() - 0.5) * 44;
      });
    }

    function syncState(state, visualPos, selectedTileIdx, glowTileIdx) {
      if (destroyed) return;
      syncSize();
      updateTileStructures(state);

      // Seçili & yürüme çerçeveleri
      if (typeof selectedTileIdx === 'number' && selectedTileIdx >= 0 && selectedTileIdx < 40) {
        const c = tileWorldCoords(selectedTileIdx);
        selectFrame.position.set(c.x, 0, c.z);
        selectFrame.visible = true;
      } else {
        selectFrame.visible = false;
      }

      if (typeof glowTileIdx === 'number' && glowTileIdx >= 0 && glowTileIdx < 40) {
        const c = tileWorldCoords(glowTileIdx);
        glowFrame.position.set(c.x, 0, c.z);
        glowFrame.visible = true;
      } else {
        glowFrame.visible = false;
      }

      const activePlayers = (state.status === 'playing' || state.status === 'finished')
        ? state.players.filter(p => !p.bankrupt)
        : [];
      const activeSet = new Set(activePlayers.map(p => p.id));

      for (const [pid, rec] of pawns.entries()) {
        if (!activeSet.has(pid)) {
          boardGroup.remove(rec.wrapper);
          disposeObject(rec.wrapper);
          pawns.delete(pid);
        }
      }

      const byTile = {};
      activePlayers.forEach(p => {
        const pos = (visualPos && visualPos[p.id] !== undefined) ? visualPos[p.id] : p.pos;
        if (!byTile[pos]) byTile[pos] = [];
        byTile[pos].push(p.id);
      });

      const now = performance.now();
      activePlayers.forEach(p => {
        const tileIdx = (visualPos && visualPos[p.id] !== undefined) ? visualPos[p.id] : p.pos;
        const pType = p.pawn || 'pawn';
        const groupIds = byTile[tileIdx] || [p.id];
        const slotIdx = groupIds.indexOf(p.id);
        const targetVec = getPawnSlotVec(tileIdx, slotIdx, groupIds.length);

        let rec = pawns.get(p.id);
        if (!rec || rec.type !== pType || rec.color !== p.color) {
          if (rec) {
            boardGroup.remove(rec.wrapper);
            disposeObject(rec.wrapper);
          }
          const wrapper = buildPawnModel(pType, p.color);
          wrapper.position.copy(targetVec);
          boardGroup.add(wrapper);
          rec = {
            wrapper,
            type: pType,
            color: p.color,
            tileIdx,
            fromVec: targetVec.clone(),
            toVec: targetVec.clone(),
            curVec: targetVec.clone(),
            animStart: now,
            animDur: 0,
            isHop: false
          };
          pawns.set(p.id, rec);
        } else {
          const tileChanged = rec.tileIdx !== tileIdx;
          const dist = rec.toVec.distanceTo(targetVec);
          if (tileChanged || dist > 1.2) {
            rec.fromVec.copy(rec.curVec);
            rec.toVec.copy(targetVec);
            rec.animStart = now;
            rec.animDur = tileChanged ? 125 : 150;
            rec.isHop = tileChanged;
            rec.tileIdx = tileIdx;
          }
        }
      });

      const curP = (state.status === 'playing' && state.players[state.turnIdx]) ? state.players[state.turnIdx] : null;
      activeTurnPlayerId = (curP && !curP.bankrupt) ? curP.id : null;

      if (!diceAnim.active && state.dice) {
        setDiceInstant(state.dice[0], state.dice[1]);
      }
    }

    function setEnabled(val) {
      enabled = !!val;
      if (enabled) {
        syncSize();
        requestAnimationFrame(syncSize);
      }
    }

    function resetCamera() {
      targetCam = { ...DEFAULT_CAM };
    }

    function setTopView() {
      targetCam = { azimuth: 0, polar: 0.22, radius: 830 };
    }

    const tempQuat = new THREE.Quaternion();
    const spinQuat = new THREE.Quaternion();

    function animate(now) {
      if (destroyed) return;
      rafId = requestAnimationFrame(animate);
      if (!enabled) return;

      syncSize();
      if (width <= 1 || height <= 1) return;

      // Yumuşak kamera geçişi
      cam.azimuth += (targetCam.azimuth - cam.azimuth) * 0.14;
      cam.polar += (targetCam.polar - cam.polar) * 0.14;
      cam.radius += (targetCam.radius - cam.radius) * 0.14;
      updateCameraPos();

      // 1. 3D Zarlar (Tahtanın tam merkezinde)
      const spacing = 34;
      diceObjs.forEach((d, i) => {
        const baseX = i === 0 ? -spacing : spacing;
        const baseZ = 0;

        if (diceAnim.active) {
          const rawT = Math.min(1, (now - diceAnim.start) / diceAnim.dur);
          const easeOut = 1 - Math.pow(1 - rawT, 3);

          let bounce = 0;
          if (rawT < 0.58) {
            const p = rawT / 0.58;
            bounce = Math.sin(p * Math.PI) * 110 * (1 - p * 0.25);
          } else if (rawT < 0.86) {
            const p = (rawT - 0.58) / 0.28;
            bounce = Math.sin(p * Math.PI) * 32;
          } else {
            const p = (rawT - 0.86) / 0.14;
            bounce = Math.sin(p * Math.PI) * 8;
          }

          const spread = 1 - easeOut;
          const x = baseX + d.scatterX * spread;
          const z = baseZ + d.scatterZ * spread;
          const y = dieSize / 2 + 0.2 + bounce;

          d.container.position.set(x, y, z);
          d.container.rotation.set(0, d.baseYaw * easeOut, 0);

          const spinAngle = rawT * d.spinTurns * Math.PI * 2;
          spinQuat.setFromAxisAngle(d.spinAxis, spinAngle);
          tempQuat.copy(d.startQuat).multiply(spinQuat);

          if (rawT > 0.6) {
            const settleT = (rawT - 0.6) / 0.4;
            const smoothSettle = settleT * settleT * (3 - 2 * settleT);
            d.mesh.quaternion.copy(tempQuat).slerp(d.targetQuat, smoothSettle);
          } else {
            d.mesh.quaternion.copy(tempQuat);
          }

          const sScale = Math.max(0.45, 1 - bounce / 180);
          d.shadow.position.set(x, 0.35, z);
          d.shadow.scale.set(sScale, sScale, 1);
          d.shadow.material.opacity = 0.28 * sScale;
        } else {
          d.container.position.set(baseX, dieSize / 2 + 0.2, baseZ);
          d.container.rotation.set(0, d.baseYaw, 0);
          d.mesh.quaternion.copy(d.targetQuat);
          d.shadow.position.set(baseX, 0.35, baseZ);
          d.shadow.scale.set(1, 1, 1);
          d.shadow.material.opacity = 0.28;
        }
      });

      if (diceAnim.active && (now - diceAnim.start) >= diceAnim.dur) {
        diceAnim.active = false;
      }

      // 2. 3D Piyonlar
      for (const [pid, rec] of pawns.entries()) {
        let hopY = 0;
        if (rec.animDur > 0) {
          const t = Math.min(1, (now - rec.animStart) / rec.animDur);
          const ease = 1 - (1 - t) * (1 - t);
          rec.curVec.lerpVectors(rec.fromVec, rec.toVec, ease);
          if (rec.isHop) hopY = Math.sin(t * Math.PI) * 32;
          if (t >= 1) {
            rec.curVec.copy(rec.toVec);
            rec.animDur = 0;
            rec.isHop = false;
          }
        }

        rec.wrapper.position.set(rec.curVec.x, 0, rec.curVec.z);
        const model = rec.wrapper.userData.model;
        const shadow = rec.wrapper.userData.shadow;

        if (model) {
          const isTurn = (pid === activeTurnPlayerId);
          const idleBob = (isTurn && rec.animDur === 0) ? (Math.sin(now * 0.006) * 2.2 + 2.2) : 0;
          model.position.y = hopY + idleBob;

          if (rec.type === 'gem') {
            const crystal = model.getObjectByName('spinGem');
            if (crystal) crystal.rotation.y = now * 0.0022;
          } else if (isTurn && rec.animDur === 0) {
            model.rotation.y = Math.sin(now * 0.0025) * 0.38;
          }
        }
        if (shadow) {
          const sScale = Math.max(0.5, 1 - hopY / 90);
          shadow.scale.set(sScale, sScale, 1);
          shadow.material.opacity = 0.3 * sScale;
        }
      }

      // 3. Aktif Sıra Halkası
      if (activeTurnPlayerId && pawns.has(activeTurnPlayerId)) {
        const rec = pawns.get(activeTurnPlayerId);
        turnRing.visible = true;
        turnRing.position.set(rec.curVec.x, 0.65, rec.curVec.z);
        const pulse = 1 + Math.sin(now * 0.007) * 0.12;
        turnRing.scale.set(pulse, pulse, 1);
      } else {
        turnRing.visible = false;
      }

      renderer.render(scene, camera);
    }

    let resizeObs = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(() => syncSize());
      resizeObs.observe(canvasHost);
    }

    updateCameraPos();
    syncSize();
    rafId = requestAnimationFrame(animate);

    return {
      syncState,
      rollDice,
      setDiceInstant,
      setEnabled,
      resetCamera,
      setTopView,
      resize: syncSize,
      destroy() {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (resizeObs) resizeObs.disconnect();

        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('wheel', onWheel);
        renderer.domElement.removeEventListener('contextmenu', onContextMenu);

        for (const rec of pawns.values()) {
          boardGroup.remove(rec.wrapper);
          disposeObject(rec.wrapper);
        }
        pawns.clear();

        tileSlots.forEach(s => { if (s && s.propGroup) disposeObject(s.propGroup); });
        tileTextures.forEach(t => t.dispose());
        centerFeltTex.dispose();
        tileTopGeo.dispose();
        tileBaseGeo.dispose();
        tileBaseMat.dispose();
        dieGeo.dispose();
        dieMaterials.forEach(m => m.dispose());
        dieTextures.forEach(t => t.dispose());
        disposeObject(selectFrame);
        disposeObject(glowFrame);
        turnRing.geometry.dispose();
        turnRing.material.dispose();

        renderer.dispose();
        canvasHost.innerHTML = '';
      }
    };
  }

  window.Emlak3D = {
    PAWN_TYPES,
    PAWN_MAP,
    isAvailable,
    createBoard3D
  };
})();
