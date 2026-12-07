import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";

export default function AvatarCustomizer({ initialGender = "male", onConfirm, onClose }) {
  const [gender, setGender] = useState(initialGender);
  const [maleIdx, setMaleIdx] = useState(() => Number(localStorage.getItem("veloura_male_idx") || 0));
  const [femaleIdx, setFemaleIdx] = useState(() => Number(localStorage.getItem("veloura_female_idx") || 0));
  const MALE_AVATARS = ["/avatar_c.vrm", "/avatars/AvatarSample_C.vrm", "/avatars/Sakurada_Fumiriya.vrm", "/avatars/HairSample_Male.vrm", "/avatars/Avatar_Orion.vrm", "/avatars/masc_vroid.vrm"];
  const FEMALE_AVATARS = ["/avatar_a.vrm", "/avatar_d.vrm", "/avatars/AvatarSample_A.vrm", "/avatars/AvatarSample_B.vrm", "/avatars/Darkness_Shibu.vrm", "/avatars/HairSample_Female.vrm", "/avatars/Sendagaya_Shibu.vrm", "/avatars/Sendagaya_Shino.vrm", "/avatars/Victoria_Rubin.vrm", "/avatars/Vita.vrm", "/avatars/Vivi.vrm", "/avatars/fem_vroid.vrm"];
  const stepCharacter = (d) => {
    window.__slideDir = d;
    window.__slideStart = performance.now();
    if (gender === "male") {
      const next = (maleIdx + d + MALE_AVATARS.length) % MALE_AVATARS.length;
      setMaleIdx(next); if (window.__attachNearAvatar) window.__attachNearAvatar(next);
      localStorage.setItem("veloura_male_idx", String(next));
      localStorage.setItem("veloura_male_url", MALE_AVATARS[next]);
    } else {
      const next = (femaleIdx + d + FEMALE_AVATARS.length) % FEMALE_AVATARS.length;
      setFemaleIdx(next); if (window.__attachNearAvatar) window.__attachNearAvatar(next);
      localStorage.setItem("veloura_female_idx", String(next));
      localStorage.setItem("veloura_female_url", FEMALE_AVATARS[next]);
    }
  };
  const [category, setCategory] = useState("clothes");
  const [shoulderMode, setShoulderMode] = useState("normal");
  const [poseMode, setPoseMode] = useState("stand");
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
      { name: "بدلة توكسيدو سوداء", color: "#111317", pants: "#111317", shoes: "#09090b", accent: "#ffffff", icon: "🤵" },
      { name: "بدلة عمل كحلية", color: "#1b365d", pants: "#1b365d", shoes: "#5c3a21", accent: "#d0e1f9", icon: "👔" },
      { name: "طقم بيج كلاسيكي", color: "#dccbb5", pants: "#dccbb5", shoes: "#8d6e63", accent: "#ffffff", icon: "🧥" },
      { name: "ستريت وير أخضر", color: "#163828", pants: "#1e293b", shoes: "#a3e635", accent: "#e2e8f0", icon: "🧥" },
      { name: "هودي رمادي كارجو", color: "#4b5563", pants: "#18181b", shoes: "#f8fafc", accent: "#374151", icon: "👕" },
      { name: "قميص كتان صيفي", color: "#e7dec8", pants: "#a88f71", shoes: "#ffffff", accent: "#f5f5f4", icon: "👕" }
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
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
    loader.register((parser) => new VRMLoaderPlugin(parser));

    window.__customizerVrm = null;
    window.__customArmZ = 1.18;
    const grp = {};
    const keys = gender === "male" ? MALE_AVATARS.map((_, i) => "male_" + i) : FEMALE_AVATARS.map((_, i) => "female_" + i);
    const curI = Number(localStorage.getItem(gender === "male" ? "veloura_male_idx" : "veloura_female_idx") || 0) % keys.length;
    const near = [keys[curI], keys[(curI + 1) % keys.length], keys[(curI - 1 + keys.length) % keys.length]];
    near.forEach((k) => {
      const attach = (entry) => {
        if (!entry || grp[k]) return;
        grp[k] = entry;
        entry.scene.visible = false;
        scene.add(entry.scene);
      };
      if (window.__preloadedAvatars && window.__preloadedAvatars[k]) attach(window.__preloadedAvatars[k]);
      else if (window.__loadCachedAvatar) window.__loadCachedAvatar(k).then(attach);
    });
    window.__attachNearAvatar = (idx) => {
      [idx, (idx + 1) % keys.length, (idx - 1 + keys.length) % keys.length].forEach((i) => {
        const k = keys[i];
        if (!k || grp[k]) return;
        if (window.__preloadedAvatars && window.__preloadedAvatars[k]) {
          grp[k] = window.__preloadedAvatars[k];
          grp[k].scene.visible = false;
          scene.add(grp[k].scene);
        } else if (window.__loadCachedAvatar) {
          window.__loadCachedAvatar(k).then((entry) => {
            if (!entry || grp[k]) return;
            grp[k] = entry;
            entry.scene.visible = false;
            scene.add(entry.scene);
          });
        }
      });
    };
    window.__loadedAvatarGroup = grp;

    let rotY = 0;
    let dragging = false;
    let lastX = 0, lastY = 0;
    const onDown = (e) => { dragging = true; lastX = e.touches ? e.touches[0].clientX : e.clientX;
      lastY = e.touches ? e.touches[0].clientY : e.clientY; };
    const onMove = (e) => {
      if (!dragging) return;
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      rotY += (cx - lastX) * 0.015;
      lastX = cx;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      window.__customArmZ = Math.max(-1.4, Math.min(1.35, (window.__customArmZ ?? 1.18) + (cy - lastY) * 0.01));
      lastY = cy;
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
      const grp = window.__loadedAvatarGroup || {};
      const actKey = gender === "male" ? ("male_" + (Number(localStorage.getItem("veloura_male_idx") || 0) % MALE_AVATARS.length)) : ("female_" + (Number(localStorage.getItem("veloura_female_idx") || 0) % FEMALE_AVATARS.length));
      Object.keys(grp).forEach((k) => {
        const entry = grp[k];
        if (!entry) return;
        const isAct = k === actKey;
        entry.scene.visible = isAct;
        if (isAct) {
          modelRef.current = entry.scene;
          window.__customizerVrm = entry.vrm || null;
          const elapsed = Math.min(1, (performance.now() - (window.__slideStart || 0)) / 650);
          const ease = 1 - Math.pow(1 - elapsed, 3);
          entry.scene.position.x = ((window.__slideDir || 0) * 1.6) * (1 - ease);
        }
      });
      if (window.__customizerVrm) {
        const v = window.__customizerVrm;
        const t = performance.now() * 0.002;
        const az = window.__customPoseZ ?? 1.18;
        const shScale = window.__customShoulder ?? 1.0;
        const la = v.humanoid.getNormalizedBoneNode("leftUpperArm");
        const ra = v.humanoid.getNormalizedBoneNode("rightUpperArm");
        const sp = v.humanoid.getNormalizedBoneNode("spine");
        if (la) { la.rotation.z = az + Math.sin(t) * 0.03; la.rotation.x = 0.08; }
        if (ra) { ra.rotation.z = -az - Math.sin(t) * 0.03; ra.rotation.x = 0.08; }
        if (sp) sp.rotation.x = Math.sin(t) * 0.02;
        const lSh = v.humanoid.getRawBoneNode("leftShoulder");
        const rSh = v.humanoid.getRawBoneNode("rightShoulder");
        const uCh = v.humanoid.getRawBoneNode("upperChest") || v.humanoid.getRawBoneNode("chest");
        if (lSh) lSh.scale.set(shScale, 1, 1);
        if (rSh) rSh.scale.set(shScale, 1, 1);
        if (uCh) uCh.scale.set(1 + (shScale - 1) * 0.6, 1, 1);
        v.update(0.016);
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
    if (!modelRef.current || window.__customizerVrm) return;
    const selItem = items.clothes[selections.clothes] || items.clothes[0];
    localStorage.setItem("veloura_saved_outfit", JSON.stringify(selItem));
    modelRef.current.traverse((c) => {
      if (c.isMesh && c.material) {
        const n = (c.name + " " + (c.material.name || "")).toLowerCase();
        if (n.includes("hair") || n.includes("head") || n.includes("face") || n.includes("skin") || n.includes("eye") || n.includes("glass")) return;
        const mats = Array.isArray(c.material) ? c.material : [c.material];
        mats.forEach(m => {
          m.map = null;
          if (n.includes("pant") || n.includes("jean") || n.includes("leg") || n.includes("trouser") || n.includes("short") || n.includes("bottom")) {
            m.color = new THREE.Color(selItem.pants || selItem.color);
          } else if (n.includes("shoe") || n.includes("boot") || n.includes("foot") || n.includes("sneaker")) {
            m.color = new THREE.Color(selItem.shoes || "#111111");
          } else if (n.includes("inner") || n.includes("tie") || n.includes("under")) {
            m.color = new THREE.Color(selItem.accent || "#ffffff");
          } else {
            m.color = new THREE.Color(selItem.color);
          }
          m.needsUpdate = true;
        });
      }
    });
  }, [selections]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "radial-gradient(circle at 50% 35%, #d8b4fe 0%, #a855f7 45%, #581c87 100%)", color: "#1e1b4b", direction: "rtl", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Tahoma, Arial, sans-serif" }}>
      <div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={onClose} style={{ width: "36px", height: "36px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.35)", color: "#1e1b4b", fontWeight: "bold", fontSize: "16px" }}>‹</button>
        <span style={{ fontSize: "20px", fontWeight: "900", color: "#1e1b4b" }}>تخصيص شخصيتك</span>
        <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.35)", display: "flex", alignItems: "center", justifyContent: "center" }}>⚙️</div>
      </div>

      <div style={{ display: "flex", margin: "0 auto", background: "rgba(255,255,255,0.45)", borderRadius: "40px", padding: "4px", width: "250px" }}>
        <button onClick={() => setGender("male")} style={{ flex: 1, padding: "8px", borderRadius: "35px", border: "none", fontWeight: "bold", background: gender === "male" ? "linear-gradient(90deg, #7c3aed, #6d28d9)" : "transparent", color: gender === "male" ? "#fff" : "#1e1b4b" }}>ذكر</button>
        <button onClick={() => setGender("female")} style={{ flex: 1, padding: "8px", borderRadius: "35px", border: "none", fontWeight: "bold", background: gender === "female" ? "linear-gradient(90deg, #7c3aed, #6d28d9)" : "transparent", color: gender === "female" ? "#fff" : "#1e1b4b" }}>أنثى</button>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "8px", padding: "8px 10px 0" }}>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setCategory(c.id)} style={{ width: "62px", padding: "7px 4px", borderRadius: "16px", border: category === c.id ? "2px solid #fff" : "1px solid rgba(255,255,255,0.5)", background: category === c.id ? "linear-gradient(180deg, #8b5cf6, #6d28d9)" : "rgba(255,255,255,0.75)", color: category === c.id ? "#fff" : "#1e1b4b", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", fontSize: "11px", fontWeight: "bold" }}>
            <span style={{ fontSize: "18px" }}>{c.icon}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <button onClick={() => stepCharacter(1)} style={{ position: "absolute", right: "18px", zIndex: 10, width: "40px", height: "40px", borderRadius: "50%", border: "2px solid #fff", background: "#6d28d9", color: "#fff", fontSize: "20px", fontWeight: "bold" }}>›</button>
        <div ref={mountRef} style={{ width: "100%", height: "100%", minHeight: "220px" }} />
        <button onClick={() => stepCharacter(-1)} style={{ position: "absolute", left: "18px", zIndex: 10, width: "40px", height: "40px", borderRadius: "50%", border: "2px solid #fff", background: "#6d28d9", color: "#fff", fontSize: "20px", fontWeight: "bold" }}>‹</button>
      </div>

      <div style={{ background: "rgba(255,255,255,0.92)", borderRadius: "26px 26px 0 0", padding: "12px 16px 14px" }}>
        <div style={{ fontSize: "14px", fontWeight: "bold", color: "#4c1d95", marginBottom: "8px" }}>اختر {categories.find((c) => c.id === category)?.label}</div>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "10px" }}>
          {list.map((it, i) => (
            <button key={i} onClick={() => setSelections({ ...selections, [category]: i })} style={{ position: "relative", minWidth: "82px", padding: "10px 6px", borderRadius: "16px", border: idx === i ? "2.5px solid #6d28d9" : "1px solid #ddd6fe", background: idx === i ? "#f3e8ff" : "#faf5ff", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "34px", height: "34px", borderRadius: "10px", background: it.color, border: "1px solid rgba(0,0,0,0.15)" }} />
              <span style={{ fontSize: "10px", fontWeight: "bold", color: "#1e1b4b" }}>{it.name}</span>

              {idx === i && <span style={{ position: "absolute", bottom: "4px", left: "4px", width: "16px", height: "16px", borderRadius: "50%", background: "#6d28d9", color: "#fff", fontSize: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>}
            </button>
          ))}
        </div>
        <button onClick={() => onConfirm({ gender, outfitColor: items.clothes[selections.clothes].color, selections })} style={{ width: "100%", padding: "12px", borderRadius: "30px", border: "none", background: "linear-gradient(90deg, #8b5cf6, #6d28d9)", color: "#fff", fontSize: "16px", fontWeight: "bold" }}>حفظ التعديلات ✓</button>
      </div>
    </div>
  );
}
