import { syncLuxuryVilla } from "./villaLoader";
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

export default function World3DScene({ roomType = 'island', gender = 'male', actionEvent, onNearChairChange, onLoadProgress, furnitureEvent, settings = { sensitivity: 5, runSensitivity: 5, quality: 'high' } }) {
  const mountRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const playerRef = useRef(null);
  const groundRef = useRef([]);

    if (false && roomType === "party_villa" || roomType === "villa" || roomType === "luxury_villa") {
      loader.load("/luxury_villa.glb", (vGltf) => {
        const villa = vGltf.scene;
        const vb = new THREE.Box3().setFromObject(villa);
        const vs = vb.getSize(new THREE.Vector3());
        const vc = vb.getCenter(new THREE.Vector3());
        const vScale = 55 / (Math.max(vs.x, vs.z) || 1);
        villa.scale.setScalar(vScale);
        villa.position.set(-vc.x * vScale, -vb.min.y * vScale - 1.5, -vc.z * vScale - 12);
        villa.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material) o.material.envMapIntensity = 1.35; } });
    scene.add(villa);
        villa.traverse((c) => { if (c.isMesh) groundRef.current.push(c); });
        if (playerRef.current) playerRef.current.position.set(0, 1.5, 6);
      });
    }

  const oceanMeshRef = useRef(null);
  const doorsRef = useRef([]);
  const joyRef = useRef({ x: 0, y: 0, speed: 0 });
  const camAngles = useRef({ yaw: 0, pitch: 0.25 });
  const sensRef = useRef(settings.sensitivity || 5);
  const runSensRef = useRef(settings.runSensitivity || 5);
  const jumpVelRef = useRef(0);
  const isGroundedRef = useRef(true);
  const [joyKnob, setJoyKnob] = useState({ x: 0, y: 0 });
  const [nearDoor, setNearDoor] = useState(null);
  const joyTouchId = useRef(null);
  const camTouchId = useRef(null);
  const joyCenter = useRef({ x: 0, y: 0 });
  const lastCamPos = useRef({ x: 0, y: 0 });

  
  useEffect(() => {
    const r = rendererRef.current;
    const el = mountRef.current;
    if (!r || !el) return;
    const w = el.clientWidth || window.innerWidth;
    const h = el.clientHeight || window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    if (settings.quality === "high") {
      r.setPixelRatio(Math.min(dpr, 2.5));
      r.shadowMap.enabled = true;
      r.shadowMap.type = THREE.PCFSoftShadowMap;
      r.shadowMap.needsUpdate = true;
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.toneMappingExposure = 0.78;
      if (sceneRef.current) {
        sceneRef.current.traverse((obj) => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
            if (obj.material) {
              obj.material.envMapIntensity = 1.4;
              obj.material.needsUpdate = true;
            }
          }
        });
      }
    } else if (settings.quality === "med") {
      r.setPixelRatio(1);
      r.shadowMap.enabled = false;
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.toneMappingExposure = 0.78;
    } else {
      r.setPixelRatio(0.65);
      r.shadowMap.enabled = false;
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.toneMappingExposure = 0.78;
    }
    r.setSize(w, h, false);
  }, [settings.quality]);

  useEffect(() => {
    sensRef.current = settings.sensitivity || 5;
    runSensRef.current = settings.runSensitivity || 5;
  }, [settings.sensitivity, settings.runSensitivity]);

  useEffect(() => {
    if (!actionEvent || !playerRef.current) return;
    if (actionEvent.type === 'jump' && isGroundedRef.current) {
      jumpVelRef.current = 7.5;
      isGroundedRef.current = false;
    } else if (actionEvent.type === 'punch' || actionEvent.type === 'push') {
      const fwd = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), playerRef.current.rotation.y);
      playerRef.current.position.addScaledVector(fwd, actionEvent.type === 'push' ? 0.8 : 0.35);
    }
  }, [actionEvent]);

  const selFurnRef = useRef(null);
  const addFurn = (t, pos) => {
    const g = new THREE.Group();
    const colors = { sofa: 0x6d28d9, table: 0x38bdf8, lights: 0x00f3ff, flowers: 0xf43f5e, cake: 0xf472b6, arch: 0xfbcfe8 };
    const geo = t === "sofa" ? new THREE.BoxGeometry(2.2, 0.7, 0.9) : t === "arch" ? new THREE.TorusGeometry(1.5, 0.16, 10, 24, Math.PI) : new THREE.CylinderGeometry(0.6, 0.6, 0.8, 16);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: colors[t] || 0xffffff }));
    m.position.y = t === "arch" ? 1.5 : 0.4;
    g.add(m);
    if (t === "lights") { const l = new THREE.PointLight(0x00f3ff, 2.5, 12); l.position.y = 1.5; g.add(l); }
    g.position.copy(pos);
    selFurnRef.current = g;
  };
  useEffect(() => {
    if (!furnitureEvent || !playerRef.current) return;
    if (furnitureEvent.type === "add") addFurn(furnitureEvent.item, playerRef.current.position.clone().add(new THREE.Vector3(0, 0, -2)));
    else if (furnitureEvent.type === "move" && selFurnRef.current) { selFurnRef.current.position.x += furnitureEvent.dx || 0; selFurnRef.current.position.z += furnitureEvent.dz || 0; }
    else if (furnitureEvent.type === "rotate" && selFurnRef.current) selFurnRef.current.rotation.y += Math.PI / 4;
  }, [furnitureEvent]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = window.__globalRealisticSky || new THREE.Color(0x9ec5e5);
    if (window.__globalRealisticSky) scene.environment = window.__globalRealisticSky;
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 15000);

    const renderer = window.__vRenderer || (window.__vRenderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "default" }));
    renderer.setSize(window.innerWidth, window.innerHeight);
    rendererRef.current = renderer;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio === 'high' ? 2 : 1));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.autoUpdate = true;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.78;
    container.innerHTML = '';
    container.innerHTML = ""; container.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x3b6e3c, 1.2));
    const sunLight = new THREE.DirectionalLight(0xfff2d6, 1.1);
    sunLight.position.set(-25, 35, -30);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.bias = -0.0004;
    sunLight.shadow.normalBias = 0.02;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 250;
    sunLight.shadow.camera.left = -65;
    sunLight.shadow.camera.right = 65;
    sunLight.shadow.camera.top = 65;
    sunLight.shadow.camera.bottom = -65;
    const fillLight = new THREE.PointLight(0xe9d5ff, 0.9, 60);
    fillLight.position.set(0, 8, 0);
    scene.add(fillLight);
    scene.add(sunLight);
    

    new RGBELoader().load('/textures/sky.hdr', (tex) => {
      tex.mapping = THREE.EquirectangularReflectionMapping;
      window.__dayHdrTex = tex; scene.background = tex; window.__vSky = tex;
      scene.environment = tex;
      if (scene.backgroundRotation) scene.backgroundRotation.y = Math.PI * 1.15;
      if (scene.environmentRotation) scene.environmentRotation.y = Math.PI * 1.15; window.__vSky = tex;
      window.__vSky = tex;
    });

    const draco = new DRACOLoader();
    draco.setDecoderPath('/draco/');
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco); window.__vScene=scene; window.__vLoader=loader; syncLuxuryVilla(scene,loader,roomType,groundRef,playerRef); if (mountRef.current) { mountRef.current.__scene = scene; mountRef.current.__loader = loader; }

    loader.load('/island.glb', (gltf) => {
      const isl = gltf.scene;
      const box = new THREE.Box3().setFromObject(isl);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const scale = 5000 / (Math.max(size.x, size.z) || 1);
      isl.scale.setScalar(scale);
      isl.position.set(-center.x * scale + 320, -box.min.y * scale - 310, -center.z * scale - 220);

      const m = [];
      isl.traverse((c) => {
        if (c.isMesh) {
          if (c.geometry) c.geometry.computeBoundsTree();
          const b = new THREE.Box3().setFromObject(c);
          const s = b.getSize(new THREE.Vector3());
          const n = (c.name + (c.material?.name || '')).toLowerCase();
          if (s.y >= 600 || n.includes('sky') || n.includes('cloud') || n.includes('dome')) {
            c.visible = false;
          } else {
            c.castShadow = true;
            c.receiveShadow = true;
            if (c.material) { c.material.side = THREE.FrontSide; c.material.precision = "mediump"; }
            m.push(c);
          }
        }
      });
      groundRef.current = m;
      scene.add(isl);
      if (playerRef.current) { playerRef.current.position.set(-90, 6, 2); }

      const seaGeo = new THREE.PlaneGeometry(9000, 9000, 64, 64);
      seaGeo.rotateX(-Math.PI / 2);
      const seaMat = new THREE.MeshStandardMaterial({ color: 0x006994, roughness: 0.15, metalness: 0.85, transparent: true, opacity: 0.78 });
      const liveSea = new THREE.Mesh(seaGeo, seaMat);
      liveSea.position.y = -4.5;
      scene.add(liveSea);
      oceanMeshRef.current = liveSea;

      loader.load('/beach_house.glb', (hGltf) => {
        const house = hGltf.scene;
        const hBox = new THREE.Box3().setFromObject(house);
        const hSize = hBox.getSize(new THREE.Vector3());
        const hCenter = hBox.getCenter(new THREE.Vector3());
        const hScale = 140 / (Math.max(hSize.x, hSize.z) || 1);
        house.scale.setScalar(hScale);
        if (onLoadProgress) onLoadProgress(100);
        const targetX = -90;
        const targetZ = -20;
        let sandY = 0;
        if (m.length > 0) {
          const hRay = new THREE.Raycaster(new THREE.Vector3(targetX, 1000, targetZ), new THREE.Vector3(0, -1, 0));
          const hHits = hRay.intersectObjects(m, true);
          if (hHits.length > 0) sandY = hHits[hHits.length - 1].point.y;
        }
        house.position.set(-hCenter.x * hScale + targetX, -hBox.min.y * hScale + sandY + 2.5, -hCenter.z * hScale + targetZ);
        house.traverse((c) => {
          if (c.isMesh) {
          if (c.geometry) c.geometry.computeBoundsTree();
            c.castShadow = true;
            c.receiveShadow = true;
            if (c.material) { c.material.side = THREE.FrontSide; c.material.precision = "mediump"; }
            groundRef.current.push(c);
          if (playerRef.current) { playerRef.current.position.set(targetX, sandy + 5, targetZ + 24); }
          }
        });
        scene.add(house);

        if (playerRef.current) {
          const sRay = new THREE.Raycaster(new THREE.Vector3(targetX, 1000, targetZ), new THREE.Vector3(0, -1, 0));
          const sHits = sRay.intersectObject(house, true);
          const floorY = sHits.length > 0 ? sHits[0].point.y + 0.2 : sandY + 3.5;
          playerRef.current.position.set(targetX, floorY, targetZ);
        }
      });
    });
    const avatarPath = gender === 'female' ? '/models/female_1.glb' : '/models/male_1.glb';
    if (false && roomType === "party_villa" || roomType === "villa" || roomType === "luxury_villa") { loader.load("/luxury_villa.glb", (v) => { const m = v.scene; const b = new THREE.Box3().setFromObject(m); const sz = b.getSize(new THREE.Vector3()); const c = b.getCenter(new THREE.Vector3()); const sc = 55 / (Math.max(sz.x, sz.z) || 1); m.scale.setScalar(sc); m.position.set(-c.x * sc - 90, -b.min.y * sc + 8, -c.z * sc - 32); scene.add(m); m.traverse((o) => { if (o.isMesh) groundRef.current.push(o); }); }); } if (/villa|فيلا/i.test(roomType || "")) { loader.load("/luxury_villa.glb", (v) => { const m = v.scene; const b = new THREE.Box3().setFromObject(m); const sz = b.getSize(new THREE.Vector3()); const c = b.getCenter(new THREE.Vector3()); const sc = 55 / (Math.max(sz.x, sz.z) || 1); m.scale.setScalar(sc); m.position.set(-c.x * sc - 90, -b.min.y * sc + 8, -c.z * sc - 32); scene.add(m); }); } loader.load(avatarPath, (gltf) => {
      const wrapper = new THREE.Group();
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const scale = 2.6 / (size.y || 1);
      model.scale.setScalar(scale);
      model.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
      model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      wrapper.add(model);
      wrapper.position.set(-90, 10, -20);
      scene.add(wrapper);
      playerRef.current = wrapper;
    });

    const ray = new THREE.Raycaster();
    const down = new THREE.Vector3(0, -1, 0);
    const clock = new THREE.Clock();
    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (oceanMeshRef.current) {
        oceanMeshRef.current.position.y = -4.5 + Math.sin(elapsed * 1.6) * 0.09;
        oceanMeshRef.current.position.z = Math.cos(elapsed * 1.2) * 0.45;
      }

      if (playerRef.current) {
        const { x, y, speed } = joyRef.current;
        const avatarMesh = playerRef.current.children[0];
        if (speed > 0.06) {
          const isRunning = speed > 0.65;
          const v = (isRunning ? 7.2 : 2.3) * (runSensRef.current / 5);
          const moveAngle = Math.atan2(x, y) + camAngles.current.yaw;
          playerRef.current.rotation.y = moveAngle;

          const dirVec = new THREE.Vector3(Math.sin(moveAngle), 0, Math.cos(moveAngle));
          let blocked = false;
          if (groundRef.current.length > 0) {
            [0.45, 1.2, 1.9].forEach((hOffset) => {
              ray.set(new THREE.Vector3(playerRef.current.position.x, playerRef.current.position.y + hOffset, playerRef.current.position.z), dirVec);
              const wallHits = ray.intersectObjects(groundRef.current, true);
              if (wallHits.length > 0 && wallHits[0].distance < 0.95) {
                const hitObj = wallHits[0].object;
                if (hitObj.visible) blocked = true;
              }
            });
          }
          if (!blocked) {
            playerRef.current.position.x += dirVec.x * v * delta;
            playerRef.current.position.z += dirVec.z * v * delta;
          }

          if (avatarMesh) {
            const freq = isRunning ? 15 : 8;
            avatarMesh.position.y = Math.abs(Math.sin(elapsed * freq)) * (isRunning ? 0.07 : 0.03);
            avatarMesh.rotation.z = Math.sin(elapsed * freq) * (isRunning ? 0.04 : 0.015);
          }
        } else if (avatarMesh) {
          avatarMesh.position.y = THREE.MathUtils.lerp(avatarMesh.position.y, 0, 0.2);
          avatarMesh.rotation.z = THREE.MathUtils.lerp(avatarMesh.rotation.z, 0, 0.2);
        }

        let gY = playerRef.current.position.y;
        if (groundRef.current.length > 0) {
          ray.far = 15.0;
        ray.set(new THREE.Vector3(playerRef.current.position.x, playerRef.current.position.y + 1.1, playerRef.current.position.z), down);
          const hits = ray.intersectObjects(groundRef.current, true).filter(h => h.object.visible);
          if (hits.length > 0) gY = hits[0].point.y;
        }

        if (!isGroundedRef.current || playerRef.current.position.y > gY + 0.15) {
          jumpVelRef.current -= 18 * delta;
          playerRef.current.position.y += jumpVelRef.current * delta;
          if (playerRef.current.position.y <= gY) {
            playerRef.current.position.y = gY;
            jumpVelRef.current = 0;
            isGroundedRef.current = true;
          }
        } else {
          playerRef.current.position.y = THREE.MathUtils.lerp(playerRef.current.position.y, gY, 0.35);
        }

        let dist = 4.6;
        const targetY = playerRef.current.position.y + 1.85;
        const headPos = new THREE.Vector3(playerRef.current.position.x, targetY, playerRef.current.position.z);
        const camDir = new THREE.Vector3(
          Math.sin(camAngles.current.yaw) * Math.cos(camAngles.current.pitch),
          Math.sin(camAngles.current.pitch),
          Math.cos(camAngles.current.yaw) * Math.cos(camAngles.current.pitch)
        ).normalize();
        if (groundRef.current.length > 0) {
          ray.far = 5.0;
        ray.set(headPos, camDir);
          const camHits = ray.intersectObjects(groundRef.current, true).filter(h => h.object.visible);
          if (camHits.length > 0 && camHits[0].distance < dist) {
            dist = Math.max(0.8, camHits[0].distance - 0.35);
          }
        }
        camera.position.copy(headPos).addScaledVector(camDir, dist);
        if (camera.position.y < playerRef.current.position.y + 0.25) camera.position.y = playerRef.current.position.y + 0.25;
        camera.lookAt(headPos);

        let closest = null;
        const fwdDir = new THREE.Vector3(Math.sin(playerRef.current.rotation.y), 0, Math.cos(playerRef.current.rotation.y));
        ray.set(new THREE.Vector3(playerRef.current.position.x, playerRef.current.position.y + 1.2, playerRef.current.position.z), fwdDir);
        const frontHits = ray.intersectObjects(groundRef.current, true);
        if (frontHits.length > 0 && frontHits[0].distance < 3.5) {
          const hitMesh = frontHits[0].object;
          let existing = doorsRef.current.find(d => d.mesh === hitMesh);
          if (!existing) {
            existing = { mesh: hitMesh, open: false };
            doorsRef.current.push(existing);
          }
          closest = existing;
        }
        doorsRef.current.forEach((d) => { d.mesh.visible = !d.open; });
        setNearDoor((prev) => (prev?.mesh === closest?.mesh && prev?.open === closest?.open ? prev : closest ? { ...closest } : null));
      }
      window.__vCam=camera; renderer.render(scene, camera);
    };
    animate();

    const onResize = () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(animId); if (window.__vRenderer) { window.__vRenderer.setAnimationLoop(null); window.__vRenderer.clear(); } window.removeEventListener('resize', onResize);  if (mountRef.current) mountRef.current.innerHTML = ""; };
  }, [gender]);

  const onJoyStart = (e) => { e.stopPropagation(); const t = e.changedTouches[0]; joyTouchId.current = t.identifier; const r = e.currentTarget.getBoundingClientRect(); joyCenter.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const onJoyMove = (e) => { e.stopPropagation(); for (let i = 0; i < e.changedTouches.length; i++) { const t = e.changedTouches[i]; if (t.identifier === joyTouchId.current) { const dx = t.clientX - joyCenter.current.x; const dy = t.clientY - joyCenter.current.y; const dist = Math.min(Math.hypot(dx, dy), 44); const ang = Math.atan2(dy, dx); const kx = Math.cos(ang) * dist; const ky = Math.sin(ang) * dist; setJoyKnob({ x: kx, y: ky }); joyRef.current = { x: kx / 44, y: ky / 44, speed: dist / 44 }; } } };
  const onJoyEnd = (e) => { e.stopPropagation(); for (let i = 0; i < e.changedTouches.length; i++) { if (e.changedTouches[i].identifier === joyTouchId.current) { joyTouchId.current = null; setJoyKnob({ x: 0, y: 0 }); joyRef.current = { x: 0, y: 0, speed: 0 }; } } };
  const onScreenStart = (e) => { for (let i = 0; i < e.changedTouches.length; i++) { const t = e.changedTouches[i]; if (t.identifier !== joyTouchId.current && camTouchId.current === null) { camTouchId.current = t.identifier; lastCamPos.current = { x: t.clientX, y: t.clientY }; } } };
  const onScreenMove = (e) => { for (let i = 0; i < e.changedTouches.length; i++) { const t = e.changedTouches[i]; if (t.identifier === camTouchId.current) { const dx = t.clientX - lastCamPos.current.x; const dy = t.clientY - lastCamPos.current.y; lastCamPos.current = { x: t.clientX, y: t.clientY }; const factor = sensRef.current * 0.0016; camAngles.current.yaw -= dx * factor; camAngles.current.pitch = Math.max(-1.45, Math.min(1.45, camAngles.current.pitch + dy * factor)); } } };
  const onScreenEnd = (e) => { for (let i = 0; i < e.changedTouches.length; i++) { if (e.changedTouches[i].identifier === camTouchId.current) camTouchId.current = null; } };

  const toggleDoor = (e) => {
    e.stopPropagation();
    if (!nearDoor) return;
    const target = doorsRef.current.find(d => d.mesh === nearDoor.mesh);
    if (target) { target.open = !target.open; setNearDoor({ ...target }); }
  };

  useEffect(()=>{syncLuxuryVilla(window.__vScene,window.__vLoader,roomType,groundRef,playerRef);},[roomType]);
  return (
    <div onTouchStart={onScreenStart} onTouchMove={onScreenMove} onTouchEnd={onScreenEnd} style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', overflow: 'hidden', zIndex: 0, touchAction: 'none' }}>
      {nearDoor && (
        <button onTouchStart={toggleDoor} onClick={toggleDoor} style={{ position: 'fixed', top: '42%', left: '50%', transform: 'translate(-50%, -50%)', padding: '10px 22px', borderRadius: '24px', background: 'rgba(18, 22, 30, 0.7)', backdropFilter: 'blur(12px)', border: '1.5px solid rgba(255, 255, 255, 0.6)', color: '#fff', fontSize: '14px', fontWeight: 'bold', zIndex: 40 }}>
          {nearDoor.open ? '🚪 إغلاق الباب' : '🚪 فتح الباب'}
        </button>
      )}
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
      <div onTouchStart={onJoyStart} onTouchMove={onJoyMove} onTouchEnd={onJoyEnd} style={{ position: 'fixed', bottom: '24px', left: '24px', width: '115px', height: '115px', borderRadius: '50%', background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(10px)', border: '1.5px solid rgba(255,255,255,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 30, touchAction: 'none' }}>
        <span style={{ position: 'absolute', top: '8px', fontSize: '9px', color: 'rgba(255,255,255,0.85)' }}>▲</span>

        <span style={{ position: 'absolute', bottom: '8px', fontSize: '9px', color: 'rgba(255,255,255,0.85)' }}>▼</span>
        <span style={{ position: 'absolute', left: '10px', fontSize: '9px', color: 'rgba(255,255,255,0.85)' }}>◄</span>
        <span style={{ position: 'absolute', right: '10px', fontSize: '9px', color: 'rgba(255,255,255,0.85)' }}>►</span>
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(255,255,255,0.45)', border: '1.5px solid rgba(255,255,255,0.9)', transform: `translate(${joyKnob.x}px, ${joyKnob.y}px)` }} />
      </div>
    </div>
  );
}
