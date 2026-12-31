(function () {
  // === ONLINE EMLAK KRALI — THREE.JS 3D ZAR & PİYON MOTORU ===
  const PAWN_TYPES = [
    { id: 'pawn',   label: 'Klasik Piyon', icon: '♟️' },
    { id: 'car',    label: 'Spor Araba',   icon: '🚗' },
    { id: 'hat',    label: 'Silindir Şapka', icon: '🎩' },
    { id: 'rocket', label: 'Roket',        icon: '🚀' },
    { id: 'crown',  label: 'Kral Tacı',    icon: '👑' },
    { id: 'gem',    label: 'Elmas',        icon: '💎' }
  ];

  const PAWN_MAP = {};
  PAWN_TYPES.forEach(p => { PAWN_MAP[p.id] = p; });

  function isAvailable() {
    if (typeof window.THREE === 'undefined') return false;
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  // Yüksek çözünürlüklü 3D zar yüzü dokusu (1-6 noktalar)
  function createDieFaceTexture(num) {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Fildişi gövde
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, size, size);

    // Yumuşak iç kenar gölgesi (yuvarlatılmış kenar hissi)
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

      // Hafif iç parlama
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

  // 6 Farklı Low-Poly 3D Piyon Oluşturucu
  function buildPawnModel(type, hexColor) {
    const group = new THREE.Group();
    const color = new THREE.Color(hexColor || '#22c55e');

    const mainMat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.3,
      metalness: 0.28
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.25,
      metalness: 0.35
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.25,
      metalness: 0.65
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.55,
      metalness: 0.2
    });

    if (type === 'car') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(24, 6.5, 13), mainMat);
      body.position.y = 6.2;
      group.add(body);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(12, 5.5, 10.6), accentMat);
      cabin.position.set(-1.5, 11.8, 0);
      group.add(cabin);

      const roof = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.4, 9.6), mainMat);
      roof.position.set(-1.5, 15, 0);
      group.add(roof);

      const wheelGeo = new THREE.CylinderGeometry(3.4, 3.4, 2.4, 14);
      wheelGeo.rotateX(Math.PI / 2);
      [[-7.2, 3.4, 6.8], [7.2, 3.4, 6.8], [-7.2, 3.4, -6.8], [7.2, 3.4, -6.8]].forEach(([x, y, z]) => {
        const w = new THREE.Mesh(wheelGeo, darkMat);
        w.position.set(x, y, z);
        group.add(w);
      });

      const lightGeo = new THREE.BoxGeometry(1.4, 2.1, 2.4);
      [-3.8, 3.8].forEach(z => {
        const hl = new THREE.Mesh(lightGeo, goldMat);
        hl.position.set(12.2, 6.4, z);
        group.add(hl);
      });
    } else if (type === 'hat') {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(13.5, 14, 2.4, 20), mainMat);
      brim.position.y = 1.2;
      group.add(brim);

      const crown = new THREE.Mesh(new THREE.CylinderGeometry(9.6, 8.2, 17, 20), mainMat);
      crown.position.y = 10.8;
      group.add(crown);

      const band = new THREE.Mesh(new THREE.CylinderGeometry(8.8, 8.5, 3.2, 20), goldMat);
      band.position.y = 4.2;
      group.add(band);

      const topCap = new THREE.Mesh(new THREE.CylinderGeometry(9.7, 9.7, 1.2, 20), accentMat);
      topCap.position.y = 19.6;
      group.add(topCap);
    } else if (type === 'rocket') {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.8, 17, 16), accentMat);
      body.position.y = 11.5;
      group.add(body);

      const nose = new THREE.Mesh(new THREE.ConeGeometry(6.2, 10, 16), mainMat);
      nose.position.y = 25;
      group.add(nose);

      const win = new THREE.Mesh(new THREE.SphereGeometry(2.5, 12, 10), mainMat);
      win.position.set(0, 14, 5.6);
      group.add(win);

      const finGeo = new THREE.BoxGeometry(2.2, 8.5, 6.5);
      for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const fin = new THREE.Mesh(finGeo, mainMat);
        fin.position.set(Math.sin(ang) * 7.2, 5.5, Math.cos(ang) * 7.2);
        fin.rotation.y = ang;
        group.add(fin);
      }

      const flame = new THREE.Mesh(new THREE.ConeGeometry(4.2, 6, 12), goldMat);
      flame.rotation.x = Math.PI;
      flame.position.y = 2.5;
      group.add(flame);
    } else if (type === 'crown') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 10, 7.5, 18), mainMat);
      base.position.y = 3.8;
      group.add(base);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(10.8, 1.4, 8, 20), goldMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 7.4;
      group.add(rim);

      const spikeGeo = new THREE.ConeGeometry(3.1, 9.5, 8);
      const pearlGeo = new THREE.SphereGeometry(1.8, 10, 10);
      for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5;
        const sx = Math.cos(ang) * 9.2;
        const sz = Math.sin(ang) * 9.2;
        const sp = new THREE.Mesh(spikeGeo, goldMat);
        sp.position.set(sx, 11.5, sz);
        group.add(sp);

        const pearl = new THREE.Mesh(pearlGeo, accentMat);
        pearl.position.set(sx, 16.8, sz);
        group.add(pearl);
      }
    } else if (type === 'gem') {
      const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 11, 3.6, 14), darkMat);
      pedestal.position.y = 1.8;
      group.add(pedestal);

      const gemMat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.12,
        metalness: 0.45,
        emissive: color.clone().multiplyScalar(0.18)
      });
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(10.5, 0), gemMat);
      crystal.scale.set(0.95, 1.32, 0.95);
      crystal.position.y = 18;
      crystal.name = 'spinGem';
      group.add(crystal);
    } else {
      // Klasik Satranç Piyonu
      const base = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 12.2, 4, 18), mainMat);
      base.position.y = 2;
      group.add(base);

      const body = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 8.8, 14.5, 18), mainMat);
      body.position.y = 11;
      group.add(body);

      const collar = new THREE.Mesh(new THREE.TorusGeometry(5.6, 1.6, 10, 18), accentMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 18.2;
      group.add(collar);

      const head = new THREE.Mesh(new THREE.SphereGeometry(6.8, 16, 14), mainMat);
      head.position.y = 24.4;
      group.add(head);
    }

    // Yumuşak zemin gölgesi
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(12.5, 18),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.36, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.4;
    shadow.name = 'pawnShadow';

    const wrapper = new THREE.Group();
    wrapper.add(shadow);
    wrapper.add(group);
    wrapper.userData.model = group;
    wrapper.userData.shadow = shadow;
    return wrapper;
  }

  // === ANA 3D SAHNE KONTROLCÜSÜ ===
  function createBoard3D(boardEl, overlayHost) {
    if (!isAvailable() || !boardEl || !overlayHost) return null;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, 10, 4000);
    camera.position.set(0, 1080, 340);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'default' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    overlayHost.innerHTML = '';
    overlayHost.appendChild(renderer.domElement);

    // Işıklandırma (temiz ve parlak masa oyunu ışığı)
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 0.95);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
    dirLight.position.set(220, 620, 280);
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.35);
    rimLight.position.set(-280, 340, -240);
    scene.add(rimLight);

    const raycaster = new THREE.Raycaster();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const ndcVec = new THREE.Vector2();

    let width = 1;
    let height = 1;
    let enabled = true;
    let destroyed = false;
    let rafId = null;

    // 3D Zarlar (ortak dokular)
    const dieSize = 36;
    const faceOrder = [3, 4, 1, 6, 2, 5]; // +X, -X, +Y, -Y, +Z, -Z
    const dieTextures = faceOrder.map(n => createDieFaceTexture(n));
    const dieMaterials = dieTextures.map(tex => new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.26,
      metalness: 0.08
    }));
    const dieGeo = new THREE.BoxGeometry(dieSize, dieSize, dieSize);

    function makeDieObj(yaw) {
      const container = new THREE.Group();
      const mesh = new THREE.Mesh(dieGeo, dieMaterials);
      container.add(mesh);

      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(dieSize * 0.62, 20),
        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.5;
      scene.add(shadow);
      scene.add(container);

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

    const diceObjs = [makeDieObj(-0.18), makeDieObj(0.24)];
    const diceCenter = new THREE.Vector3(0, 0, -40);
    let diceVisible = true;
    let diceAnim = { active: false, start: 0, dur: 620 };

    // Aktif sıra oyuncusu halkası
    const turnRing = new THREE.Mesh(
      new THREE.RingGeometry(13.5, 17, 24),
      new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false })
    );
    turnRing.rotation.x = -Math.PI / 2;
    turnRing.position.y = 0.8;
    turnRing.visible = false;
    scene.add(turnRing);

    // Piyon kayıtları: playerId -> { wrapper, type, color, tileIdx, fromVec, toVec, curVec, animStart, animDur, isHop }
    const pawns = new Map();
    let activeTurnPlayerId = null;

    function pixelToWorld(px, py) {
      if (width <= 1 || height <= 1) return new THREE.Vector3(0, 0, 0);
      ndcVec.set((px / width) * 2 - 1, -(py / height) * 2 + 1);
      raycaster.setFromCamera(ndcVec, camera);
      const out = new THREE.Vector3();
      raycaster.ray.intersectPlane(groundPlane, out);
      return out;
    }

    function syncSizeAndTray() {
      const bRect = boardEl.getBoundingClientRect();
      if (bRect.width < 20 || bRect.height < 20) return;

      const nw = Math.round(bRect.width);
      const nh = Math.round(bRect.height);
      if (nw !== width || nh !== height) {
        width = nw;
        height = nh;
        overlayHost.style.width = width + 'px';
        overlayHost.style.height = height + 'px';
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      }

      const diceRow = boardEl.querySelector('#emDiceRow');
      if (diceRow) {
        const dr = diceRow.getBoundingClientRect();
        if (dr.width > 10 && dr.height > 10) {
          const cx = (dr.left - bRect.left) + dr.width / 2;
          const cy = (dr.top - bRect.top) + dr.height / 2;
          diceCenter.copy(pixelToWorld(cx, cy));
        }
      }
    }

    function getTileWorldPos(tileIdx, slotIdx, slotCount) {
      const bRect = boardEl.getBoundingClientRect();
      const tileEl = boardEl.querySelector(`.em-tile[data-idx="${tileIdx}"]`);
      if (!tileEl || bRect.width < 20) return new THREE.Vector3(0, 0, 0);

      const tr = tileEl.getBoundingClientRect();
      let cx = (tr.left - bRect.left) + tr.width / 2;
      let cy = (tr.top - bRect.top) + tr.height / 2 + 4;

      if (slotCount > 1) {
        const rad = slotCount <= 2 ? 12 : 14;
        const ang = (slotIdx * Math.PI * 2) / slotCount - Math.PI / 4;
        cx += Math.cos(ang) * rad;
        cy += Math.sin(ang) * (rad * 0.72);
      }
      return pixelToWorld(cx, cy);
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

    function rollDice(d1, d2, durationMs = 620) {
      syncSizeAndTray();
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
        d.baseYaw = (i === 0 ? -0.22 : 0.22) + (Math.random() - 0.5) * 0.26;
        d.scatterX = (i === 0 ? -1 : 1) * (14 + Math.random() * 14);
        d.scatterZ = (Math.random() - 0.5) * 26;
      });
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

    function syncState(state, visualPos) {
      if (destroyed) return;
      syncSizeAndTray();

      const activePlayers = (state.status === 'playing' || state.status === 'finished')
        ? state.players.filter(p => !p.bankrupt)
        : [];

      const activeSet = new Set(activePlayers.map(p => p.id));

      // İflas eden veya maçtan çıkan piyonları kaldır
      for (const [pid, rec] of pawns.entries()) {
        if (!activeSet.has(pid)) {
          scene.remove(rec.wrapper);
          disposeObject(rec.wrapper);
          pawns.delete(pid);
        }
      }

      // Aynı karedeki oyuncuları grupla (üst üste binmesinler)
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
        const targetVec = getTileWorldPos(tileIdx, slotIdx, groupIds.length);

        let rec = pawns.get(p.id);
        if (!rec || rec.type !== pType || rec.color !== p.color) {
          if (rec) {
            scene.remove(rec.wrapper);
            disposeObject(rec.wrapper);
          }
          const wrapper = buildPawnModel(pType, p.color);
          wrapper.position.copy(targetVec);
          scene.add(wrapper);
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
          if (tileChanged || dist > 1.5) {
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

      diceVisible = true;
      if (!diceAnim.active && state.dice) {
        setDiceInstant(state.dice[0], state.dice[1]);
      }
    }

    function setEnabled(val) {
      enabled = !!val;
      overlayHost.style.display = enabled ? 'block' : 'none';
      if (enabled) syncSizeAndTray();
    }

    const tempQuat = new THREE.Quaternion();
    const spinQuat = new THREE.Quaternion();

    function animate(now) {
      if (destroyed) return;
      rafId = requestAnimationFrame(animate);
      if (!enabled || width <= 1 || height <= 1) return;

      // 1. 3D Zar Güncellemesi
      const spacing = 36;
      diceObjs.forEach((d, i) => {
        d.container.visible = diceVisible;
        d.shadow.visible = diceVisible;
        if (!diceVisible) return;

        const baseX = diceCenter.x + (i === 0 ? -spacing : spacing);
        const baseZ = diceCenter.z;

        if (diceAnim.active) {
          const rawT = Math.min(1, (now - diceAnim.start) / diceAnim.dur);
          const easeOut = 1 - Math.pow(1 - rawT, 3);

          // 2 sekmeli düşüş eğrisi
          let bounce = 0;
          if (rawT < 0.58) {
            const p = rawT / 0.58;
            bounce = Math.sin(p * Math.PI) * 115 * (1 - p * 0.25);
          } else if (rawT < 0.86) {
            const p = (rawT - 0.58) / 0.28;
            bounce = Math.sin(p * Math.PI) * 34;
          } else {
            const p = (rawT - 0.86) / 0.14;
            bounce = Math.sin(p * Math.PI) * 9;
          }

          const spread = 1 - easeOut;
          const x = baseX + d.scatterX * spread;
          const z = baseZ + d.scatterZ * spread;
          const y = dieSize / 2 + bounce;

          d.container.position.set(x, y, z);
          d.container.rotation.set(0, d.baseYaw * easeOut, 0);

          // İlk %62 hızlı 3D dönüş, son %38 hedef sayıya pürüzsüz kilitlenme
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
          d.shadow.position.set(x, 0.5, z);
          d.shadow.scale.set(sScale, sScale, 1);
          d.shadow.material.opacity = 0.34 * sScale;
        } else {
          d.container.position.set(baseX, dieSize / 2, baseZ);
          d.container.rotation.set(0, d.baseYaw, 0);
          d.mesh.quaternion.copy(d.targetQuat);
          d.shadow.position.set(baseX, 0.5, baseZ);
          d.shadow.scale.set(1, 1, 1);
          d.shadow.material.opacity = 0.34;
        }
      });

      if (diceAnim.active && (now - diceAnim.start) >= diceAnim.dur) {
        diceAnim.active = false;
      }

      // 2. 3D Piyon Güncellemesi (Zıplayarak ilerleme + boşta hafif efekt)
      for (const [pid, rec] of pawns.entries()) {
        let hopY = 0;
        if (rec.animDur > 0) {
          const t = Math.min(1, (now - rec.animStart) / rec.animDur);
          const ease = 1 - (1 - t) * (1 - t);
          rec.curVec.lerpVectors(rec.fromVec, rec.toVec, ease);
          if (rec.isHop) {
            hopY = Math.sin(t * Math.PI) * 32;
          }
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
          const idleBob = (isTurn && rec.animDur === 0) ? (Math.sin(now * 0.006) * 2.4 + 2.4) : 0;
          model.position.y = hopY + idleBob;

          if (rec.type === 'gem') {
            const crystal = model.getObjectByName('spinGem');
            if (crystal) crystal.rotation.y = now * 0.0022;
          } else if (isTurn && rec.animDur === 0) {
            model.rotation.y = Math.sin(now * 0.0025) * 0.35;
          }
        }
        if (shadow) {
          const sScale = Math.max(0.5, 1 - hopY / 90);
          shadow.scale.set(sScale, sScale, 1);
          shadow.material.opacity = 0.36 * sScale;
        }
      }

      // 3. Aktif Sıra Halkası
      if (activeTurnPlayerId && pawns.has(activeTurnPlayerId)) {
        const rec = pawns.get(activeTurnPlayerId);
        turnRing.visible = true;
        turnRing.position.set(rec.curVec.x, 0.8, rec.curVec.z);
        const pulse = 1 + Math.sin(now * 0.007) * 0.12;
        turnRing.scale.set(pulse, pulse, 1);
      } else {
        turnRing.visible = false;
      }

      renderer.render(scene, camera);
    }

    let resizeObs = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(() => syncSizeAndTray());
      resizeObs.observe(boardEl);
    }

    syncSizeAndTray();
    rafId = requestAnimationFrame(animate);

    return {
      syncState,
      rollDice,
      setDiceInstant,
      setEnabled,
      syncSizeAndTray,
      destroy() {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (resizeObs) resizeObs.disconnect();

        for (const rec of pawns.values()) {
          scene.remove(rec.wrapper);
          disposeObject(rec.wrapper);
        }
        pawns.clear();

        diceObjs.forEach(d => {
          scene.remove(d.container);
          scene.remove(d.shadow);
          d.shadow.geometry.dispose();
          d.shadow.material.dispose();
        });
        dieGeo.dispose();
        dieMaterials.forEach(m => m.dispose());
        dieTextures.forEach(t => t.dispose());

        turnRing.geometry.dispose();
        turnRing.material.dispose();

        renderer.dispose();
        overlayHost.innerHTML = '';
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
