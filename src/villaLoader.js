import * as THREE from "three";
import { Water } from "three/examples/jsm/objects/Water.js";
import { applyCinematicRealism } from "./cinematicBoost";

export function syncLuxuryVilla(scene, loader, roomType, groundRef, playerRef) {
  const sc = scene || window.__vscene;
  const ld = loader || window.__vloader;
  if (!sc || !ld) return setTimeout(() => syncLuxuryVilla(window.__vscene, window.__vloader, roomType, groundRef, playerRef), 300);

  const rType = roomType || "party_villa";
  const targetName = rType === "party_villa" ? "_biodome_paradise_world" : "_open_world_ground";

  if (rType !== "party_villa") {
    const oldBox = document.getElementById("_veloura_time_ctrl");
    if (oldBox) oldBox.remove();
    if (sc.getObjectByName(targetName)) return;
    sc.children.filter(c => c.name && (c.name.startsWith("_lux_villa") || c.name === "_villa_yard_barrier" || c.name === "_open_world_ground" || c.name === "_biodome_paradise_world")).forEach(old => sc.remove(old));
    sc.fog = null;
    const wg = new THREE.Group(); wg.name = "_open_world_ground";
    const bg = new THREE.Mesh(new THREE.BoxGeometry(400, 1, 400), new THREE.MeshStandardMaterial({ color: 0x2b3a4a, roughness: 0.85 }));
    bg.position.set(0, -0.5, 0); bg.receiveShadow = true; wg.add(bg);
    if (groundRef?.current) { groundRef.current.length = 0; groundRef.current.push(bg); }
    sc.add(wg);
    if (playerRef?.current) playerRef.current.position.set(0, 0.15, 0);
    return;
  }

  let world = sc.getObjectByName("_biodome_paradise_world");
  if (!world) {
    sc.children.filter(c => c.name && (c.name.startsWith("_lux_villa") || c.name === "_villa_yard_barrier" || c.name === "_open_world_ground")).forEach(old => sc.remove(old));
    world = new THREE.Group();
    world.name = "_biodome_paradise_world";
    sc.add(world);
    if (window.__vrenderer) applyCinematicRealism(window.__vrenderer, sc);

    // 1. البحر الواقعي
    const wCv = document.createElement("canvas"); wCv.width = 512; wCv.height = 512;
    const wCtx = wCv.getContext("2d");
    const img = wCtx.createImageData(512, 512);
    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 512; x++) {
        const u = (x / 512) * Math.PI * 2, v = (y / 512) * Math.PI * 2;
        const nx = Math.sin(u * 2 + Math.cos(v * 2) * 0.8) * 0.28 + Math.cos((u + v) * 4) * 0.15;
        const ny = Math.cos(v * 2 + Math.sin(u * 2) * 0.8) * 0.28 + Math.sin((u - v) * 4) * 0.15;
        const idx = (y * 512 + x) * 4;
        img.data[idx] = Math.floor((nx * 0.5 + 0.5) * 255);
        img.data[idx + 1] = Math.floor((ny * 0.5 + 0.5) * 255);
        img.data[idx + 2] = 255; img.data[idx + 3] = 255;
      }
    }
    wCtx.putImageData(img, 0, 0);
    const waterNormals = new THREE.CanvasTexture(wCv);
    waterNormals.wrapS = waterNormals.wrapT = THREE.RepeatWrapping;

    const ocean = new Water(new THREE.CircleGeometry(3200, 64), {
      textureWidth: 512, textureHeight: 512, waterNormals,
      sunDirection: new THREE.Vector3(-0.3, 0.88, -0.4).normalize(),
      sunColor: 0xffe8b3, waterColor: 0x063594, distortionScale: 1.8, fog: false
    });
    ocean.name = "_real_ocean";
    ocean.rotation.x = -Math.PI / 2; ocean.position.y = -0.22;
    if (ocean.material?.uniforms?.size) ocean.material.uniforms.size.value = 1.4;
    if (ocean.material?.uniforms?.rf0) ocean.material.uniforms.rf0.value = 0.02;
    world.add(ocean);

    // 2. الجزيرة والعشب المخملي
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

    const R = 76;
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

    // 3. قبة الليل الكامل + النجوم + القمر الواقعي
    const nightSkyMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2950, 32, 24),
      new THREE.MeshBasicMaterial({ color: 0x020617, side: THREE.BackSide, transparent: true, opacity: 0, fog: false })
    );
    nightSkyMesh.name = "_night_sky";
    world.add(nightSkyMesh);

    const starGeo = new THREE.BufferGeometry();
    const starPts = [];
    for (let i = 0; i < 1200; i++) {
      const th = Math.random() * Math.PI * 2, ph = Math.random() * Math.PI * 0.46, sr = 2850;
      starPts.push(sr * Math.sin(ph) * Math.cos(th), sr * Math.cos(ph) + 40, sr * Math.sin(ph) * Math.sin(th));
    }
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPts, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 9.5, transparent: true, opacity: 0, fog: false });
    const stars = new THREE.Points(starGeo, starMat); stars.name = "_night_stars";
    world.add(stars);

    const mCv = document.createElement("canvas"); mCv.width = 512; mCv.height = 512;
    const mCtx = mCv.getContext("2d");
    const mGrad = mCtx.createRadialGradient(210, 200, 30, 256, 256, 256);
    mGrad.addColorStop(0, "#ffffff"); mGrad.addColorStop(0.65, "#e2e8f0"); mGrad.addColorStop(1, "#94a3b8");
    mCtx.fillStyle = mGrad; mCtx.fillRect(0, 0, 512, 512);
    [[180,170,42,0.16],[310,210,55,0.14],[240,320,48,0.15],[150,290,32,0.12],[340,330,36,0.13],[270,130,28,0.11]].forEach(([cx,cy,r,op]) => {
      const cg = mCtx.createRadialGradient(cx,cy,r*0.2,cx,cy,r);
      cg.addColorStop(0, `rgba(71,85,105,${op})`); cg.addColorStop(1, "rgba(255,255,255,0)");
      mCtx.fillStyle = cg; mCtx.beginPath(); mCtx.arc(cx,cy,r,0,Math.PI*2); mCtx.fill();
    });
    const moonTex = new THREE.CanvasTexture(mCv); moonTex.colorSpace = THREE.SRGBColorSpace;
    const moonGroup = new THREE.Group(); moonGroup.name = "_real_moon";
    const moonMat = new THREE.MeshBasicMaterial({ map: moonTex, transparent: true, opacity: 0, fog: false });
    moonGroup.add(new THREE.Mesh(new THREE.SphereGeometry(85, 32, 32), moonMat));

    const haloCv = document.createElement("canvas"); haloCv.width = 256; haloCv.height = 256;
    const hCtx = haloCv.getContext("2d");
    const hGrad = hCtx.createRadialGradient(128,128,28,128,128,128);
    hGrad.addColorStop(0, "rgba(224,242,254,0.68)"); hGrad.addColorStop(0.45, "rgba(186,230,253,0.22)"); hGrad.addColorStop(1, "rgba(186,230,253,0)");
    hCtx.fillStyle = hGrad; hCtx.fillRect(0,0,256,256);
    const haloMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(haloCv), transparent: true, opacity: 0, depthWrite: false, fog: false });
    const haloSprite = new THREE.Sprite(haloMat); haloSprite.scale.set(400, 400, 1);
    moonGroup.add(haloSprite);
    moonGroup.position.set(-420, 460, -1750);
    world.add(moonGroup);

    const moonLight = new THREE.DirectionalLight(0xbae6fd, 0); moonLight.name = "_moon_light";
    moonLight.position.set(-420, 460, -1750);
    const poolGlow = new THREE.PointLight(0x00e5ff, 0, 55); poolGlow.name = "_pool_glow"; poolGlow.position.set(0, 4, 14);
    const villaGlow = new THREE.PointLight(0xffb703, 0, 65); villaGlow.name = "_villa_glow"; villaGlow.position.set(0, 9, -6);
    world.add(moonLight, poolGlow, villaGlow);

    // 4. القبة الزجاجية والفيلا
    const glassDome = new THREE.Mesh(
      new THREE.SphereGeometry(R - 0.4, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.09, roughness: 0.02, metalness: 0.05, envMapIntensity: 1.8, side: THREE.DoubleSide, depthWrite: false })
    );
    glassDome.position.y = 0.2; world.add(glassDome);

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
  }

  
  const _sv = JSON.parse(localStorage.getItem("_veloura_sky_saved") || "null");
  window.__skyCycle = _sv ? { ..._sv, saved: true } : { durationSec: 1800, phase: 0, paused: false, saved: true };

  const oldBox = document.getElementById("_veloura_time_ctrl");
  if (oldBox) oldBox.remove();

  if (window.__skyCycle.saved) return;
  const tBox = document.createElement("div");
  tBox.id = "_veloura_time_ctrl";
  tBox.style.cssText = "position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:99999;display:flex;flex-direction:column;gap:8px;background:linear-gradient(145deg,rgba(10,16,32,0.9),rgba(20,30,58,0.85));backdrop-filter:blur(18px) saturate(160%);padding:10px 14px;border-radius:18px;border:1px solid rgba(148,163,184,0.32);box-shadow:0 12px 32px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.18);color:#f8fafc;font-size:11px;font-family:system-ui,sans-serif;width:300px;";
  tBox.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:5px;"><span id="_tc_label" style="font-weight:700;color:#fde68a;min-width:65px;">☀️ نهار</span><button id="_tc_dur" style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);color:#e2e8f0;border-radius:10px;padding:4px 8px;font-weight:600;">المدة: 1 ساعة</button><button id="_tc_pause" style="background:linear-gradient(135deg,#0284c7,#0369a1);border:1px solid rgba(56,189,248,0.45);color:#fff;border-radius:10px;padding:4px 9px;font-weight:600;">إيقاف</button><button id="_tc_save" style="background:linear-gradient(135deg,#059669,#047857);border:1px solid rgba(52,211,153,0.5);color:#fff;border-radius:10px;padding:4px 10px;font-weight:700;">احفظ</button></div><div style="display:flex;align-items:center;gap:8px;background:rgba(0,0,0,0.32);padding:5px 9px;border-radius:12px;border:1px solid rgba(255,255,255,0.1);"><span>☀️</span><input id="_tc_slider" type="range" min="0" max="100" value="0" style="flex:1;accent-color:#38bdf8;height:5px;" /><span>🌕</span></div>`;
  document.body.appendChild(tBox);

  const durations = [{ label: "1 د", sec: 60 }, { label: "10 د", sec: 600 }, { label: "30 د", sec: 1800 }, { label: "1 ساعة", sec: 3600 }, { label: "3 ساعات", sec: 10800 }, { label: "6 ساعات", sec: 21600 }];
  let dIdx = 3;
  document.getElementById("_tc_dur").onclick = () => {
    dIdx = (dIdx + 1) % durations.length;
    window.__skyCycle.durationSec = durations[dIdx].sec;
    document.getElementById("_tc_dur").textContent = "المدة: " + durations[dIdx].label;
  };
  document.getElementById("_tc_pause").onclick = () => {
    window.__skyCycle.paused = !window.__skyCycle.paused;
    document.getElementById("_tc_pause").textContent = window.__skyCycle.paused ? "تشغيل" : "إيقاف";
  };
  document.getElementById("_tc_slider").oninput = (e) => {
    window.__skyCycle.paused = true;
    document.getElementById("_tc_pause").textContent = "تشغيل";
    window.__skyCycle.phase = Number(e.target.value) / 100;
  };
  document.getElementById("_tc_save").onclick = () => {
    localStorage.setItem("_veloura_sky_saved", JSON.stringify(window.__skyCycle));
    tBox.remove();
  };

  const ocean = world.getObjectByName("_real_ocean");
  const nightSkyMesh = world.getObjectByName("_night_sky");
  const stars = world.getObjectByName("_night_stars");
  const moonGroup = world.getObjectByName("_real_moon");
  const moonLight = world.getObjectByName("_moon_light");
  const poolGlow = world.getObjectByName("_pool_glow");
  const villaGlow = world.getObjectByName("_villa_glow");

  cancelAnimationFrame(window.__domeRaf);
  let lastTime = performance.now();
  const tick = (now = performance.now()) => {
    window.__domeRaf = requestAnimationFrame(tick);
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    if (ocean?.material?.uniforms?.time) ocean.material.uniforms.time.value += 0.025;
    const cyc = window.__skyCycle;
    if (!cyc.paused) {
      cyc.phase = (cyc.phase + dt / cyc.durationSec) % 1;
      const sl = document.getElementById("_tc_slider");
      if (sl) sl.value = Math.round(cyc.phase * 100);
    }
    const pVal = cyc.phase;
    let bgInt = 0.65, envInt = 0.72, nightOp = 0, starOp = 0, nightLight = 0, waterHex = 0x063594, sunHex = 0xffe8b3, labelTxt = "☀️ نهار";
    if (pVal < 0.38) { labelTxt = "☀️ نهار"; }
    else if (pVal < 0.55) { const k = (pVal - 0.38) / 0.17; bgInt = 0.65 - k * 0.45; envInt = 0.72 - k * 0.45; nightOp = k * 0.45; starOp = k * 0.35; waterHex = 0x162447; sunHex = 0xff7b39; nightLight = k * 3.0; labelTxt = "🌅 غروب"; }
    else if (pVal < 0.88) { const k = Math.min(1, (pVal - 0.55) / 0.12); bgInt = 0.28 * (1 - k); envInt = 0.35 - k * 0.27; nightOp = 0.45 + k * 0.55; starOp = 0.35 + k * 0.65; nightLight = 3.0 + k * 4.5; waterHex = 0x020817; sunHex = 0x1e293b; labelTxt = k > 0.7 ? "🌑 ليل كامل" : "🌙 ليل"; }
    else { const k = (pVal - 0.88) / 0.12; bgInt = k * 1.0; envInt = 0.08 + k * 1.02; nightOp = 1.0 * (1 - k); starOp = 1.0 * (1 - k); nightLight = 7.5 * (1 - k); waterHex = 0x063594; sunHex = 0xffe8b3; labelTxt = "🌤️ فجر"; }

    sc.backgroundIntensity = Math.max(0.01, bgInt);
    sc.environmentIntensity = Math.max(0.08, envInt);
    if (nightSkyMesh) nightSkyMesh.material.opacity = nightOp;
    if (stars) stars.material.opacity = starOp;
    if (moonGroup) {
      moonGroup.children[0].material.opacity = starOp;
      moonGroup.children[1].material.opacity = starOp * 0.85;
      moonGroup.position.y = 180 + starOp * 340;
    }
    if (moonLight) moonLight.intensity = starOp * 1.1;
    if (poolGlow) poolGlow.intensity = nightLight;
    if (villaGlow) villaGlow.intensity = nightLight * 0.95;
    if (ocean?.material?.uniforms?.waterColor) ocean.material.uniforms.waterColor.value.setHex(waterHex);
    if (ocean?.material?.uniforms?.sunColor) ocean.material.uniforms.sunColor.value.setHex(sunHex);
    const lblEl = document.getElementById("_tc_label");
    if (lblEl && lblEl.textContent !== labelTxt) lblEl.textContent = labelTxt;
    const p = playerRef?.current;
    if (p) {
      const maxR = 76 - 2.8;
      const dist = Math.hypot(p.position.x, p.position.z);
      if (dist > maxR) { const ang = Math.atan2(p.position.z, p.position.x); p.position.x = Math.cos(ang) * maxR; p.position.z = Math.sin(ang) * maxR; }
    }
  };
  tick();
}
