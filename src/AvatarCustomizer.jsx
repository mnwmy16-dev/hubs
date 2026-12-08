import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const CatIcon = ({ id, active }) => {
  const stroke = active ? "#f0abfc" : "#cbd5e1";
  const style = active ? { filter: "drop-shadow(0 0 6px #e879f9)" } : {};
  if (id === "clothes") return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>;
  if (id === "hair") return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M5 17v-3a7 7 0 0 1 14 0v3"/><path d="M4 12c0-5 3.5-8 8-8s8 3 8 8"/><path d="M8 9c2 1.5 6 1.5 8 0"/></svg>;
  if (id === "face") return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="12" cy="11" r="6"/><path d="M6 21v-1a6 6 0 0 1 12 0v1"/></svg>;
  if (id === "shoes") return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M3 16l4-7 4 3 4-2 6 6v3H3v-3z"/><path d="M11 12l2 2"/></svg>;
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="6" cy="14" r="4"/><circle cx="18" cy="14" r="4"/><path d="M10 14h4"/><path d="M2 14l2-5"/><path d="M22 14l-2-5"/></svg>;
};
export default function AvatarCustomizer({ initialGender = "male", onConfirm, onClose }) {
  const [gender, setGender] = useState(initialGender);
  const [category, setCategory] = useState("clothes");
  const [selections, setSelections] = useState({ clothes: 0, hair: 0, face: 0, shoes: 0, accessories: 0 });
  const mountRef = useRef(null);
  const modelRef = useRef(null);

  const categories = [
    { id: "clothes", label: "ملابس", icon: "👕" },
    { id: "hair", label: "شعر", icon: "💇" },
    { id: "face", label: "وجه", icon: "🧑" },
    { id: "shoes", label: "حذاء", icon: "👟" },
    { id: "accessories", label: "إكسسوارات", icon: "🕶️" },
  ];

  const items = {
    clothes: [
      { name: "هودي أسود ملكي", color: "#111827", accent: "#ffffff" },
      { name: "هودي أبيض ناصع", color: "#f8fafc", accent: "#7c3aed" },
      { name: "هودي أحمر وأسود", color: "#dc2626", accent: "#111827" },
      { name: "جاكيت جينز أزرق", color: "#2563eb", accent: "#93c5fd" },
      { name: "جاكيت شتوي أسود", color: "#090d16", accent: "#38bdf8" },
      { name: "هودي بيج رملي", color: "#d6bfa9", accent: "#78350f" },
    ],
    hair: [
      { name: "أسود كلاسيك", color: "#0f172a" },
      { name: "بني داكن", color: "#451a03" },
      { name: "أشقر عصري", color: "#d97706" },
    ],
    face: [
      { name: "بشرة طبيعية", color: "#f1c27d" },
      { name: "بشرة حنطية", color: "#e0ac69" },
      { name: "بشرة فاتحة", color: "#ffdbac" },
    ],
    shoes: [
      { name: "سنيكرز أبيض وأسود", color: "#1e293b" },
      { name: "حذاء أبيض ناصع", color: "#ffffff" },
      { name: "حذاء رياضي أحمر", color: "#ef4444" },
    ],
    accessories: [
      { name: "بدون إكسسوار", color: "#94a3b8" },
      { name: "نظارة شمسية سوداء", color: "#090d16" },
      { name: "ساعة وتاج VIP", color: "#eab308" },
    ],
  };

  const list = items[category];
  const idx = selections[category];
  const step = (d) => setSelections({ ...selections, [category]: (idx + d + list.length) % list.length });

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const scene = new THREE.Scene();
    const w = el.clientWidth || 320;
    const h = el.clientHeight || 280;
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 1.15, 3.1);
    camera.lookAt(0, 0.95, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    el.innerHTML = "";
    el.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x6d28d9, 1.6));
    const dir = new THREE.DirectionalLight(0xffffff, 1.4);
    dir.position.set(2, 4, 3);
    scene.add(dir);

    // منصة العرض الدائرية المضيئة
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.92, 0.08, 36),
      new THREE.MeshStandardMaterial({ color: 0x5b21b6, roughness: 0.25, metalness: 0.6 })
    );
    disc.position.y = -0.04;
    scene.add(disc);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.82, 0.9, 40),
      new THREE.MeshBasicMaterial({ color: 0xe9d5ff, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    scene.add(ring);

    const draco = new DRACOLoader();
    draco.setDecoderPath("./draco/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);

    const url = gender === "female" ? "./models/female_1.glb" : "./models/male_1.glb";
    loader.load(url, (gltf) => {
      const m = gltf.scene;
      const box = new THREE.Box3().setFromObject(m);
      const sz = box.getSize(new THREE.Vector3());
      const sc = 1.78 / (sz.y || 1.78);
      m.scale.setScalar(sc);
      const sb = new THREE.Box3().setFromObject(m);
      m.position.y = -sb.min.y;
      scene.add(m);
      modelRef.current = m;
    });

    let rotY = 0;
    let dragging = false;
    let lastX = 0;
    const onDown = (e) => { dragging = true; lastX = e.touches ? e.touches[0].clientX : e.clientX; };
    const onMove = (e) => {
      if (!dragging) return;
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      rotY += (cx - lastX) * 0.015;
      lastX = cx;
    };
    const onUp = () => { dragging = false; };

    el.addEventListener("touchstart", onDown);
    el.addEventListener("touchmove", onMove);
    el.addEventListener("touchend", onUp);

    let id;
    const loop = () => {
      id = requestAnimationFrame(loop);
      if (modelRef.current) {
        if (!dragging) rotY += 0.006;
        modelRef.current.rotation.y = rotY;
      }
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(id);
      renderer.dispose();
    };
  }, [gender]);

  useEffect(() => {
    if (!modelRef.current) return;
    const outfitHex = items.clothes[selections.clothes].color;
    modelRef.current.traverse((c) => {
      if (c.isMesh && c.material) {
        const n = (c.name + (c.material.name || "")).toLowerCase();
        if (n.includes("shirt") || n.includes("top") || n.includes("hoodie") || n.includes("cloth") || n.includes("body") || n.includes("jacket")) {
          c.material.color = new THREE.Color(outfitHex);
        }
      }
    });
  }, [selections]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "radial-gradient(circle at 50% 25%, #361757 0%, #1b0b30 55%, #10061e 100%)", color: "#ffffff", direction: "rtl", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Tahoma, Arial, sans-serif" }}>
      <div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={onClose} style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
        <span style={{ fontSize: "20px", fontWeight: "900", color: "#ffffff" }}>تخصيص شخصيتك</span>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e879f9" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></div>
      </div>

      <div style={{ display: "flex", margin: "0 auto", background: "rgba(42, 18, 72, 0.85)", borderRadius: "40px", padding: "4px", width: "250px" }}>
        <button onClick={() => setGender("male")} style={{ flex: 1, padding: "8px", borderRadius: "35px", border: "none", fontWeight: "bold", background: gender === "male" ? "linear-gradient(90deg, #7c3aed, #6d28d9)" : "transparent", color: gender === "male" ? "#fff" : "#1e1b4b" }}>ذكر</button>
        <button onClick={() => setGender("female")} style={{ flex: 1, padding: "8px", borderRadius: "35px", border: "none", fontWeight: "bold", background: gender === "female" ? "linear-gradient(90deg, #7c3aed, #6d28d9)" : "transparent", color: gender === "female" ? "#fff" : "#1e1b4b" }}>أنثى</button>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "8px", padding: "8px 10px 0" }}>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setCategory(c.id)} style={{ width: "62px", padding: "7px 4px", borderRadius: "16px", border: category === c.id ? "2px solid #fff" : "1px solid rgba(255,255,255,0.5)", background: category === c.id ? "linear-gradient(180deg, #8b5cf6, #6d28d9)" : "rgba(88, 28, 135, 0.65)", color: category === c.id ? "#fff" : "#1e1b4b", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", fontSize: "11px", fontWeight: "bold" }}>
            <CatIcon id={c.id} active={category === c.id} />
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <button onClick={() => step(1)} style={{ position: "absolute", right: "18px", zIndex: 10, width: "40px", height: "40px", borderRadius: "50%", border: "2px solid #fff", background: "#6d28d9", color: "#fff", fontSize: "20px", fontWeight: "bold" }}>›</button>
        <div ref={mountRef} style={{ width: "100%", height: "100%", minHeight: "220px" }} />
        <button onClick={() => step(-1)} style={{ position: "absolute", left: "18px", zIndex: 10, width: "40px", height: "40px", borderRadius: "50%", border: "2px solid #fff", background: "#6d28d9", color: "#fff", fontSize: "20px", fontWeight: "bold" }}>‹</button>
      </div>

      <div style={{ background: "rgba(26, 11, 46, 0.94)", borderRadius: "26px 26px 0 0", padding: "12px 16px 14px" }}>
        <div style={{ fontSize: "14px", fontWeight: "bold", color: "#f0abfc", marginBottom: "8px" }}>اختر {categories.find((c) => c.id === category)?.label}</div>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "10px" }}>
          {list.map((it, i) => (
            <button key={i} onClick={() => setSelections({ ...selections, [category]: i })} style={{ position: "relative", minWidth: "82px", padding: "10px 6px", borderRadius: "16px", border: idx === i ? "2px solid #e879f9" : "1px solid rgba(216,180,254,0.28)", background: idx === i ? "#f3e8ff" : "rgba(42, 18, 72, 0.85)", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "34px", height: "34px", borderRadius: "10px", background: it.color, border: "1px solid rgba(0,0,0,0.15)" }} />
              <span style={{ fontSize: "10px", fontWeight: "bold", color: "#ffffff" }}>{it.name}</span>

              {idx === i && <span style={{ position: "absolute", bottom: "4px", left: "4px", width: "16px", height: "16px", borderRadius: "50%", background: "#6d28d9", color: "#fff", fontSize: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>}
            </button>
          ))}
        </div>
        <button onClick={() => onConfirm({ gender, outfitColor: items.clothes[selections.clothes].color, selections })} style={{ width: "100%", padding: "12px", borderRadius: "30px", border: "none", background: "linear-gradient(90deg, #8b5cf6, #6d28d9)", color: "#fff", fontSize: "16px", fontWeight: "bold" }}>حفظ التعديلات ✓</button>
      </div>
    </div>
  );
}
