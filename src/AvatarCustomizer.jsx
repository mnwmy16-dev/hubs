import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const G = "#d4af37", GL = "#fde047";
const CatIcon = ({ id, active }) => {
  const c = active ? GL : "#e2e8f0", st = active ? { filter: `drop-shadow(0 0 6px ${G})` } : {};
  if (id === "clothes") return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" style={st}><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>;
  if (id === "hair") return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" style={st}><path d="M5 17v-3a7 7 0 0 1 14 0v3M4 12c0-5 3.5-8 8-8s8 3 8 8M8 9c2 1.5 6 1.5 8 0"/></svg>;
  if (id === "face") return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" style={st}><circle cx="12" cy="11" r="6"/><path d="M6 21v-1a6 6 0 0 1 12 0v1"/></svg>;
  if (id === "shoes") return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" style={st}><path d="M3 16l4-7 4 3 4-2 6 6v3H3v-3zM11 12l2 2"/></svg>;
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" style={st}><circle cx="6" cy="14" r="4"/><circle cx="18" cy="14" r="4"/><path d="M10 14h4M2 14l2-5M22 14l-2-5"/></svg>;
};

const CornerOrnament = ({ pos }) => {
  const tr = pos === "tr" ? "scale(-1,1)" : pos === "bl" ? "scale(1,-1)" : pos === "br" ? "scale(-1,-1)" : "none";
  const st = { position: "absolute", width: "36px", height: "36px", pointerEvents: "none", transform: tr,
    top: pos.startsWith("t") ? "-4px" : "auto", bottom: pos.startsWith("b") ? "-4px" : "auto",
    left: pos.endsWith("l") ? "-4px" : "auto", right: pos.endsWith("r") ? "-4px" : "auto" };
  return (
    <svg viewBox="0 0 60 60" style={st} fill="none">
      <path d="M4 54 C4 24, 14 14, 54 4 C34 16, 22 24, 18 46 C14 30, 24 18, 42 14" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round"/>
      <circle cx="16" cy="16" r="3" fill="#d4af37"/>
      <path d="M10 34 C18 32, 24 26, 26 18" stroke="#d4af37" strokeWidth="1.5"/>
    </svg>
  );
};
const PalaceBackdrop = () => (
  <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.24, pointerEvents: "none" }}>
    <defs>
      <pattern id="royalWall" width="100" height="160" patternUnits="userSpaceOnUse">
        <rect x="8" y="10" width="84" height="140" rx="8" fill="none" stroke="#d4af37" strokeWidth="1.2"/>
        <rect x="14" y="16" width="72" height="128" rx="4" fill="none" stroke="#fde047" strokeWidth="0.6" strokeDasharray="4 3"/>
        <path d="M35 65 L40 75 L50 62 L60 75 L65 65 L62 85 L38 85 Z" fill="none" stroke="#fde047" strokeWidth="1.4"/>
        <circle cx="50" cy="56" r="2.5" fill="#d4af37"/>
        <path d="M25 35 Q50 20 75 35 M25 125 Q50 140 75 125" fill="none" stroke="#d4af37" strokeWidth="1.1"/>
      </pattern>
    </defs>
    <rect width="400" height="800" fill="url(#royalWall)"/>
  </svg>
);
export default function AvatarCustomizer({ initialGender = "male", onConfirm, onClose }) {
  const [gender, setGender] = useState(initialGender);
  const [category, setCategory] = useState("clothes");
  const [selections, setSelections] = useState({ clothes: 0, hair: 0, face: 0, shoes: 0, accessories: 0 });
  const mountRef = useRef(null), modelRef = useRef(null);

  const categories = [
    { id: "clothes", label: "ملابس" }, { id: "hair", label: "شعر" },
    { id: "face", label: "وجه" }, { id: "shoes", label: "حذاء" }, { id: "accessories", label: "إكسسوارات" }
  ];
  const items = {
    clothes: [
      { name: "هودي أسود ملكي", color: "#14141f" }, { name: "هودي أبيض ناصع", color: "#f8fafc" },
      { name: "هودي أحمر ملكي", color: "#991b1b" }, { name: "جاكيت جينز", color: "#2563eb" }
    ],
    hair: [{ name: "تسريحة ملكية", color: "#0f172a" }, { name: "بني دافئ", color: "#451a03" }, { name: "تموجات فاخرة", color: "#78350f" }],
    face: [{ name: "ملامح ملكية", color: "#f1c27d" }, { name: "بشرة دافئة", color: "#e0ac69" }, { name: "بشرة فاتحة", color: "#ffdbac" }],
    shoes: [{ name: "حذاء أسود ملكي", color: "#1e293b" }, { name: "حذاء أبيض", color: "#ffffff" }, { name: "حذاء ذهبي", color: "#ca8a04" }],
    accessories: [{ name: "نظارة ملكية", color: "#09090b" }, { name: "تاج صغير", color: "#eab308" }, { name: "ساعة ذهبية", color: "#d4af37" }]
  };

  const list = items[category], idx = selections[category];
  const step = (d) => setSelections({ ...selections, [category]: (idx + d + list.length) % list.length });

  useEffect(() => {
    const el = mountRef.current; if (!el) return;
    const scene = new THREE.Scene(), w = el.clientWidth || 320, h = el.clientHeight || 320;
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 1.15, 3.25); camera.lookAt(0, 0.9, 0);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; el.innerHTML = ""; el.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xfef3c7, 0x2e1065, 1.45));
    const dir = new THREE.DirectionalLight(0xfffbeb, 1.4); dir.position.set(2, 4, 3); scene.add(dir);
    const goldLight = new THREE.PointLight(0xfbbf24, 1.6, 3.5); goldLight.position.set(0, 0.25, 0.4); scene.add(goldLight);
    const purpLight = new THREE.PointLight(0xa855f7, 1.5, 3.2); purpLight.position.set(0, 0.3, -0.3); scene.add(purpLight);

    // Royal Obsidian & Gold Filigree Pedestal
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.08, 0.08, 64), new THREE.MeshStandardMaterial({ color: 0x11071f, roughness: 0.22, metalness: 0.85 }));
    base.position.y = -0.06; scene.add(base);
    const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.83, 0.87, 0.05, 64), new THREE.MeshStandardMaterial({ color: 0x1a0a2e, roughness: 0.2, metalness: 0.8 }));
    topDisc.position.y = -0.01; scene.add(topDisc);

    const goldRing = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.015, 16, 80), new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.2 }));
    goldRing.rotation.x = Math.PI / 2; goldRing.position.y = -0.02; scene.add(goldRing);
    const purpRing = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.016, 16, 80), new THREE.MeshBasicMaterial({ color: 0xe9d5ff }));
    purpRing.rotation.x = Math.PI / 2; purpRing.position.y = 0.02; scene.add(purpRing);

    const beadGeo = new THREE.TorusGeometry(0.032, 0.008, 10, 24), beadMat = new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.9, roughness: 0.15 });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2, b = new THREE.Mesh(beadGeo, beadMat);
      b.position.set(Math.cos(a) * 0.93, -0.02, Math.sin(a) * 0.93); b.rotation.y = -a; scene.add(b);
    }

    // Golden-Violet Upward Rays
    const bc = document.createElement("canvas"); bc.width = 128; bc.height = 256;
    const bx = bc.getContext("2d"), bg = bx.createLinearGradient(0, 256, 0, 0);
    bg.addColorStop(0, "rgba(251, 191, 36, 0.32)"); bg.addColorStop(0.45, "rgba(168, 85, 247, 0.14)"); bg.addColorStop(1, "rgba(18, 5, 36, 0)");
    bx.fillStyle = bg; bx.fillRect(0, 0, 128, 256);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 0.83, 1.4, 48, 1, true), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bc), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    beam.position.y = 0.7; scene.add(beam);

    // Royal Gold & Violet Sparkles
    const pPos = new Float32Array(36 * 3);
    for (let i = 0; i < 36; i++) {
      const a = Math.random() * Math.PI * 2, r = 0.35 + Math.random() * 0.7;
      pPos[i * 3] = Math.cos(a) * r; pPos[i * 3 + 1] = 0.05 + Math.random() * 1.35; pPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const sparks = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xfde047, size: 0.026, transparent: true, opacity: 0.8 }));
    scene.add(sparks);

    const draco = new DRACOLoader(); draco.setDecoderPath("/draco/");
    const loader = new GLTFLoader(); loader.setDRACOLoader(draco);
    loader.load(gender === "female" ? "/models/female_1.glb" : "/models/male_1.glb", (gltf) => {
      const m = gltf.scene, box = new THREE.Box3().setFromObject(m), sz = box.getSize(new THREE.Vector3());
      m.scale.setScalar(1.75 / (sz.y || 1.75));
      const nb = new THREE.Box3().setFromObject(m); m.position.y = -nb.min.y + 0.02; m.position.x = -0.1;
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
      purpRing.scale.setScalar(1 + Math.sin(t * 2.5) * 0.02); sparks.rotation.y = t * 0.15;
      renderer.render(scene, camera);
    };
    loop();
    return () => { cancelAnimationFrame(id); renderer.dispose(); };
  }, [gender]);

  useEffect(() => {
    if (!modelRef.current) return;
    const hex = items.clothes[selections.clothes].color;
    modelRef.current.traverse((c) => {
      if (c.isMesh && c.material) {
        const n = (c.name + (c.material.name || "")).toLowerCase();
        if (n.includes("shirt") || n.includes("top") || n.includes("hoodie") || n.includes("cloth") || n.includes("body") || n.includes("jacket")) c.material.color = new THREE.Color(hex);
      }
    });
  }, [selections]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "radial-gradient(circle at 50% 28%, #280f45 0%, #140624 60%, #090212 100%)", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "sans-serif", direction: "rtl" }}>
      {/* Palace Subtle Gold Lines */}
      <PalaceBackdrop />

      {/* Royal Header */}
      <div style={{ padding: "14px 16px 6px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10 }}>
        <button type="button" onClick={onClose} style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(26,10,46,0.85)", border: `1.5px solid ${G}`, color: GL, fontSize: "20px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 12px rgba(212,175,55,0.3)" }}>‹</button>

        <span style={{ fontSize: "22px", fontWeight: "900", background: `linear-gradient(180deg, #fffbeb 0%, ${GL} 55%, #b45309 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", filter: "drop-shadow(0 2px 10px rgba(212,175,55,0.45))" }}>تخصيص شخصيتك</span>
        <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(26,10,46,0.85)", border: `1.5px solid ${G}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 12px rgba(212,175,55,0.3)" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GL} strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        </div>
      </div>

      <div style={{ display: "flex", margin: "4px auto 0", background: "rgba(22, 8, 38, 0.9)", border: `1.5px solid ${G}`, borderRadius: "30px", padding: "4px", width: "225px", zIndex: 10, boxShadow: "0 6px 20px rgba(0,0,0,0.55)" }}>
        <button type="button" onClick={() => setGender("male")} style={{ flex: 1, padding: "7px", borderRadius: "26px", border: gender === "male" ? `1px solid ${GL}` : "none", fontWeight: "bold", fontSize: "13px", cursor: "pointer", background: gender === "male" ? "linear-gradient(90deg, #581c87, #7e22ce)" : "transparent", color: gender === "male" ? GL : "#f8fafc" }}>ذكر</button>
        <button type="button" onClick={() => setGender("female")} style={{ flex: 1, padding: "7px", borderRadius: "26px", border: gender === "female" ? `1px solid ${GL}` : "none", fontWeight: "bold", fontSize: "13px", cursor: "pointer", background: gender === "female" ? "linear-gradient(90deg, #581c87, #7e22ce)" : "transparent", color: gender === "female" ? GL : "#f8fafc" }}>أنثى</button>
      </div>

      <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div ref={mountRef} style={{ width: "100%", height: "100%", minHeight: "250px" }} />
        <button type="button" onClick={() => step(1)} style={{ position: "absolute", right: "84px", zIndex: 10, width: "36px", height: "36px", borderRadius: "50%", background: "rgba(26,10,46,0.85)", border: `1.5px solid ${G}`, color: GL, fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
        <button type="button" onClick={() => step(-1)} style={{ position: "absolute", left: "14px", zIndex: 10, width: "36px", height: "36px", borderRadius: "50%", background: "rgba(26,10,46,0.85)", border: `1.5px solid ${G}`, color: GL, fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>

        <div style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", zIndex: 12, background: "rgba(22, 8, 38, 0.9)", border: `1.5px solid ${G}`, borderRadius: "18px", padding: "8px 6px", display: "flex", flexDirection: "column", gap: "7px", boxShadow: "0 8px 25px rgba(0,0,0,0.6), inset 0 0 14px rgba(212,175,55,0.15)" }}>
          {categories.map((c) => {
            const active = category === c.id;
            return (
              <button key={c.id} type="button" onClick={() => setCategory(c.id)} style={{ width: "56px", padding: "7px 2px", borderRadius: "12px", border: active ? `1.5px solid ${GL}` : "1px solid transparent", background: active ? "linear-gradient(180deg, rgba(126,34,206,0.55), rgba(88,28,135,0.35))" : "transparent", color: active ? GL : "#e2e8f0", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", fontSize: "10px", fontWeight: active ? "bold" : "normal", cursor: "pointer" }}>
                <CatIcon id={c.id} active={active} />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ margin: "0 12px 12px", background: "rgba(22, 8, 38, 0.94)", border: `1.5px solid ${G}`, borderRadius: "20px", padding: "12px 14px 14px", zIndex: 10, boxShadow: "0 10px 30px rgba(0,0,0,0.65), inset 0 0 18px rgba(212,175,55,0.12)" }}>
        <div style={{ fontSize: "14px", fontWeight: "bold", color: GL, marginBottom: "8px" }}>اختر {categories.find((c) => c.id === category)?.label}</div>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "8px" }}>
          {list.map((it, i) => {
            const sel = idx === i;
            return (
              <button key={i} type="button" onClick={() => setSelections({ ...selections, [category]: i })} style={{ position: "relative", minWidth: "78px", padding: "9px 5px", borderRadius: "14px", border: sel ? `2px solid ${GL}` : "1px solid rgba(212,175,55,0.38)", background: sel ? "rgba(88, 28, 135, 0.55)" : "rgba(35, 14, 58, 0.8)", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                <span style={{ width: "36px", height: "36px", borderRadius: "9px", background: it.color, border: "1px solid rgba(212,175,55,0.45)" }} />
                <span style={{ fontSize: "10px", fontWeight: "bold", color: "#fff", textAlign: "center" }}>{it.name}</span>
                {sel && <span style={{ position: "absolute", top: "4px", left: "4px", width: "16px", height: "16px", borderRadius: "50%", background: "#1e0b36", border: `1px solid ${GL}`, color: GL, fontSize: "10px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>}
              </button>
            );
          })}
        </div>

        <button type="button" onClick={() => onConfirm({ gender, outfitColor: items.clothes[selections.clothes].color, selections })} style={{ width: "100%", marginTop: "6px", padding: "12px", borderRadius: "28px", border: `1.5px solid ${GL}`, background: "linear-gradient(90deg, #581c87 0%, #7e22ce 50%, #92400e 100%)", boxShadow: "0 4px 18px rgba(212,175,55,0.35)", color: "#fff", fontSize: "15px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", cursor: "pointer" }}>
          <span>حفظ التعديلات</span>
          <span style={{ color: GL, fontSize: "15px" }}>✓</span>
        </button>
      </div>
    </div>
  );
}
