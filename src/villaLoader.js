import { Water } from "three/examples/jsm/objects/Water.js";
import * as THREE from "three";
import { applyCinematicRealism } from "./cinematicBoost";

export function syncLuxuryVilla(scene, loader, roomType, groundRef, playerRef) {
  const sc = scene || window.__vscene;
  const ld = loader || window.__vloader;
  if (!sc || !ld) return setTimeout(() => syncLuxuryVilla(window.__vscene, window.__vloader, roomType, groundRef, playerRef), 300);

  const oldBox = document.getElementById("_veloura_world_ctrl");
  if (oldBox) oldBox.remove();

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

      const wCv = document.createElement("canvas"); wCv.width = 512; wCv.height = 512;
  const wCtx = wCv.getContext("2d");
  const img = wCtx.createImageData(512, 512);
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const u = (x / 512) * Math.PI * 2, v = (y / 512) * Math.PI * 2;
      const nx = Math.cos(u * 6 + Math.sin(v * 5) * 1.8) * 0.85 + Math.sin((u - v) * 11) * 0.45;
      const ny = Math.sin(v * 6 + Math.cos(u * 5) * 1.8) * 0.85 + Math.cos((u + v) * 11) * 0.45;
      const idx = (y * 512 + x) * 4;
      img.data[idx] = Math.max(0, Math.min(255, Math.floor((nx * 0.5 + 0.5) * 255)));
      img.data[idx + 1] = Math.max(0, Math.min(255, Math.floor((ny * 0.5 + 0.5) * 255)));
      img.data[idx + 2] = 220;
      img.data[idx + 3] = 255;
    }
  }
  wCtx.putImageData(img, 0, 0);
  const waterNormals = new THREE.CanvasTexture(wCv);
  waterNormals.wrapS = waterNormals.wrapT = THREE.RepeatWrapping;

  const ocean = new Water(new THREE.CircleGeometry(3200, 64), {
    textureWidth: 512,
    textureHeight: 512,
    waterNormals,
    sunDirection: new THREE.Vector3(-0.4, 0.35, -0.7).normalize(),
    sunColor: 0xffe49e,
    waterColor: 0x062f87,
    distortionScale: 8.5,
    fog: false
  });
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -0.22;
  if (ocean.material?.uniforms?.size) ocean.material.uniforms.size.value = 6.0;
  if (ocean.material?.uniforms?.rf0) ocean.material.uniforms.rf0.value = 0.04;
  world.add(ocean);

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

  cancelAnimationFrame(window.__domeRaf);
  let tClock = 0;
  const tick = () => {
    window.__domeRaf = requestAnimationFrame(tick);
    if (ocean?.material?.uniforms?.time) ocean.material.uniforms.time.value += 0.035;
    tClock += 0.03 * 1.0;
    

    const p = playerRef?.current;
    if (p) {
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
}
