import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const CatIcon = ({ id, active }) => {
  const colors = {
    clothes: active ? "#e879f9" : "#c084fc",
    hair: active ? "#facc15" : "#eab308",
    face: active ? "#38bdf8" : "#7dd3fc",
    shoes: active ? "#818cf8" : "#a5b4fc",
    accessories: active ? "#f472b6" : "#f9a8d4",
  };
  const stroke = colors[id] || "#e879f9";
  const style = { filter: `drop-shadow(0 0 ${active ? "8px" : "4px"} ${stroke})` };

  if (id === "clothes")
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
      </svg>
    );
  if (id === "hair")
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M5 17v-3a7 7 0 0 1 14 0v3" />
        <path d="M4 12c0-5 3.5-8 8-8s8 3 8 8" />
        <path d="M8 9c2 1.5 6 1.5 8 0" />
      </svg>
    );
  if (id === "face")
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <circle cx="12" cy="11" r="6" />
        <path d="M6 21v-1a6 6 0 0 1 12 0v1" />
      </svg>
    );
  if (id === "shoes")
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M3 16l4-7 4 3 4-2 6 6v3H3v-3z" />
        <path d="M11 12l2 2" />
      </svg>
    );
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <circle cx="6" cy="14" r="4" />
      <circle cx="18" cy="14" r="4" />
      <path d="M10 14h4" />
      <path d="M2 14l2-5" />
      <path d="M22 14l-2-5" />
    </svg>
  );
};

export default function AvatarCustomizer({ initialGender = "male", onConfirm, onClose }) {
  const [gender, setGender] = useState(initialGender);
  const [category, setCategory] = useState("clothes");
  const [selections, setSelections] = useState({ clothes: 0, hair: 0, face: 0, shoes: 0, accessories: 0 });
  const mountRef = useRef(null);
  const modelRef = useRef(null);

  const categories = [
    { id: "clothes", label: "ملابس" },
    { id: "hair", label: "شعر" },
    { id: "face", label: "وجه" },
    { id: "shoes", label: "حذاء" },
    { id: "accessories", label: "إكسسوارات" },
  ];

  const items = {
    clothes: [
      { name: "هودي أسود ملكي", color: "#111827", accent: "#ffffff" },
      { name: "هودي أبيض ناصع", color: "#f8fafc", accent: "#7c3aed" },
      { name: "هودي أحمر وأسود", color: "#dc2626", accent: "#111827" },
      { name: "جاكيت جينز أزرق", color: "#2563eb", accent: "#93c5fd" },
      { name: "تيشيرت بنفسجي", color: "#9333ea", accent: "#f0abfc" },
    ],
    hair: [
      { name: "تسريحة كلاسيك", color: "#0f172a" },
      { name: "شعر بني فاتح", color: "#451a03" },
      { name: "تموجات عصرية", color: "#78350f" },
    ],
    face: [
      { name: "ملامح طبيعية", color: "#f1c27d" },
      { name: "بشرة دافئة", color: "#e0ac69" },
      { name: "بشرة فاتحة", color: "#ffdbac" },
    ],
    shoes: [
      { name: "حذاء رياضي أسود", color: "#1e293b" },
      { name: "حذاء أبيض ناصع", color: "#ffffff" },
      { name: "حذاء بنفسجي نيون", color: "#7e22ce" },
    ],
    accessories: [
      { name: "نظارة شمسية", color: "#09090b" },
      { name: "سماعة نيون", color: "#9333ea" },
      { name: "ساعة ذهبية VIP", color: "#eab308" },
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
    const h = el.clientHeight || 320;
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 1.15, 3.25);
    camera.lookAt(0, 0.9, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.innerHTML = "";
    el.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xf5d0fe, 0x3b0764, 1.5));
    const dir = new THREE.DirectionalLight(0xffffff, 1.4);
    dir.position.set(2, 4, 3);
    scene.add(dir);

    // Glowing Under-Character Purple Pedestal & Aura
    const underLight = new THREE.PointLight(0xd946ef, 5.5, 4.5);
    underLight.position.set(0, 0.25, 0.2);
    scene.add(underLight);

    const baseStep = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.05, 0.08, 48),
      new THREE.MeshStandardMaterial({ color: 0x1e0b36, roughness: 0.25, metalness: 0.75, emissive: 0x4c1d95, emissiveIntensity: 0.45 })
    );
    baseStep.position.y = -0.06;
    scene.add(baseStep);

    const topDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.8, 0.85, 0.06, 48),
      new THREE.MeshStandardMaterial({ color: 0x2e1065, roughness: 0.2, metalness: 0.65, emissive: 0x7e22ce, emissiveIntensity: 0.55 })
    );
    topDisc.position.y = -0.01;
    scene.add(topDisc);

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.94, 0.018, 16, 64),
      new THREE.MeshBasicMaterial({ color: 0xe879f9 })
    );
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = -0.02;
    scene.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.78, 0.022, 16, 64),
      new THREE.MeshBasicMaterial({ color: 0xf0abfc })
    );
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = 0.025;
    scene.add(innerRing);

    // Radial Floor Glow Canvas Texture
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const gctx = glowCanvas.getContext("2d");
    const grad = gctx.createRadialGradient(128, 128, 10, 128, 128, 125);
    grad.addColorStop(0, "rgba(232, 121, 249, 0.85)");
    grad.addColorStop(0.45, "rgba(168, 85, 247, 0.4)");
    grad.addColorStop(1, "rgba(88, 28, 135, 0)");
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 256, 256);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const floorGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 2.8),
      new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.y = -0.09;
    scene.add(floorGlow);

    const draco = new DRACOLoader();
    draco.setDecoderPath("/draco/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);

    const url = gender === "female" ? "/models/female_1.glb" : "/models/male_1.glb";
    loader.load(url, (gltf) => {
      const m = gltf.scene;
      const box = new THREE.Box3().setFromObject(m);
      const sz = box.getSize(new THREE.Vector3());
      const sc = 1.75 / (sz.y || 1.75);
      m.scale.setScalar(sc);
      const nb = new THREE.Box3().setFromObject(m);
      m.position.y = -nb.min.y + 0.02;
      m.position.x = -0.12;
      scene.add(m);
      modelRef.current = m;
    });

    let roty = 0;
    let dragging = false;
    let lastX = 0;
    const onDown = (e) => { dragging = true; lastX = e.touches ? e.touches[0].clientX : e.clientX; };
    const onMove = (e) => {
      if (!dragging) return;
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      roty += (cx - lastX) * 0.015;
      lastX = cx;
    };
    const onUp = () => { dragging = false; };

    el.addEventListener("touchstart", onDown);
    el.addEventListener("touchmove", onMove);
    el.addEventListener("touchend", onUp);

    let id;
    const clock = new THREE.Clock();
    const loop = () => {
      id = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();
      if (modelRef.current) {
        if (!dragging) roty += 0.004;
        modelRef.current.rotation.y = roty;
      }
      innerRing.scale.setScalar(1 + Math.sin(t * 2.6) * 0.025);
      underLight.intensity = 5.0 + Math.sin(t * 3) * 0.8;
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
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "radial-gradient(circle at 45% 32%, #311254 0%, #17072b 58%, #0b0317 100%)", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "sans-serif", direction: "rtl" }}>
      {/* Top Bar */}
      <div style={{ padding: "14px 16px 6px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10 }}>

        <button type="button" onClick={onClose} style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", fontSize: "20px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
        <span style={{ fontSize: "21px", fontWeight: "900", textShadow: "0 0 14px rgba(216,180,254,0.6)" }}>تخصيص شخصيتك</span>
        <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e879f9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </div>
      </div>

      <div style={{ display: "flex", margin: "4px auto 0", background: "rgba(38, 16, 66, 0.85)", border: "1px solid rgba(216,180,254,0.32)", borderRadius: "30px", padding: "4px", width: "220px", zIndex: 10, boxShadow: "0 6px 20px rgba(0,0,0,0.4)" }}>
        <button type="button" onClick={() => setGender("male")} style={{ flex: 1, padding: "7px", borderRadius: "26px", border: "none", fontWeight: "bold", fontSize: "13px", cursor: "pointer", background: gender === "male" ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "transparent", color: gender === "male" ? "#ffffff" : "#cbd5e1", boxShadow: gender === "male" ? "0 0 12px rgba(168,85,247,0.6)" : "none" }}>ذكر</button>
        <button type="button" onClick={() => setGender("female")} style={{ flex: 1, padding: "7px", borderRadius: "26px", border: "none", fontWeight: "bold", fontSize: "13px", cursor: "pointer", background: gender === "female" ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "transparent", color: gender === "female" ? "#ffffff" : "#cbd5e1", boxShadow: gender === "female" ? "0 0 12px rgba(168,85,247,0.6)" : "none" }}>أنثى</button>
      </div>

      <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div ref={mountRef} style={{ width: "100%", height: "100%", minHeight: "260px" }} />
        <button type="button" onClick={() => step(1)} style={{ position: "absolute", right: "84px", zIndex: 10, width: "36px", height: "36px", borderRadius: "50%", background: "rgba(45, 20, 78, 0.72)", border: "1px solid rgba(216,180,254,0.35)", color: "#e2e8f0", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
        <button type="button" onClick={() => step(-1)} style={{ position: "absolute", left: "14px", zIndex: 10, width: "36px", height: "36px", borderRadius: "50%", background: "rgba(45, 20, 78, 0.72)", border: "1px solid rgba(216,180,254,0.35)", color: "#e2e8f0", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>

        <div style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", zIndex: 12, background: "rgba(32, 13, 56, 0.82)", backdropFilter: "blur(10px)", border: "1px solid rgba(216,180,254,0.32)", borderRadius: "20px", padding: "8px 6px", display: "flex", flexDirection: "column", gap: "8px", boxShadow: "0 8px 25px rgba(0,0,0,0.5)" }}>
          {categories.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                style={{
                  width: "56px",
                  padding: "7px 2px",
                  borderRadius: "14px",
                  border: active ? "1.5px solid #e879f9" : "1px solid transparent",
                  background: active ? "rgba(147, 51, 234, 0.38)" : "transparent",
                  boxShadow: active ? "0 0 12px rgba(217,70,239,0.45)" : "none",
                  color: active ? "#ffffff" : "#cbd5e1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "3px",
                  fontSize: "10px",
                  fontWeight: active ? "bold" : "normal",
                  cursor: "pointer",
                }}
              >
                <CatIcon id={c.id} active={active} />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ background: "rgba(24, 10, 44, 0.94)", borderTop: "1px solid rgba(216,180,254,0.28)", borderRadius: "24px 24px 0 0", padding: "12px 14px 16px", zIndex: 10 }}>
        <div style={{ fontSize: "13px", fontWeight: "bold", color: "#e9d5ff", marginBottom: "8px" }}>
          اختر {categories.find((c) => c.id === category)?.label}
        </div>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "8px" }}>
          {list.map((it, i) => {
            const selected = idx === i;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setSelections({ ...selections, [category]: i })}
                style={{
                  position: "relative",
                  minWidth: "82px",
                  padding: "10px 6px",
                  borderRadius: "16px",
                  border: selected ? "2px solid #e879f9" : "1px solid rgba(216,180,254,0.25)",
                  background: selected ? "rgba(88, 28, 135, 0.65)" : "rgba(42, 18, 72, 0.75)",
                  boxShadow: selected ? "0 0 14px rgba(217,70,239,0.4)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                }}
              >
                <span style={{ width: "36px", height: "36px", borderRadius: "10px", background: it.color, border: "1px solid rgba(255,255,255,0.22)" }} />
                <span style={{ fontSize: "10px", fontWeight: "bold", color: "#f8fafc", textAlign: "center" }}>{it.name}</span>
                {selected && (
                  <span style={{ position: "absolute", top: "5px", left: "5px", width: "16px", height: "16px", borderRadius: "50%", background: "#f8fafc", color: "#6b21a8", fontSize: "10px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onConfirm({ gender, outfitColor: items.clothes[selections.clothes].color, selections })}
          style={{
            width: "100%",
            marginTop: "6px",
            padding: "13px",
            borderRadius: "28px",
            border: "1px solid rgba(232,121,249,0.5)",
            background: "linear-gradient(90deg, #9333ea, #6b21a8)",
            boxShadow: "0 4px 18px rgba(147,51,234,0.55)",
            color: "#fff",
            fontSize: "15px",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            cursor: "pointer",
          }}
        >
          <span>حفظ التعديلات</span>
          <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#fde047", color: "#422006", fontSize: "11px", fontWeight: "900", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>✓</span>
        </button>
      </div>
    </div>
  );
}
