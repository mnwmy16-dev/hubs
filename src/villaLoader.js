import * as THREE from "three";

export function syncLuxuryVilla(scene, loader, roomType, groundRef, playerRef) {
  const sc = scene || window.__vscene;
  const ld = loader || window.__vloader;
  if (!sc || !ld) {
    setTimeout(() => syncLuxuryVilla(window.__vscene, window.__vloader, roomType, groundRef, playerRef), 300);
    return;
  }
  if (sc.getObjectByName("__lux_villa")) return;

  ld.load("/luxury_villa.glb", (gltf) => {
    if (sc.getObjectByName("__lux_villa")) return;
    const v = gltf.scene;
    v.name = "__lux_villa";
    const vb = new THREE.Box3().setFromObject(v);
    const vs = vb.getSize(new THREE.Vector3());
    const vc = vb.getCenter(new THREE.Vector3());
    const baseScale = 85 / (Math.max(vs.x, vs.z) || 1);

    v.scale.setScalar(baseScale);
    const basePos = new THREE.Vector3(-vc.x * baseScale - 90, -vb.min.y * baseScale + 1.0, -vc.z * baseScale - 10);
    v.position.copy(basePos);
    v.updateMatrixWorld(true);

    let floorY = 1.0;
    const floorCandidates = [];

    v.traverse((c) => {
      if (!c.isMesh) return;
      if (groundRef?.current) groundRef.current.push(c);
      const n = (c.name + " " + (c.material?.name || "")).toLowerCase();
      const box = new THREE.Box3().setFromObject(c);
      const b = box.getSize(new THREE.Vector3());
      const ctr = box.getCenter(new THREE.Vector3());

      if (b.y < 1.2 && (b.x > 6 || b.z > 6)) {
        floorCandidates.push(box.max.y);
      }

      let cfg = { color: 0x7a5338, roughness: 0.65, metalness: 0.04, side: THREE.DoubleSide };
      if (/glass|window|win/.test(n) || (b.y > 2.5 && (b.x < 0.4 || b.z < 0.4) && ctr.y > 5)) {
        cfg = { color: 0x25323d, roughness: 0.08, metalness: 0.8, transparent: true, opacity: 0.55, side: THREE.DoubleSide };
      } else if (/grass|garden|plant/.test(n) || (b.y < 1.2 && b.x > 6 && b.z > 6 && b.x < 22 && ctr.y < 5.2)) {
        cfg = { color: 0x4e8c36, roughness: 0.85, side: THREE.DoubleSide };
      } else if (b.y < 0.6 && (b.x > 5 || b.z > 5)) {
        cfg = { color: 0x686d73, roughness: 0.75, side: THREE.DoubleSide };
      }

      const m = new THREE.MeshStandardMaterial(cfg);
      if (window.__vSky) {
        m.envMap = window.__vSky;
        m.envMapIntensity = 0.75;
      }
      c.material = m;
    });

    if (floorCandidates.length > 0) {
      floorCandidates.sort((a, b) => a - b);
      floorY = floorCandidates[0];
    }

    const saved = JSON.parse(localStorage.getItem("__veloura_villa_cfg") || "null");
    if (saved) {
      if (saved.vscale) v.scale.setScalar(saved.vscale);
      v.position.set(saved.vx ?? basePos.x, saved.vy ?? basePos.y, saved.vz ?? basePos.z);
      v.rotation.y = saved.vrot ?? 0;
      v.updateMatrixWorld(true);
    }

    sc.add(v);

    const yardGroup = new THREE.Group();
    yardGroup.name = "__villa_yard_barrier";

    const bigGround = new THREE.Mesh(
      new THREE.BoxGeometry(220, 1.0, 220),
      new THREE.MeshStandardMaterial({ color: 0x4b7c38, roughness: 0.88 })
    );
    bigGround.position.set(0, -0.5, 0);
    bigGround.receiveShadow = true;
    yardGroup.add(bigGround);
    if (groundRef?.current) groundRef.current.push(bigGround);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.7 });
    const half = 108;
    const h = 4.2;
    const t = 1.6;
    const walls = [
      { w: half * 2, d: t, x: 0, z: -half },
      { w: half * 2, d: t, x: 0, z: half },
      { w: t, d: half * 2, x: -half, z: 0 },
      { w: t, d: half * 2, x: half, z: 0 },
    ];

    walls.forEach((wl) => {
      const wallMesh = new THREE.Mesh(new THREE.BoxGeometry(wl.w, h, wl.d), wallMat);
      wallMesh.position.set(wl.x, h / 2, wl.z);
      wallMesh.castShadow = true;
      wallMesh.receiveShadow = true;
      yardGroup.add(wallMesh);
      if (groundRef?.current) groundRef.current.push(wallMesh);
    });

    yardGroup.position.set(-90, saved?.yy ?? floorY, -10);
    if (saved?.ys) yardGroup.scale.set(saved.ys, 1, saved.ys);
    sc.add(yardGroup);

    const saveCfg = () => {
      localStorage.setItem("__veloura_villa_cfg", JSON.stringify({
        vx: v.position.x,
        vy: v.position.y,
        vz: v.position.z,
        vrot: v.rotation.y,
        vscale: v.scale.x,
        yy: yardGroup.position.y,
        ys: yardGroup.scale.x,
      }));
    };

    const adjustAll = (dy, dYardScale, dRot, dz, dHouseScale) => {
      if (dy !== 0) {
        yardGroup.position.y += dy;
        if (playerRef?.current) playerRef.current.position.y += dy;
      }
      if (dYardScale !== 0) {
        const ns = Math.max(0.4, Math.min(2.5, yardGroup.scale.x + dYardScale));
        yardGroup.scale.set(ns, 1, ns);
      }
      if (dHouseScale !== 0) {
        const hs = Math.max(baseScale * 0.4, Math.min(baseScale * 3.0, v.scale.x * (1 + dHouseScale)));
        v.scale.setScalar(hs);
      }
      if (dRot !== 0) {
        v.rotation.y += dRot;
      }
      if (dz !== 0) {
        v.position.z += dz;
      }
      v.updateMatrixWorld(true);
      yardGroup.updateMatrixWorld(true);
      saveCfg();
    };

    const oldBar = document.getElementById("__yard_ctrl_bar");
    if (oldBar) oldBar.remove();

    const bar = document.createElement("div");
    bar.id = "__yard_ctrl_bar";
    bar.style.cssText = "position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-wrap:wrap;justify-content:center;gap:5px;background:rgba(15,23,42,0.86);padding:6px 8px;border-radius:14px;border:1px solid rgba(255,255,255,0.22);backdrop-filter:blur(6px);max-width:92vw;";
    const mkBtn = (txt, bg, fn) => {
      const b = document.createElement("button");
      b.textContent = txt;
      b.style.cssText = `background:${bg};color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:8px;padding:5px 8px;font-size:11px;font-weight:bold;cursor:pointer;`;
      b.onclick = fn;
      return b;
    };
    bar.appendChild(mkBtn("حجم البيت +", "#7c3aed", () => adjustAll(0, 0, 0, 0, 0.12)));
    bar.appendChild(mkBtn("حجم البيت -", "#7c3aed", () => adjustAll(0, 0, 0, 0, -0.12)));
    bar.appendChild(mkBtn("تدوير البيت 🔄", "#0369a1", () => adjustAll(0, 0, Math.PI / 8, 0, 0)));
    bar.appendChild(mkBtn("تقديم البيت ⬆️", "#0369a1", () => adjustAll(0, 0, 0, -2, 0)));
    bar.appendChild(mkBtn("إرجاع البيت ⬇️", "#0369a1", () => adjustAll(0, 0, 0, 2, 0)));
    bar.appendChild(mkBtn("أرضية ⬆️", "#1e293b", () => adjustAll(0.25, 0, 0, 0, 0)));
    bar.appendChild(mkBtn("أرضية ⬇️", "#1e293b", () => adjustAll(-0.25, 0, 0, 0, 0)));
    bar.appendChild(mkBtn("أرضية +", "#1e293b", () => adjustAll(0, 0.15, 0, 0, 0)));
    bar.appendChild(mkBtn("أرضية -", "#1e293b", () => adjustAll(0, -0.15, 0, 0, 0)));
    bar.appendChild(mkBtn("حفظ وإخفاء ✅", "#15803d", () => { saveCfg(); bar.remove(); }));
    document.body.appendChild(bar);

    if (playerRef?.current) {
      playerRef.current.position.set(-90, (saved?.yy ?? floorY) + 0.15, 22);
    }
  });
}
