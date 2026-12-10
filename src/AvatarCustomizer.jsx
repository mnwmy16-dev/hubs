import VipShopModal from "./VipShopModal.jsx";
import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { VRMLoaderPlugin } from "@pixiv/three-vrm";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const CatIcon = ({ id, active }) => {
  const stroke = active ? "#f0abfc" : "#cbd5e1";
  const st = active ? { filter: "drop-shadow(0 0 6px #e879f9)" } : {};
  if (id === "clothes") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>;
  if (id === "hair") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><path d="M5 17v-3a7 7 0 0 1 14 0v3M4 12c0-5 3.5-8 8-8s8 3 8 8M8 9c2 1.5 6 1.5 8 0"/></svg>;
  if (id === "face") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><circle cx="12" cy="11" r="6"/><path d="M6 21v-1a6 6 0 0 1 12 0v1"/></svg>;
  if (id === "shoes") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><path d="M3 16l4-7 4 3 4-2 6 6v3H3v-3zM11 12l2 2"/></svg>;
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><circle cx="6" cy="14" r="4"/><circle cx="18" cy="14" r="4"/><path d="M10 14h4M2 14l2-5M22 14l-2-5"/></svg>;
};

const models = {
    male: ["/models/avatar_d.vrm", "/models/AvatarSample_C.vrm"],
    female: ["/models/realistic_female.glb", "/models/Vita.vrm", "/models/Vivi.vrm", "/models/Avatar_Orion.vrm", "/models/Sendagaya_Shino.vrm", "/models/Victoria_Rubin.vrm", "/models/Sendagaya_Shibu.vrm", "/models/Sakurada_Fumiriya.vrm", "/models/Darkness_Shibu.vrm", "/models/AvatarSample_A.vrm", "/models/AvatarSample_B.vrm", "/models/nasc_vroid.vrm", "/models/HairSample_Male.vrm", "/models/HairSample_Female.vrm", "/models/fen_vroid.vrm"]
  };export default function AvatarCustomizer({ initialGender = "male", onConfirm, onClose }) {
  const [gender, setGender] = useState(initialGender);const [charIdx,setCharIdx]=useState(0);
  const [category, setCategory] = useState("clothes");
  const [shopOpen, setShopOpen] = useState(() => {
    const auto = sessionStorage.getItem("veloura_auto_open_shop");
    if (auto) { window._vShopTab = auto; sessionStorage.removeItem("veloura_auto_open_shop"); return true; }
    return false;
  });
  React.useEffect(() => {
    const onOpenShop = (e) => {
      const st = e?.detail?.shopTab || "chars";
      window._vShopTab = st;
      setShopOpen(true);
    };
    window.addEventListener("veloura_open_shop_tab", onOpenShop);
    return () => window.removeEventListener("veloura_open_shop_tab", onOpenShop);
  }, []);
  const [coins, setCoins] = useState(() => Number(localStorage.getItem("veloura_coins") || 1500));
  const [selections, setSelections] = useState({ clothes: 0, hair: 0, face: 0, shoes: 0, accessories: 0 });
  const mountRef = useRef(null), sceneRef = useRef(null), camRef = useRef(null), poolRef = { current: (window.__velouraAvatarCache = window.__velouraAvatarCache || {}) }, activeRef = useRef(null), slideDirRef = useRef(1), reqRef = useRef(0), outfitMeshesRef = useRef([]);
  const categories = [
    { id: "clothes", label: "ملابس" }, { id: "hair", label: "شعر" },
    { id: "face", label: "وجه" }, { id: "shoes", label: "حذاء" }, { id: "accessories", label: "إكسسوارات" }
  ];
  const items = {
    clothes: [{ name: "هودي أسود ملكي", color: "#1a1a1f" }, { name: "هودي أبيض ناصع", color: "#f8fafc" }, { name: "هودي أحمر وأسود", color: "#991b1b" }, { name: "جاكيت جينز", color: "#2563eb" }],
    hair: [{ name: "أسود ليلي", color: "#0f172a" }, { name: "بني كستنائي", color: "#451a03" }, { name: "أشقر بلاتيني", color: "#facc15" }, { name: "أحمر ناري", color: "#dc2626" }],
    face: [{ name: "بشرة فاتحة", color: "#ffedd5" }, { name: "بشرة حنطية", color: "#fed7aa" }, { name: "بشرة برونزية", color: "#d97706" }, { name: "بشرة سمراء", color: "#78350f" }],
    shoes: [{ name: "حذاء رياضي أبيض", color: "#ffffff" }, { name: "حذاء أسود أنيق", color: "#1e293b" }, { name: "حذاء أحمر رياضي", color: "#ef4444" }, { name: "حذاء ذهبي", color: "#eab308" }],
    accessories: [{ name: "نظارة شمسية سوداء", color: "#09090b" }, { name: "سماعة رأس نيون", color: "#a855f7" }, { name: "قناع VIP", color: "#eab308" }, { name: "بدون إكسسوار", color: "#64748b" }]
  };
  if (typeof window !== "undefined" && "caches" in window && !window.__velouraPermCached) {
  window.__velouraPermCached = true;
  caches.open("veloura-models-v1").then(cache => {
    const all = [...models.male, ...models.female];
    all.forEach((u, i) => setTimeout(() => cache.match(u).then(r => { if (!r) cache.add(u).catch(()=>{}); }), i * 250));
  });
}
  const list = items[category], sel = selections[category];
  const step = (dir) => { slideDirRef.current = dir; const l = models[gender] || []; if (l.length > 0) setCharIdx(c => (c + dir + l.length) % l.length); };

  // 1. Setup 60FPS Renderer & Scene ONCE
  useEffect(() => {
    const el = mountRef.current; if (!el) return;
    const w = el.clientWidth || 340, h = el.clientHeight || 340;
    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
    camera.position.set(0, 1.12, 3.15); camera.lookAt(0, 0.9, 0);
    camRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(w, h); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95; 
    el.innerHTML = ""; el.appendChild(renderer.domElement);

    const scene = new THREE.Scene(); sceneRef.current = scene; 
    scene.add(new THREE.HemisphereLight(0xffffff, 0x3b2654, 0.95));
    const dir = new THREE.DirectionalLight(0xffffff, 0.75); dir.position.set(1.8, 3.5, 2.8);  scene.add(dir); const rim = new THREE.DirectionalLight(0xd8b4fe, 0.55); rim.position.set(-2, 2.5, -2.5); scene.add(rim);
    const purpLight = new THREE.PointLight(0xc084fc, 1.5, 5.2); purpLight.position.set(0, 0.25, 0.4); scene.add(purpLight);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.05, 0.07, 48), new THREE.MeshStandardMaterial({ color: 0x160928, roughness: 0.25, metalness: 0.8 }));
    base.position.y = -0.055; scene.add(base);
    const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.86, 0.05, 48), new THREE.MeshStandardMaterial({ color: 0x220d3e, roughness: 0.2, metalness: 0.75 }));
    topDisc.position.y = -0.03; topDisc.receiveShadow = true; scene.add(topDisc);

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.015, 12, 64), new THREE.MeshBasicMaterial({ color: 0xc084fc }));
    outerRing.rotation.x = Math.PI / 2; outerRing.position.y = -0.02; scene.add(outerRing);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.81, 0.015, 12, 64), new THREE.MeshBasicMaterial({ color: 0xf5e8ff }));
    innerRing.rotation.x = Math.PI / 2; innerRing.position.y = -0.018; scene.add(innerRing);

    let drag = false, lx = 0;
    const down = (e) => { drag = true; lx = e.touches ? e.touches[0].clientX : e.clientX; };
    const move = (e) => { if (!drag || !activeRef.current) return; const cx = e.touches ? e.touches[0].clientX : e.clientX; activeRef.current.m.rotation.y += (cx - lx) * 0.015; lx = cx; };
    const up = () => { drag = false; };
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchmove", move, { passive: true });
    el.addEventListener("touchend", up);

    let id, clk = new THREE.Clock();
    const loop = () => {
      id = requestAnimationFrame(loop);
      const dt = Math.min(clk.getDelta(), 0.05);
      const t = clk.getElapsedTime();
      const cur = activeRef.current;
      if (cur && cur.m) {
        // Ultra-smooth 60FPS slide-in from left or right
        cur.m.position.x += (0 - cur.m.position.x) * Math.min(1, dt * 12.0);
        cur.m.rotation.z += (0 - cur.m.rotation.z) * Math.min(1, dt * 10.0);
        
        if (cur.vrm) cur.vrm.update(dt);
      }
      innerRing.scale.setScalar(1 + Math.sin(t * 2.5) * 0.02);
      renderer.render(scene, camera);
    };
    loop();

    return () => { cancelAnimationFrame(id); renderer.dispose(); };
  }, []);

  // 2. Camera position on shop toggle
  useEffect(() => {
    if (!camRef.current) return;
    camRef.current.position.set(0, shopOpen ? 0.85 : 1.12, shopOpen ? 5.45 : 3.15);
    camRef.current.lookAt(0, shopOpen ? 0.35 : 0.9, 0);
  }, [shopOpen]);

  // 3. Instant Swap + Preload next character in background (Zero stutter)
  useEffect(() => {
    const scene = sceneRef.current; if (!scene) return;
    const l = models[gender] || ["/models/male_1.glb"];
    const url = l[charIdx % l.length];
    const nextUrl = l[(charIdx + 1) % l.length];
    const prevUrl = l[(charIdx - 1 + l.length) % l.length];

    const draco = new DRACOLoader(); draco.setDecoderPath("/draco/");
    const loader = new GLTFLoader(); loader.setDRACOLoader(draco);
    loader.register((parser) => new VRMLoaderPlugin(parser));

    const myReq = ++reqRef.current; const showEntry = (entry) => { if (sceneRef.current) { sceneRef.current.children.forEach(c => { if (c.isDirectionalLight) c.intensity = entry.vrm ? 0.65 : 1.55; if (c.isHemisphereLight) c.intensity = entry.vrm ? 0.85 : 1.75; }); } if (myReq !== reqRef.current) return;
      if (activeRef.current && activeRef.current !== entry) {
        activeRef.current.m.visible = false;
      }
      entry.m.visible = true;
      entry.m.position.x = slideDirRef.current * 2.3;
      entry.m.rotation.z = -slideDirRef.current * 0.14;
      entry.m.rotation.y = entry.m.userData.isRealisticF ? (Math.PI / 2) : (entry.vrm ? Math.PI : 0);
      activeRef.current = entry;
      outfitMeshesRef.current = entry.meshes;
    };

    const loadModel = (targetUrl, isCurrent) => {
      if (poolRef.current[targetUrl]) {
        if (poolRef.current[targetUrl] !== "loading" && isCurrent) showEntry(poolRef.current[targetUrl]);
        return;
      }
      poolRef.current[targetUrl] = "loading";
      loader.load(targetUrl, (gltf) => {
        const vrm = gltf.userData?.vrm || null;
        if (vrm) {
          
          
          vrm.scene.rotation.y = Math.PI;
          gltf.scene.userData.isVrm = true; } if (targetUrl.includes("realistic_female")) { gltf.scene.userData.isVrm = true; gltf.scene.userData.isRealisticF = true;
        }
        const m = gltf.scene;
        const box = new THREE.Box3().setFromObject(m);
        const sz = box.getSize(new THREE.Vector3());
        const sc = 1.75 / (sz.y || 1.5);
        m.scale.setScalar(sc);
        m.position.y = -box.min.y * sc + 0.02;

        if (vrm?.humanoid) {
          const lArm = vrm.humanoid.getNormalizedBoneNode("leftUpperArm");
          const rArm = vrm.humanoid.getNormalizedBoneNode("rightUpperArm");
          if (lArm) lArm.rotation.z = 1.25;
          if (rArm) rArm.rotation.z = -1.25;
        }
        const meshes = [];
        m.traverse((obj) => {
          if (obj.isBone) {
            const bn = obj.name.toLowerCase();
            if ((bn.includes("arm") || bn.includes("upperarm")) && !bn.includes("fore") && !bn.includes("lower") && !bn.includes("hand")) {
              if (!targetUrl.includes("realistic_female") && (bn.includes("l_") || bn.includes("left") || bn.endsWith("_l"))) obj.rotation.z = 1.25;
              if (!targetUrl.includes("realistic_female") && (bn.includes("r_") || bn.includes("right") || bn.endsWith("_r"))) obj.rotation.z = -1.25;
            }
          }
          if (obj.isMesh && obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach(mt => {
              if (mt.map) { mt.map.anisotropy = 8; mt.map.colorSpace = THREE.SRGBColorSpace; mt.map.needsUpdate = true; }
              if (mt.emissiveMap) { mt.emissiveMap.anisotropy = 8; mt.emissiveMap.needsUpdate = true; }
              mt.needsUpdate = true;
            }); 
            if (targetUrl.includes("realistic_female")) {
              const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
              mats.forEach(mt => { if (mt.metalness !== undefined) mt.metalness = Math.min(mt.metalness, 0.1); if (mt.roughness !== undefined) mt.roughness = Math.max(mt.roughness, 0.65); mt.needsUpdate = true; });
            }
            meshes.push(obj);
          }
        });

        m.visible = false;
        scene.add(m);
        let mixer = null; if (targetUrl.includes("realistic_female") && gltf.animations?.length) { mixer = new THREE.AnimationMixer(m); const act = mixer.clipAction(gltf.animations[0]); act.play(); mixer.update(0.35); act.paused = true; } const entry = { m, vrm, meshes, mixer };
        poolRef.current[targetUrl] = entry;
        if (isCurrent && myReq === reqRef.current) showEntry(entry);
      });
    };

    loadModel(url, true);
    
    
  }, [gender, charIdx]);

  useEffect(() => {
    const hex = items.clothes[selections.clothes].color;
    outfitMeshesRef.current.forEach((m) => {
      if (m.parent?.userData?.isVrm || m.userData?.isVrm) return;
      const n = (m.name + (m.material?.name || "")).toLowerCase();
      if (!n.includes("eye") && !n.includes("tooth") && !n.includes("hair") && !n.includes("head") && !n.includes("face")) {
        m.material.color = new THREE.Color(hex);
      }
    });
  }, [selections]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "radial-gradient(circle at 50% 24%, #361757 0%, #1b0b30 58%, #10061e 100%)", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "sans-serif", direction: "rtl" }}>
      <div style={{ display: shopOpen ? "none" : "flex", padding: "16px 16px 0", justifyContent: "space-between", alignItems: "center", zIndex: 10 }}>
        <button type="button" onClick={onClose} style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "20px", cursor: "pointer", touchAction: "manipulation", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
        <span style={{ fontSize: "22px", fontWeight: "900", color: "#fff", textShadow: "0 0 12px rgba(216,180,254,0.55)" }}>تخصيص شخصيتك</span>
        <button type="button" onClick={() => setShopOpen(true)} style={{ padding: "8px 13px", borderRadius: "20px", background: "linear-gradient(135deg, rgba(88,28,135,0.75), rgba(45,20,78,0.9))", border: "1px solid rgba(232,121,249,0.5)", boxShadow: "0 0 14px rgba(217,70,239,0.35)", color: "#f0abfc", fontSize: "12px", fontWeight: "bold", cursor: "pointer", touchAction: "manipulation", display: "flex", alignItems: "center", gap: "6px" }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f0abfc" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><span>المتجر</span></button>
      </div>

      {/* Compact Gender Pill */}
      <div style={{ display: shopOpen ? "none" : "flex", padding: "8px 16px 0", justifyContent: "flex-end", zIndex: 10 }}>
        <div style={{ display: "flex", background: "rgba(45, 20, 78, 0.72)", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "24px", padding: "3px", width: "136px" }}>
          <button type="button" onClick={() => {setGender("male");setCharIdx(0)}} style={{ flex: 1, padding: "5px 0", borderRadius: "20px", border: gender === "male" ? "1px solid rgba(232,121,249,0.55)" : "none", fontWeight: "bold", fontSize: "12px", cursor: "pointer", touchAction: "manipulation", background: gender === "male" ? "rgba(168,85,247,0.4)" : "transparent", color: gender === "male" ? "#f0abfc" : "#cbd5e1" }}>ذكر</button>
          <button type="button" onClick={() => {setGender("female");setCharIdx(0)}} style={{ flex: 1, padding: "5px 0", borderRadius: "20px", border: gender === "female" ? "1px solid rgba(232,121,249,0.55)" : "none", fontWeight: "bold", fontSize: "12px", cursor: "pointer", touchAction: "manipulation", background: gender === "female" ? "rgba(168,85,247,0.4)" : "transparent", color: gender === "female" ? "#f0abfc" : "#cbd5e1" }}>أنثى</button>
        </div>
      </div>

      <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div ref={mountRef} style={{ width: "100%", height: "100%", minHeight: "260px" }} />
        <button type="button" onClick={() => step(1)} style={{ position: "absolute", right: "18px", zIndex: 60, width: "38px", height: "38px", borderRadius: "50%", background: "rgba(53,24,88,0.75)", border: "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "18px", cursor: "pointer", touchAction: "manipulation", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
        <button type="button" onClick={() => step(-1)} style={{ position: "absolute", left: "18px", zIndex: 60, width: "38px", height: "38px", borderRadius: "50%", background: "rgba(53,24,88,0.75)", border: "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "18px", cursor: "pointer", touchAction: "manipulation", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
      </div>

      <div style={{ margin: "0 14px 14px", background: "linear-gradient(135deg, rgba(65,30,105,0.68), rgba(29,12,52,0.95))", border: "1px solid rgba(216,180,254,0.3)", borderRadius: "22px", padding: "12px", zIndex: 10, boxShadow: "0 10px 28px rgba(0,0,0,0.48)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "6px", background: "rgba(26, 11, 46, 0.55)", borderRadius: "14px", padding: "5px", border: "1px solid rgba(216,180,254,0.18)", marginBottom: "12px" }}>
          {categories.map((c) => {
            const active = category === c.id;
            return (
              <button key={c.id} type="button" onClick={() => setCategory(c.id)} style={{ padding: "6px 2px", borderRadius: "10px", border: active ? "1px solid rgba(232,121,249,0.55)" : "1px solid transparent", background: active ? "rgba(168,85,247,0.3)" : "transparent", color: active ? "#f0abfc" : "#cbd5e1", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "10px", fontWeight: active ? "bold" : "normal", cursor: "pointer", touchAction: "manipulation" }}>
                <CatIcon id={c.id} active={active} />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", marginBottom: "12px" }}>
          {list.map((it, idx) => { const i = idx;
            const sel = idx === i;
            return (
              <button key={i} type="button" onClick={() => setSelections({ ...selections, [category]: i })} style={{ position: "relative", padding: "8px 4px", borderRadius: "14px", border: sel ? "1.5px solid rgba(232,121,249,0.85)" : "1px solid rgba(216,180,254,0.24)", background: sel ? "rgba(168,85,247,0.28)" : "rgba(45, 20, 78, 0.65)", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", cursor: "pointer", touchAction: "manipulation" }}>
                <span style={{ width: "44px", height: "44px", borderRadius: "10px", background: it.color, border: "1px solid rgba(255,255,255,0.22)" }} />
                <span style={{ fontSize: "10px", fontWeight: "bold", color: "#fff", textAlign: "center", lineHeight: 1.2 }}>{it.name}</span>
                {sel && <span style={{ position: "absolute", top: "5px", left: "5px", width: "16px", height: "16px", borderRadius: "50%", background: "#e879f9", color: "#1a0b2e", fontSize: "10px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>}
              </button>
            );
          })}
        </div>

        <button type="button" onClick={() => onConfirm({ gender, outfitColor: items.clothes[selections.clothes].color, selections })} style={{ width: "100%", padding: "13px", borderRadius: "16px", border: "1px solid rgba(232,121,249,0.5)", background: "linear-gradient(90deg, #9333ea, #6b21a8)", boxShadow: "0 4px 16px rgba(147,51,234,0.45)", color: "#fff", fontSize: "15px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", cursor: "pointer", touchAction: "manipulation" }}>
          <span>حفظ التعديلات</span>
          <span>✓</span>
        </button>
      </div>
      {shopOpen && <VipShopModal onClose={() => setShopOpen(false)} onApplyLook={({ color, gender: g }) => { if (g) setGender(g); if (color && outfitMeshesRef.current) { outfitMeshesRef.current.forEach((m) => { const n = (m.name + (m.material?.name || "")).toLowerCase(); if (!n.includes("eye") && !n.includes("tooth") && !n.includes("hair") && !n.includes("head") && !n.includes("face")) m.material.color.set(color); }); } }} />}
    </div>
  );
}
