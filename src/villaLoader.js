import * as THREE from "three";
import { applyCinematicRealism } from "./cinematicBoost";

export function syncLuxuryVilla(scene, loader, roomType, groundRef, playerRef) {
  const sc = scene || window.__vscene;
  const ld = loader || window.__vloader;
  if (!sc || !ld) return setTimeout(() => syncLuxuryVilla(window.__vscene, window.__vloader, roomType, groundRef, playerRef), 300);

  const rType = roomType || "party_villa";
  const targetName = rType === "party_villa" ? "_biodome_paradise_world" : "_open_world_ground";
  if (sc.getObjectByName(targetName)) return;

  sc.children.filter(c => c.name && (c.name.startsWith("_lux_villa") || c.name === "_villa_yard_barrier" || c.name === "_open_world_ground" || c.name === "_biodome_paradise_world")).forEach(old => sc.remove(old));

  if (rType !== "party_villa") {
    sc.fog = null;
    const wg = new THREE.Group(); wg.name = "_open_world_ground";
    const bg = new THREE.Mesh(new THREE.BoxGeometry(400, 1, 400), new THREE.MeshStandardMaterial({ color: 0x2b3a4a, roughness: 0.85 }));
    bg.position.set(0, -0.5, 0); bg.receiveShadow = true; wg.add(bg);
    if (groundRef?.current) { groundRef.current.length = 0; groundRef.current.push(bg); }
    sc.add(wg);
    if (playerRef?.current) playerRef.current.position.set(0, 0.15, 0);
    return;
  }

  const world = new THREE.Group();
  world.name = "_biodome_paradise_world";
  sc.add(world);
  if (window.__vrenderer) applyCinematicRealism(window.__vrenderer, sc);

  // بحر واقعي يغطي الأفق بالكامل حتى القبة السماوية
  const wCv = document.createElement("canvas"); wCv.width = 256; wCv.height = 256;
  const wCtx = wCv.getContext("2d"); wCtx.fillStyle = "#808080"; wCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    for (let x = 0; x < 256; x += 6) {
      const v = 128 + Math.sin(x * 0.18 + y * 0.45) * 45;
      wCtx.fillStyle = `rgb(${v},${v},${v})`;
      wCtx.fillRect(x, y, 6, 2);
    }
  }
  const waveTex = new THREE.CanvasTexture(wCv);
  waveTex.wrapS = waveTex.wrapT = THREE.RepeatWrapping;
  waveTex.repeat.set(220, 220);

    const oceanMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b3d91,
    roughness: 0.12,
    metalness: 0.85,
    bumpMap: waveTex,
    bumpScale: 0.55,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.9
  });
  const oceanGeo = new THREE.PlaneGeometry(3200, 3200, 64, 64);
  oceanGeo.rotateX(-Math.PI / 2);
  const ocean = new THREE.Mesh(oceanGeo, oceanMat);
  ocean.position.y = 0.02;
  world.add(ocean);

  // عشب مخملي واقعي + حافة الجزيرة
  const gCv = document.createElement("canvas"); gCv.width = 512; gCv.height = 512;
  const gCtx = gCv.getContext("2d"); gCtx.fillStyle = "#23572c"; gCtx.fillRect(0, 0, 512, 512);
  const bCv = document.createElement("canvas"); bCv.width = 512; bCv.height = 512;
  const bCtx = bCv.getContext("2d"); bCtx.fillStyle = "#707070"; bCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 20000; i++) {
    const gx = Math.random() * 512, gy = Math.random() * 512;
    gCtx.fillStyle = ["#2d6a36", "#1b4722", "#3a7d44", "#24592d"][i % 4];
    gCtx.fillRect(gx, gy, 2, 5);
    bCtx.fillStyle = i % 2 === 0 ? "#d0d0d0" : "#303030";
    bCtx.fillRect(gx, gy, 2, 5);
  }
  const grassTex = new THREE.CanvasTexture(gCv); grassTex.colorSpace = THREE.SRGBColorSpace;
  grassTex.wrapS = grassTex.wrapT = THREE.RepeatWrapping; grassTex.repeat.set(38, 38);
  const grassBump = new THREE.CanvasTexture(bCv);
  grassBump.wrapS = grassBump.wrapT = THREE.RepeatWrapping; grassBump.repeat.set(38, 38);

  let R = 76;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(R + 1.5, R + 2.2, 1.2, 72), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 }));
  rim.position.y = -0.45; rim.receiveShadow = true;
  const grass = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, 1.3, 72),
    new THREE.MeshPhysicalMaterial({ map: grassTex, bumpMap: grassBump, bumpScale: 0.3, roughness: 0.85, sheen: 0.65, sheenColor: new THREE.Color(0x4ade80) })
  );
  grass.position.y = -0.42; grass.receiveShadow = true;
  world.add(rim, grass);

  const path = new THREE.Mesh(new THREE.BoxGeometry(10, 0.12, 42), new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.2, clearcoat: 0.6 }));
  path.position.set(0, 0.24, 26); path.receiveShadow = true; world.add(path);

  if (groundRef?.current) { groundRef.current.length = 0; groundRef.current.push(grass, rim, path); }

  // قبة زجاجية صافية
  const glassDome = new THREE.Mesh(
    new THREE.SphereGeometry(R - 0.4, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.09, roughness: 0.02, metalness: 0.05, envMapIntensity: 1.8, side: THREE.DoubleSide, depthWrite: false })
  );
  glassDome.position.y = 0.2; world.add(glassDome);

  // الفيلا داخل القبة
  ld.load("/luxury_villa.glb", (gltf) => {
    const v = gltf.scene; v.name = "_lux_villa_inside_dome";
    const vb = new THREE.Box3().setFromObject(v), vs = vb.getSize(new THREE.Vector3()), vc = vb.getCenter(new THREE.Vector3());
    const s = 60 / (Math.max(vs.x, vs.z) || 1);
    v.scale.setScalar(s); v.position.set(-vc.x * s, -vb.min.y * s - 1.4, -vc.z * s - 8); v.updateMatrixWorld(true);
    v.traverse((c) => {
      if (c.isMesh) {
        c.castShadow = true; c.receiveShadow = true;
        if (groundRef?.current) groundRef.current.push(c);
        const nm = (c.name || "").toLowerCase(), mn = (c.material?.name || "").toLowerCase();
        if (nm.includes("pool") || nm.includes("water") || mn.includes("water")) {
          c.material = new THREE.MeshPhysicalMaterial({ color: 0x00d4ff, roughness: 0.04, metalness: 0.1, clearcoat: 1.0, envMapIntensity: 2.0 });
        } else if (nm.includes("glass") || nm.includes("window") || mn.includes("glass")) {
          c.material = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, roughness: 0.05, metalness: 0.9, transparent: true, opacity: 0.55, envMapIntensity: 2.2 });
        } else if (c.material) { c.material.envMapIntensity = 1.5; }
      }
    });
    world.add(v);
  });

  if (playerRef?.current) playerRef.current.position.set(0, 0.5, 34);

  // حلقة حركة الماء + قفل الحاجز الزجاجي الصارم 60fps
    window.__worldCtrl = { waveSpeed: 2.2, waveHeight: 0.85, waveShape: "smooth", waterY: 0.02, barrierActive: true };
  cancelAnimationFrame(window.__domeRaf);
  let tClock = 0;
  const tick = () => {
    window.__domeRaf = requestAnimationFrame(tick);
    const cfg = window.__worldCtrl || {};
    tClock += 0.03 * (cfg.waveSpeed || 0);
    ocean.position.y += (cfg.waterY - ocean.position.y) * 0.12;

    if (cfg.waveSpeed > 0) {
      waveTex.offset.x = (waveTex.offset.x + 0.0008 * cfg.waveSpeed) % 1;
      waveTex.offset.y = (waveTex.offset.y + 0.0005 * cfg.waveSpeed) % 1;
      const pos = oceanGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vz = pos.getZ(i);
        if (Math.hypot(vx, vz) < 450) {
          const wy = cfg.waveShape === "choppy"
            ? (Math.sin(vx * 0.06 + tClock * 1.6) + Math.cos(vz * 0.08 + tClock * 1.4)) * cfg.waveHeight
            : Math.sin(vx * 0.03 + vz * 0.03 + tClock) * cfg.waveHeight;
          pos.setY(i, wy);
        }
      }
      pos.needsUpdate = true;
    }

    const p = playerRef?.current;
    if (p && cfg.barrierActive) {
      const maxR = R - 2.8;
      const dist = Math.hypot(p.position.x, p.position.z);
      if (dist > maxR) {
        const ang = Math.atan2(p.position.z, p.position.x);
        p.position.x = Math.cos(ang) * maxR;
        p.position.z = Math.sin(ang) * maxR;
      }
    }
  };
  tick();

  const oldBox = document.getElementById("_veloura_world_ctrl");
  if (oldBox) oldBox.remove();

  const box = document.createElement("div");
  box.id = "_veloura_world_ctrl";
  box.style.cssText = "position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:999;display:flex;flex-wrap:wrap;justify-content:center;gap:5px;background:rgba(10,18,36,0.75);backdrop-filter:blur(12px);padding:6px 10px;border-radius:14px;border:1px solid rgba(56,189,248,0.35);color:#fff;font-size:10px;font-family:sans-serif;max-width:440px;";
  box.innerHTML = `
    <button id="_wc_up" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:5px 8px;font-weight:bold;">رفع ▲</button><button id="_wc_dn" style="background:#0369a1;color:#fff;border:none;border-radius:7px;padding:5px 8px;font-weight:bold;">تنزيل ▼</button>
    <button id="_wc_shape" style="background:#1d4ed8;color:#fff;border:none;border-radius:7px;padding:5px 8px;font-weight:bold;">شكل الموج: ناعم</button>
    <button id="_wc_wave" style="background:#0ea5e9;color:#fff;border:none;border-radius:7px;padding:5px 8px;font-weight:bold;">ارتفاع الموج: متوسط</button>
    <button id="_wc_color" style="background:#1e3a8a;color:#fff;border:none;border-radius:7px;padding:5px 8px;font-weight:bold;">اللون: أزرق ملكي</button>
    <button id="_wc_sky" style="background:#4338ca;color:#fff;border:none;border-radius:7px;padding:5px 8px;font-weight:bold;">الجو: نهار / ليل</button>
  `;
  document.body.appendChild(box);

  document.getElementById("_wc_up").onclick = () => {
    window.__worldCtrl.waterY = Math.min(2.2, window.__worldCtrl.waterY + 0.35);
  };
  document.getElementById("_wc_dn").onclick = () => {
    window.__worldCtrl.waterY = Math.max(-1.5, window.__worldCtrl.waterY - 0.35);
  };

  let isChoppy = false;
  document.getElementById("_wc_shape").onclick = () => {
    isChoppy = !isChoppy;
    window.__worldCtrl.waveShape = isChoppy ? "choppy" : "smooth";
    document.getElementById("_wc_shape").textContent = isChoppy ? "شكل الموج: متلاطم" : "شكل الموج: ناعم";
  };

  let hIdx = 1;
  const heights = [
    { label: "ساكن", h: 0, sp: 0 },
    { label: "متوسط", h: 0.35, sp: 1 },
    { label: "عالي", h: 0.85, sp: 2.2 }
  ];
  document.getElementById("_wc_wave").onclick = () => {
    hIdx = (hIdx + 1) % heights.length;
    window.__worldCtrl.waveHeight = heights[hIdx].h;
    window.__worldCtrl.waveSpeed = heights[hIdx].sp;
    document.getElementById("_wc_wave").textContent = "ارتفاع الموج: " + heights[hIdx].label;
  };

  const colors = [
    { name: "أزرق ملكي", hex: 0x0b3d91 },
    { name: "فيروزي", hex: 0x0891b2 },
    { name: "أزرق عميق", hex: 0x051c47 }
  ];
  let cIdx = 0;
  document.getElementById("_wc_color").onclick = () => {
    cIdx = (cIdx + 1) % colors.length;
    oceanMat.color.setHex(colors[cIdx].hex);
    document.getElementById("_wc_color").textContent = "اللون: " + colors[cIdx].name;
  };

  let isNight = false;
  document.getElementById("_wc_sky").onclick = () => {
    isNight = !isNight;
    sc.backgroundIntensity = isNight ? 0.18 : 1.0;
    sc.environmentIntensity = isNight ? 0.35 : 1.15;
  };
}
