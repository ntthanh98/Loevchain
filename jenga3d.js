// =========================================================================
// RÚT GỖ 3D (Three.js + OrbitControls)
// - Dùng 1 ngón kéo xoay 360° (trái / phải / lên / xuống)
// - Chụm 2 ngón / cuộn chuột để phóng to thu nhỏ
// - Tất cả thanh gỗ giống hệt nhau ban đầu; chạm để rút!
// =========================================================================

window.LoveChainJenga3D = (function () {
  const LEVELS = 12; // 12 tầng x 3 thanh = 36 thanh gỗ
  const BLOCK_L = 3.0;
  const BLOCK_H = 0.62;
  const BLOCK_W = 0.96;

  let container = null;
  let scene = null;
  let camera = null;
  let renderer = null;
  let controls = null;
  let rafId = null;
  let raycaster = null;
  let pointer = null;

  let blocks = []; // { id, level, slot, mesh, basePos, pulled, falling, vel, rotVel }
  let towerCollapsed = false;
  let onPullCallback = null;
  let canInteract = true;
  let pointerDownPos = { x: 0, y: 0 };
  let audioCtx = null;

  function playWoodSound(type) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      if (type === "pull") {
        o.type = "triangle";
        o.frequency.setValueAtTime(190, now);
        o.frequency.exponentialRampToValueAtTime(110, now + 0.12);
        g.gain.setValueAtTime(0.09, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now); o.stop(now + 0.18);
      } else {
        // crash
        [150, 95, 220, 75].forEach((f, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "square";
          const t = now + i * 0.06;
          osc.frequency.setValueAtTime(f, t);
          osc.frequency.exponentialRampToValueAtTime(42, t + 0.25);
          gain.gain.setValueAtTime(0.06, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
          osc.connect(gain); gain.connect(audioCtx.destination);
          osc.start(t); osc.stop(t + 0.3);
        });
      }
    } catch {}
  }

  function makeWoodTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#c79a6b";
    ctx.fillRect(0, 0, 256, 128);
    for (let y = 0; y < 128; y += 2) {
      const shade = Math.sin(y * 0.18) * 10 + (Math.random() - 0.5) * 12;
      ctx.fillStyle = `rgb(${Math.min(255, Math.max(0, 195 + shade))},${Math.min(255, Math.max(0, 148 + shade * 0.8))},${Math.min(255, Math.max(0, 98 + shade * 0.6))})`;
      ctx.fillRect(0, y, 256, 2);
    }
    ctx.strokeStyle = "rgba(92,58,33,0.18)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 254, 126);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  function buildTower() {
    blocks.forEach(b => scene.remove(b.mesh));
    blocks = [];
    towerCollapsed = false;

    const woodTex = makeWoodTexture();
    const geom = new THREE.BoxGeometry(BLOCK_L, BLOCK_H - 0.02, BLOCK_W - 0.02);

    for (let level = 0; level < LEVELS; level++) {
      const rotated = level % 2 === 1;
      for (let slot = 0; slot < 3; slot++) {
        const id = `L${level}_S${slot}`;
        const mat = new THREE.MeshStandardMaterial({
          map: woodTex,
          roughness: 0.72,
          metalness: 0.04,
          color: 0xffffff
        });
        const mesh = new THREE.Mesh(geom, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.blockId = id;

        const offset = (slot - 1) * BLOCK_W;
        const y = BLOCK_H / 2 + level * BLOCK_H;
        const x = rotated ? offset : 0;
        const z = rotated ? 0 : offset;

        mesh.position.set(x, y, z);
        if (rotated) mesh.rotation.y = Math.PI / 2;

        scene.add(mesh);
        blocks.push({
          id,
          level,
          slot,
          rotated,
          mesh,
          basePos: { x, y, z },
          pulled: false,
          falling: false,
          slideProg: 0,
          vel: null,
          rotVel: null
        });
      }
    }
  }

  function init(containerEl, onPull) {
    if (!window.THREE) {
      containerEl.innerHTML = '<div class="flex items-center justify-center h-full text-xs opacity-75 p-4 text-center">Không tải được thư viện 3D (Three.js). Hãy kiểm tra kết nối mạng.</div>';
      return;
    }
    dispose();
    container = containerEl;
    onPullCallback = onPull;

    const w = Math.max(container.clientWidth, 280);
    const h = Math.max(container.clientHeight, 320);

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(7.5, 6.8, 8.2);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Ánh sáng ấm áp
    const hemi = new THREE.HemisphereLight(0xfff1eb, 0x3b2238, 0.9);
    scene.add(hemi);
    const dir = new THREE.DirectionalLight(0xfff7ed, 0.95);
    dir.position.set(8, 14, 10);
    dir.castShadow = true;
    scene.add(dir);
    const rim = new THREE.DirectionalLight(0xf472b6, 0.45);
    rim.position.set(-8, 6, -8);
    scene.add(rim);

    // Bệ tròn đặt tháp gỗ
    const tableGeo = new THREE.CylinderGeometry(4.2, 4.5, 0.35, 48);
    const tableMat = new THREE.MeshStandardMaterial({ color: 0x3a2033, roughness: 0.55, metalness: 0.15 });
    const table = new THREE.Mesh(tableGeo, tableMat);
    table.position.y = -0.18;
    table.receiveShadow = true;
    scene.add(table);

    // Điều khiển xoay tay trái/phải/lên/xuống
    if (THREE.OrbitControls) {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.target.set(0, 3.4, 0);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.minDistance = 5.2;
      controls.maxDistance = 15.5;
      controls.maxPolarAngle = Math.PI * 0.48;
      controls.update();
    }

    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();

    buildTower();

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", handleDown);
    dom.addEventListener("pointerup", handleUp);
    window.addEventListener("resize", handleResize);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (controls) controls.update();

      blocks.forEach(b => {
        if (b.pulled && !b.falling && b.slideProg < 1) {
          b.slideProg = Math.min(1, b.slideProg + 0.07);
          const dist = b.slideProg * 4.2;
          if (b.rotated) b.mesh.position.z = b.basePos.z + dist;
          else b.mesh.position.x = b.basePos.x + dist;
          b.mesh.material.transparent = true;
          b.mesh.material.opacity = Math.max(0, 1 - b.slideProg * 1.15);
          if (b.slideProg >= 1) b.mesh.visible = false;
        }
        if (b.falling && b.vel) {
          b.vel.y -= 0.018;
          b.mesh.position.add(b.vel);
          b.mesh.rotation.x += b.rotVel.x;
          b.mesh.rotation.y += b.rotVel.y;
          b.mesh.rotation.z += b.rotVel.z;
          if (b.mesh.position.y < 0.28) {
            b.mesh.position.y = 0.28;
            b.vel.y *= -0.22;
            b.vel.x *= 0.86;
            b.vel.z *= 0.86;
            b.rotVel.multiplyScalar(0.85);
          }
        }
      });

      renderer.render(scene, camera);
    };
    animate();
  }

  function handleDown(e) {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  }

  function handleUp(e) {
    if (!canInteract || towerCollapsed) return;
    // Chỉ tính là chạm rút gỗ nếu tay không kéo xoay
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    if (Math.hypot(dx, dy) > 8) return;

    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const activeMeshes = blocks.filter(b => !b.pulled && b.mesh.visible).map(b => b.mesh);
    const hits = raycaster.intersectObjects(activeMeshes, false);
    if (hits.length > 0) {
      const hitId = hits[0].object.userData.blockId;
      const blk = blocks.find(b => b.id === hitId);
      // Không cho rút tầng trên cùng khi tháp còn cao
      if (blk && typeof onPullCallback === "function") {
        onPullCallback(hitId, blk.level, blk.slot);
      }
    }
  }

  function handleResize() {
    if (!container || !renderer || !camera) return;
    const w = Math.max(container.clientWidth, 280);
    const h = Math.max(container.clientHeight, 320);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function syncState(pulledIds, collapsed, interactable) {
    canInteract = Boolean(interactable);
    const pulledSet = new Set(pulledIds || []);

    blocks.forEach(b => {
      if (pulledSet.has(b.id) && !b.pulled) {
        b.pulled = true;
        b.slideProg = 0.01;
        playWoodSound("pull");
      }
    });

    if (collapsed && !towerCollapsed) {
      towerCollapsed = true;
      playWoodSound("crash");
      blocks.forEach(b => {
        if (!b.pulled && !b.falling) {
          b.falling = true;
          const angle = Math.random() * Math.PI * 2;
          const speed = 0.06 + Math.random() * 0.14 + (b.level / LEVELS) * 0.12;
          b.vel = new THREE.Vector3(Math.cos(angle) * speed, 0.05 + Math.random() * 0.08, Math.sin(angle) * speed);
          b.rotVel = new THREE.Vector3((Math.random() - 0.5) * 0.14, (Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.14);
        }
      });
    } else if (!collapsed && towerCollapsed) {
      buildTower();
    }
  }

  function resetTower() {
    if (scene) buildTower();
  }

  function dispose() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    window.removeEventListener("resize", handleResize);
    if (renderer && renderer.domElement) {
      renderer.domElement.removeEventListener("pointerdown", handleDown);
      renderer.domElement.removeEventListener("pointerup", handleUp);
      renderer.dispose();
    }
    scene = null; camera = null; renderer = null; controls = null; blocks = [];
  }

  return { init, syncState, resetTower, dispose, TOTAL_BLOCKS: LEVELS * 3 };
})();
