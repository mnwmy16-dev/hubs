import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const CatIcon = ({ id, active }) => {
  const stroke = active ? "#f0abfc" : "#cbd5e1";
  const st = active ? { filter: "drop-shadow(0 0 6px #e879f9)" } : {};
  if (id === "clothes") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>;
  if (id === "hair") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><path d="M5 17v-3a7 7 0 0 1 14 0v3M4 12c0-5 3.5-8 8-8s8 3 8 8M8 9c2 1.5 6 1.5 8 0"/></svg>;
  if (id === "face") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><circle cx="12" cy="11" r="6"/><path d="M6 21v-1a6 6 0 0 1 12 0v1"/></svg>;
  if (id === "shoes") return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><path d="M3 16l4-7 4 3 4-2 6 6v3H3v-3zM11 12l2 2"/></svg>;
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={st}><circle cx="6" cy="14" r="4"/><circle cx="18" cy="14" r="4"/><path d="M10 14h4M2 14l2-5M22 14l-2-5"/></svg>;
};

export default function AvatarCustomizer({ initialGender = "male", onConfirm, onClose }) {
  const [gender, setGender] = useState(initialGender);
  const [category, setCategory] = useState("clothes");
  const [shopOpen, setShopOpen] = useState(false);
  const [coins, setCoins] = useState(() => Number(localStorage.getItem("veloura_coins") || 1500));
  const [selections, setSelections] = useState({ clothes: 0, hair: 0, face: 0, shoes: 0, accessories: 0 });
  const mountRef = useRef(null), modelRef = useRef(null), outfitMeshesRef = useRef([]);

  const categories = [
    { id: "clothes", label: "ملابس" }, { id: "hair", label: "شعر" },
    { id: "face", label: "وجه" }, { id: "shoes", label: "حذاء" }, { id: "accessories", label: "إكسسوارات" }
  ];
  const items = {
    clothes: [
      { name: "هودي أسود ملكي", color: "#14141f" },
      { name: "هودي أبيض ناصع", color: "#f8fafc" },
      { name: "هودي أحمر وأسود", color: "#991b1b" },
      { name: "جاكيت جينز", color: "#2563eb" }
    ],
    hair: [{ name: "تسريحة كلاسيك", color: "#0f172a" }, { name: "بني دافئ", color: "#451a03" }, { name: "تموجات عصرية", color: "#78350f" }, { name: "أسود لامع", color: "#18181b" }],
    face: [{ name: "ملامح طبيعية", color: "#f1c27d" }, { name: "بشرة دافئة", color: "#e0ac69" }, { name: "بشرة فاتحة", color: "#ffdbac" }, { name: "بشرة برونزية", color: "#c68642" }],
    shoes: [{ name: "حذاء أبيض", color: "#ffffff" }, { name: "حذاء أسود", color: "#1e293b" }, { name: "حذاء بنفسجي", color: "#7e22ce" }, { name: "حذاء رمادي", color: "#64748b" }],
    accessories: [{ name: "نظارة شمسية", color: "#09090b" }, { name: "سماعة نيون", color: "#9333ea" }, { name: "ساعة VIP", color: "#eab308" }, { name: "قناع ليلي", color: "#312e81" }]
  };

  const list = items[category], idx = selections[category];
  const step = (d) => setSelections({ ...selections, [category]: (idx + d + list.length) % list.length });

  useEffect(() => {
    const el = mountRef.current; if (!el) return;
    const scene = new THREE.Scene(), w = el.clientWidth || 340, h = el.clientHeight || 340;
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(0, 1.12, 3.15); camera.lookAt(0, 0.9, 0);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; el.innerHTML = ""; el.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xf3e8ff, 0x2e1065, 1.55));
    const dir = new THREE.DirectionalLight(0xffffff, 1.45); dir.position.set(2, 4, 3); scene.add(dir);
    const purpLight = new THREE.PointLight(0xc084fc, 1.3, 3.2); purpLight.position.set(0, 0.25, 0.4); scene.add(purpLight);

    // Sleek Dark Purple Pedestal with Twin Lavender Neon Rings
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.05, 0.07, 64), new THREE.MeshStandardMaterial({ color: 0x160928, roughness: 0.25, metalness: 0.8 }));
    base.position.y = -0.055; scene.add(base);
    const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.86, 0.05, 64), new THREE.MeshStandardMaterial({ color: 0x220e3b, roughness: 0.2, metalness: 0.75 }));
    topDisc.position.y = -0.01; scene.add(topDisc);

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.013, 16, 80), new THREE.MeshBasicMaterial({ color: 0xc084fc }));
    outerRing.rotation.x = Math.PI / 2; outerRing.position.y = -0.02; scene.add(outerRing);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.81, 0.015, 16, 80), new THREE.MeshBasicMaterial({ color: 0xf3e8ff }));
    innerRing.rotation.x = Math.PI / 2; innerRing.position.y = 0.018; scene.add(innerRing);

    const draco = new DRACOLoader(); draco.setDecoderPath("/draco/");
    const loader = new GLTFLoader(); loader.setDRACOLoader(draco);
    loader.load(gender === "female" ? "/models/female_1.glb" : "/models/male_1.glb", (gltf) => {
      const m = gltf.scene, box = new THREE.Box3().setFromObject(m), sz = box.getSize(new THREE.Vector3());
      m.scale.setScalar(1.75 / (sz.y || 1.75));
      const nb = new THREE.Box3().setFromObject(m); m.position.y = -nb.min.y + 0.02;

      const outfitMeshes = [];
      outfitMeshesRef.current = outfitMeshes;
      m.traverse((obj) => {
        if (obj.isBone) {
          const bn = obj.name.toLowerCase();
          if ((bn.includes("arm") || bn.includes("upperarm")) && !bn.includes("fore") && !bn.includes("hand")) {
            if (bn.includes("l_") || bn.includes("left") || bn.endsWith("_l")) obj.rotation.z = 1.25;
            if (bn.includes("r_") || bn.includes("right") || bn.endsWith("_r")) obj.rotation.z = -1.25;
          }
        }
        if (obj.isMesh && obj.material) {
          outfitMeshes.push(obj);
        }
      });
      scene.add(m); modelRef.current = m;
    });

    let roty = 0, drag = false, lx = 0;
    const down = (e) => { drag = true; lx = e.touches ? e.touches[0].clientX : e.clientX; };
    const move = (e) => { if (!drag) return; const cx = e.touches ? e.touches[0].clientX : e.clientX; roty += (cx - lx) * 0.015; lx = cx; };
    const up = () => { drag = false; };
    el.addEventListener("touchstart", down); el.addEventListener("touchmove", move); el.addEventListener("touchend", up);

    let id, clk = new THREE.Clock();
    const loop = () => {
      id = requestAnimationFrame(loop); const t = clk.getElapsedTime();
      if (modelRef.current) { if (!drag) roty += 0.004; modelRef.current.rotation.y = roty; }
      innerRing.scale.setScalar(1 + Math.sin(t * 2.5) * 0.02);
      renderer.render(scene, camera);
    };
    loop();
    return () => { cancelAnimationFrame(id); renderer.dispose(); };
  }, [gender]);

  useEffect(() => {
    const hex = items.clothes[selections.clothes].color;
    outfitMeshesRef.current.forEach((mesh) => {
      const n = (mesh.name + (mesh.material?.name || "")).toLowerCase();
      if (!n.includes("eye") && !n.includes("teeth") && !n.includes("hair") && !n.includes("head") && !n.includes("face")) {
        mesh.material.color = new THREE.Color(hex);
      }
    });
  }, [selections]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "radial-gradient(circle at 50% 24%, #361757 0%, #1b0b30 58%, #10061e 100%)", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "sans-serif", direction: "rtl" }}>
      {/* Top Header */}
      <div style={{ padding: "16px 16px 0", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10 }}>
        <button type="button" onClick={onClose} style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "20px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
        <span style={{ fontSize: "22px", fontWeight: "900", color: "#fff", textShadow: "0 0 12px rgba(216,180,254,0.55)" }}>تخصيص شخصيتك</span>
        <button type="button" onClick={() => setShopOpen(true)} style={{ padding: "8px 13px", borderRadius: "20px", background: "linear-gradient(135deg, rgba(88,28,135,0.75), rgba(45,20,78,0.9))", border: "1px solid rgba(232,121,249,0.5)", boxShadow: "0 0 14px rgba(217,70,239,0.35)", color: "#f0abfc", fontSize: "12px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f0abfc" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><span>المتجر</span></button>
      </div>

      {/* Compact Gender Pill on Left */}
      <div style={{ padding: "8px 16px 0", display: "flex", justifyContent: "flex-end", zIndex: 10 }}>
        <div style={{ display: "flex", background: "rgba(45, 20, 78, 0.72)", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "24px", padding: "3px", width: "136px" }}>
          <button type="button" onClick={() => setGender("male")} style={{ flex: 1, padding: "5px 0", borderRadius: "20px", border: gender === "male" ? "1px solid rgba(232,121,249,0.55)" : "none", fontWeight: "bold", fontSize: "12px", cursor: "pointer", background: gender === "male" ? "rgba(168,85,247,0.4)" : "transparent", color: gender === "male" ? "#f0abfc" : "#cbd5e1" }}>ذكر</button>
          <button type="button" onClick={() => setGender("female")} style={{ flex: 1, padding: "5px 0", borderRadius: "20px", border: gender === "female" ? "1px solid rgba(232,121,249,0.55)" : "none", fontWeight: "bold", fontSize: "12px", cursor: "pointer", background: gender === "female" ? "rgba(168,85,247,0.4)" : "transparent", color: gender === "female" ? "#f0abfc" : "#cbd5e1" }}>أنثى</button>
        </div>
      </div>

      <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div ref={mountRef} style={{ width: "100%", height: "100%", minHeight: "260px" }} />
        <button type="button" onClick={() => step(1)} style={{ position: "absolute", right: "18px", zIndex: 10, width: "38px", height: "38px", borderRadius: "50%", background: "rgba(53,24,88,0.75)", border: "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
        <button type="button" onClick={() => step(-1)} style={{ position: "absolute", left: "18px", zIndex: 10, width: "38px", height: "38px", borderRadius: "50%", background: "rgba(53,24,88,0.75)", border: "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
      </div>

      <div style={{ margin: "0 14px 14px", background: "linear-gradient(135deg, rgba(65,30,105,0.68), rgba(29,12,52,0.95))", border: "1px solid rgba(216,180,254,0.3)", borderRadius: "22px", padding: "12px", zIndex: 10, boxShadow: "0 10px 28px rgba(0,0,0,0.48)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "6px", background: "rgba(26, 11, 46, 0.55)", borderRadius: "14px", padding: "5px", border: "1px solid rgba(216,180,254,0.18)", marginBottom: "12px" }}>
          {categories.map((c) => {
            const active = category === c.id;
            return (
              <button key={c.id} type="button" onClick={() => setCategory(c.id)} style={{ padding: "6px 2px", borderRadius: "10px", border: active ? "1px solid rgba(232,121,249,0.55)" : "1px solid transparent", background: active ? "rgba(168,85,247,0.3)" : "transparent", color: active ? "#f0abfc" : "#cbd5e1", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "10px", fontWeight: active ? "bold" : "normal", cursor: "pointer" }}>
                <CatIcon id={c.id} active={active} />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", marginBottom: "12px" }}>
          {list.map((it, i) => {
            const sel = idx === i;
            return (
              <button key={i} type="button" onClick={() => setSelections({ ...selections, [category]: i })} style={{ position: "relative", padding: "8px 4px", borderRadius: "14px", border: sel ? "1.5px solid rgba(232,121,249,0.85)" : "1px solid rgba(216,180,254,0.24)", background: sel ? "rgba(168,85,247,0.28)" : "rgba(45, 20, 78, 0.65)", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                <span style={{ width: "44px", height: "44px", borderRadius: "10px", background: it.color, border: "1px solid rgba(255,255,255,0.22)" }} />
                <span style={{ fontSize: "10px", fontWeight: "bold", color: "#fff", textAlign: "center", lineHeight: 1.2 }}>{it.name}</span>
                {sel && <span style={{ position: "absolute", top: "5px", left: "5px", width: "16px", height: "16px", borderRadius: "50%", background: "#e879f9", color: "#1a0b2e", fontSize: "10px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>}
              </button>
            );
          })}
        </div>

        <button type="button" onClick={() => onConfirm({ gender, outfitColor: items.clothes[selections.clothes].color, selections })} style={{ width: "100%", padding: "13px", borderRadius: "16px", border: "1px solid rgba(232,121,249,0.5)", background: "linear-gradient(90deg, #9333ea, #6b21a8)", boxShadow: "0 4px 16px rgba(147,51,234,0.45)", color: "#fff", fontSize: "15px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", cursor: "pointer" }}>
          <span>حفظ التعديلات</span>
          <span>✓</span>
        </button>
      </div>
      {shopOpen && (<div style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(11, 4, 24, 0.86)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "18px", direction: "rtl" }}><div style={{ width: "100%", maxWidth: "360px", background: "linear-gradient(145deg, #2b1147, #160829)", border: "1.5px solid rgba(216,180,254,0.38)", borderRadius: "24px", padding: "18px", boxShadow: "0 16px 40px rgba(0,0,0,0.65)" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}><span style={{ fontSize: "18px", fontWeight: "900", color: "#fff" }}>متجر الأزياء VIP</span><div style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ padding: "4px 10px", borderRadius: "14px", background: "rgba(168,85,247,0.28)", border: "1px solid rgba(250,204,21,0.45)", color: "#fde047", fontSize: "12px", fontWeight: "bold" }}>{coins} عملة</span><button type="button" onClick={() => setShopOpen(false)} style={{ width: "30px", height: "30px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", cursor: "pointer" }}>✕</button></div></div><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>{[{"name":"طقم النخبة البنفسجي","price":300,"color":"#7e22ce"},{"name":"سترة الليل الملكية","price":450,"color":"#1e1b4b"},{"name":"تاج الهولوغرام","price":600,"color":"#d946ef"},{"name":"حذاء النيون المضيء","price":250,"color":"#38bdf8"}].map((p, i) => (<div key={i} style={{ background: "rgba(45, 20, 78, 0.75)", border: "1px solid rgba(216,180,254,0.25)", borderRadius: "16px", padding: "12px 10px", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}><div style={{ width: "46px", height: "46px", borderRadius: "12px", background: p.color, border: "1px solid rgba(255,255,255,0.25)" }} /><div style={{ fontSize: "12px", fontWeight: "bold", color: "#fff", textAlign: "center" }}>{p.name}</div><button type="button" onClick={() => { if (coins >= p.price) { const nc = coins - p.price; setCoins(nc); localStorage.setItem("veloura_coins", String(nc)); } }} style={{ width: "100%", padding: "7px", borderRadius: "12px", border: "1px solid rgba(232,121,249,0.5)", background: coins >= p.price ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "rgba(255,255,255,0.08)", color: "#fff", fontSize: "11px", fontWeight: "bold", cursor: "pointer" }}>{coins >= p.price ? "شراء (" + p.price + ")" : "رصيد غير كافٍ"}</button></div>))}</div></div></div>)}
    </div>
  );
}
