import * as THREE from "three";

function makeWoodTex() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#6e472b";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 180; i++) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(42,24,12,0.18)" : "rgba(155,105,68,0.14)";
    ctx.fillRect(0, i * 3, 512, 1.5 + (i % 3));
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 4);
  t.anisotropy = 16;
  return t;
}

function makeGrassTex() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#3f7a2c";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 14000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = i % 3 === 0 ? "#4e9137" : i % 3 === 1 ? "#336622" : "#5ca342";
    ctx.fillRect(x, y, 2, 4);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(36, 36);
  t.anisotropy = 16;
  return t;
}

function makeStoneWallTex() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#5c493c";
  ctx.fillRect(0, 0, 512, 512);
  const rows = 8, cols = 4;
  const rh = 512 / rows, cw = 512 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw / 2);
    for (let col = -1; col <= cols; col++) {
      ctx.fillStyle = (r + col) % 2 === 0 ? "#6b5546" : "#544134";
      ctx.fillRect(col * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(28, 2);
  t.anisotropy = 16;
  return t;
}

export function buildRealisticInteriorAndAvatar(scene, villaObj, groundRef, playerRef) {
  if (!scene) return;

  localStorage.removeItem("__veloura_custom_furniture");
  ["__villa_interior", "__villa_clear_lights"].forEach((name) => {
    const obj = scene.getObjectByName(name);
    if (obj) scene.remove(obj);
  });
  ["__build_toggle_btn", "__build_panel", "__veloura_sit_btn", "__yard_ctrl_bar"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  // 1. ترقية محرك الريندر إلى HD
  const canvas = document.querySelector("canvas");
  if (canvas && window.__vrenderer) {
    window.__vrenderer.setPixelRatio(Math.min(window.devicePixelRatio || 2, 2.5));
    window.__vrenderer.toneMapping = THREE.ACESFilmicToneMapping;
    window.__vrenderer.toneMappingExposure = 1.12;
    window.__vrenderer.shadowMap.enabled = true;
    window.__vrenderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  const woodTex = makeWoodTex();
  const grassTex = makeGrassTex();
  const stoneTex = makeStoneWallTex();

  // 2. ترقية خامات البيت الجوزي إلى HD
  if (villaObj) {
    villaObj.traverse((c) => {
      if (!c.isMesh) return;
      c.castShadow = true;
      c.receiveShadow = true;
      if (c.material) {
        if (c.material.color && c.material.color.getHex() === 0x7a5338) {
          c.material.map = woodTex;
          c.material.bumpMap = woodTex;
          c.material.bumpScale = 0.04;
          c.material.roughness = 0.48;
          c.material.needsUpdate = true;
        }
        if (c.material.map) c.material.map.anisotropy = 16;
      }
    });

    const box = new THREE.Box3().setFromObject(villaObj);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    const lightsGroup = new THREE.Group();
    lightsGroup.name = "__villa_clear_lights";

    const hemi = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 1.3);
    lightsGroup.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbeb, 1.6);
    sun.position.set(center.x + 45, box.max.y + 55, center.z + 45);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    lightsGroup.add(sun);

    [
      [center.x, box.min.y + 4.5, center.z],
      [center.x - size.x * 0.22, box.min.y + 4.5, center.z],
      [center.x + size.x * 0.22, box.min.y + 4.5, center.z],
    ].forEach(([x, y, z]) => {
      const pl = new THREE.PointLight(0xfff7ed, 1.6, 38);
      pl.position.set(x, y, z);
      lightsGroup.add(pl);
    });

    scene.add(lightsGroup);
  }

  // 3. ترقية الأرضية والحاجز إلى HD
  const yard = scene.getObjectByName("__villa_yard_barrier");
  if (yard) {
    yard.children.forEach((m, idx) => {
      if (!m.isMesh) return;
      if (idx === 0) {
        m.material = new THREE.MeshStandardMaterial({
          map: grassTex,
          bumpMap: grassTex,
          bumpScale: 0.05,
          roughness: 0.85,
        });
      } else {
        m.material = new THREE.MeshStandardMaterial({
          map: stoneTex,
          bumpMap: stoneTex,
          bumpScale: 0.08,
          roughness: 0.65,
        });
      }
    });
  }

  // 4. ترقية وضعية وخامات الشخصية إلى HD
  let avatarEnhanced = false;
  const armBones = { lArm: null, rArm: null };

  const enhanceAvatarLoop = () => {
    const p = playerRef?.current;
    if (p && !avatarEnhanced && p.children[0]) {
      p.children[0].traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!m) return;
            if (m.map) m.map.anisotropy = 16;
            if (m.normalMap) m.normalMap.anisotropy = 16;
            m.needsUpdate = true;
          });
        }
        if (obj.isBone) {
          const bn = obj.name.toLowerCase();
          if (/left.*upper.*arm|leftarm|l_upperarm/.test(bn)) armBones.lArm = obj;
          if (/right.*upper.*arm|rightarm|r_upperarm/.test(bn)) armBones.rArm = obj;
        }
      });
      if (armBones.lArm || armBones.rArm) avatarEnhanced = true;
    }
    if (armBones.lArm) { armBones.lArm.rotation.x = 0.05; armBones.lArm.rotation.z = -1.25; }
    if (armBones.rArm) { armBones.rArm.rotation.x = 0.05; armBones.rArm.rotation.z = 1.25; }
    requestAnimationFrame(enhanceAvatarLoop);
  };
  requestAnimationFrame(enhanceAvatarLoop);
}
