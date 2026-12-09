import React, { useEffect, useRef, useState } from "react";
import PlayerProfileModal from "./PlayerProfileModal";
import * as THREE from "three";

const BadgeIcon = ({ type }) => {
  if (type === "beach_house")
    return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" strokeWidth="2"><path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35z"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"/></svg>;
  if (type === "night_cafe")
    return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f0abfc" strokeWidth="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>;
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fde047" strokeWidth="2"><path d="M2 7l4.5 4.5L12 5l5.5 6.5L22 7l-2 11H4L2 7z"/><path d="M4 21h16"/></svg>;
};

function Diorama3D({ type }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const w = el.clientWidth || 165, h = el.clientHeight || 165;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
    camera.position.set(0, 2.5, 4.9); camera.lookAt(0, 0.35, 0);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; el.innerHTML = ""; el.appendChild(renderer.domElement);

    const g = new THREE.Group(); scene.add(g);
    const rockBase = new THREE.Mesh(new THREE.ConeGeometry(2.35, 1.3, 28), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 }));
    rockBase.rotation.x = Math.PI; rockBase.position.y = -0.68; g.add(rockBase);

    if (type === "beach_house") {
      scene.add(new THREE.HemisphereLight(0xbae6fd, 0x0284c7, 1.7));
      const sun = new THREE.DirectionalLight(0xfef08a, 1.8); sun.position.set(3, 5, 4); scene.add(sun);
      const sea = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.35, 0.18, 40), new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.15, metalness: 0.5 }));
      g.add(sea);
      const sand = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.85, 0.26, 32), new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.85 }));
      sand.position.set(-0.2, 0.08, -0.15); g.add(sand);
      const house = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.8, 0.95), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 }));
      house.position.set(-0.25, 0.58, -0.2); g.add(house);
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.35, 0.98), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      win.position.set(-0.25, 0.58, -0.2); g.add(win);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.42, 4), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
      roof.position.set(-0.25, 1.18, -0.2); roof.rotation.y = Math.PI / 4; g.add(roof);
      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), new THREE.MeshStandardMaterial({ color: 0x10b981 }));
      palm.scale.set(1.3, 0.45, 1.3); palm.position.set(0.95, 1.15, 0.2); g.add(palm);
    } else if (type === "night_cafe") {
      scene.add(new THREE.AmbientLight(0xc084fc, 1.2));
      const p1 = new THREE.PointLight(0xe879f9, 4.5, 8); p1.position.set(-1.5, 2, 2); scene.add(p1);
      const p2 = new THREE.PointLight(0x38bdf8, 4.0, 8); p2.position.set(1.5, 2, 1.5); scene.add(p2);
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.3, 0.2, 44), new THREE.MeshStandardMaterial({ color: 0x1e0b36, roughness: 0.2, metalness: 0.8 }));
      g.add(deck);
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.04, 12, 60), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      r1.rotation.x = Math.PI / 2; r1.position.y = 0.11; g.add(r1);
      const cafe = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.95, 32), new THREE.MeshStandardMaterial({ color: 0x3b0764, roughness: 0.25 }));
      cafe.position.y = 0.55; g.add(cafe);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.045, 12, 48), new THREE.MeshBasicMaterial({ color: 0xe879f9 }));
      r2.rotation.x = Math.PI / 2; r2.position.y = 1.02; g.add(r2);
    } else {
      scene.add(new THREE.HemisphereLight(0xfef3c7, 0x3b0764, 1.5));
      const warm = new THREE.PointLight(0xfbbf24, 5.0, 9); warm.position.set(0, 2.2, 2.2); scene.add(warm);
      const grass = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.35, 0.2, 44), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.75 }));
      g.add(grass);
      const goldRim = new THREE.Mesh(new THREE.TorusGeometry(2.43, 0.04, 12, 60), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      goldRim.rotation.x = Math.PI / 2; goldRim.position.y = 0.11; g.add(goldRim);
      const villa1 = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.85, 1.1), new THREE.MeshStandardMaterial({ color: 0x5c3317, roughness: 0.3 }));
      villa1.position.set(0, 0.52, -0.25); g.add(villa1);
      const villa2 = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.58, 0.9), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.3 }));
      villa2.position.set(-0.1, 1.22, -0.25); g.add(villa2);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.36, 1.13), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      glass.position.set(0, 0.52, -0.25); g.add(glass);
      const pool = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.68), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.55 }));
      pool.position.set(0.15, 0.12, 0.95); g.add(pool);
    }

    let id;
    const loop = () => { id = requestAnimationFrame(loop); g.rotation.y += 0.008; renderer.render(scene, camera); };
    loop();
    return () => { cancelAnimationFrame(id); renderer.dispose(); };
  }, [type]);

  return <div ref={ref} style={{ width: "160px", height: "168px", flexShrink: 0 }} />;
}

export default function RoomsScreen({ rooms = [], onJoinRoom, onOpenCreate }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [askReplace, setAskReplace] = useState(false);
  const [confirmReplace, setConfirmReplace] = useState(false);
  const renderReplaceModal = () => confirmReplace ? (
    <div onClick={() => setConfirmReplace(false)} style={{ position: "fixed", inset: 0, zIndex: 99999, background: "rgba(10,4,22,0.86)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "340px", borderRadius: "24px", padding: "22px", background: "linear-gradient(180deg, rgba(56,25,98,0.98), rgba(18,7,36,0.99))", border: "1.5px solid #e879f9", boxShadow: "0 0 28px rgba(217,70,239,0.5)", color: "#fff", textAlign: "center", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ fontSize: "17px", fontWeight: "900", color: "#f5d0fe" }}>استبدال الغرفة الحالية؟</div>
        <div style={{ fontSize: "13px", color: "#e9d5ff", lineHeight: 1.6 }}>لديك غرفة نشطة حالياً! عند الاستبدال سيتم حذف غرفتك القديمة وإنشاء الجديدة مع بقاء نفس المتابعين والمنضمين فيها.</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "6px" }}>
          <button type="button" onClick={() => setConfirmReplace(false)} style={{ padding: "11px", borderRadius: "14px", border: "1px solid rgba(216,180,254,0.35)", background: "rgba(255,255,255,0.08)", color: "#e9d5ff", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>إلغاء</button>
          <button type="button" onClick={() => { setConfirmReplace(false); if (onOpenCreate) onOpenCreate(); }} style={{ padding: "11px", borderRadius: "14px", border: "none", background: "linear-gradient(90deg, #9333ea, #c026d3)", color: "#fff", fontSize: "13px", fontWeight: "900", cursor: "pointer" }}>نعم، استبدال</button>
        </div>
      </div>
    </div>
  ) : null;
  
  const [searchId, setSearchId] = useState("");
  const [searchRes, setSearchRes] = useState(null);
  const [viewingPlayer, setViewingPlayer] = useState(null);
  const [roomTab, setRoomTab] = useState("active");
  const [followedRooms, setFollowedRooms] = useState(() => {
    try { return JSON.parse(localStorage.getItem("veloura_followed_rooms") || "[]"); } catch { return []; }
  });
  useEffect(() => {
    const syncF = () => { try { const arr = JSON.parse(localStorage.getItem("veloura_followed_rooms") || "[]"); const seen = new Set(); const uniq = arr.filter((r) => { const k = String(r.ownerId || r.id); if (seen.has(k)) return false; seen.add(k); return true; }); if (uniq.length !== arr.length) localStorage.setItem("veloura_followed_rooms", JSON.stringify(uniq)); setFollowedRooms(uniq); } catch {} };
    window.addEventListener("veloura_rooms_updated", syncF);
    return () => window.removeEventListener("veloura_rooms_updated", syncF);
  }, []);
  const runSearch = () => {
    const q = searchId.trim();
    if (!q) return;
    const myName = localStorage.getItem("veloura_name") || "Veloura";
    const ownerRoom = rooms.find((r) => String(r.ownerId || "") === q) || (q === "849201" ? rooms[0] : null);
    setSearchRes({ id: q, name: q === "849201" ? myName : "لاعب #" + q, room: ownerRoom || null });
  };
  const isMeVer = Number(localStorage.getItem("veloura_verified_until") || 0) > Date.now();
  const activeRooms = rooms.filter((rm) => (rm.players ?? 0) > 0);
  const mergedFollowed = followedRooms.map((f) => { const live = rooms.find((rm) => String(rm.id) === String(f.id)); return live ? live : { ...f, players: 0 }; });
  const uniqueFollowed = mergedFollowed.length > 0
    ? [{ ...mergedFollowed[0], players: rooms.find((rm) => String(rm.id) === String(mergedFollowed[0].id))?.players || 0 }]
    : [];
  const displayList = (roomTab === "active" ? activeRooms : uniqueFollowed).slice().sort((a, b) => {
    const aV = Boolean(a.verified) || (isMeVer && String(a.ownerId) === "849201");
    const bV = Boolean(b.verified) || (isMeVer && String(b.ownerId) === "849201");
    return (bV ? 1 : 0) - (aV ? 1 : 0);
  });
  const getStyle = (type) => {
    if (type === "beach_house") return { badge: "بيت شاطئي", border: "rgba(56, 189, 248, 0.65)", glow: "0 0 22px rgba(56, 189, 248, 0.25)", bg: "linear-gradient(135deg, rgba(14, 116, 144, 0.45), rgba(29, 12, 54, 0.92))" };
    if (type === "night_cafe") return { badge: "مقهى ليلي", border: "rgba(217, 70, 239, 0.65)", glow: "0 0 22px rgba(217, 70, 239, 0.25)", bg: "linear-gradient(135deg, rgba(88, 28, 135, 0.55), rgba(24, 10, 46, 0.94))" };
    if (type === "wedding_hall") return { badge: "صالة أعراس", border: "rgba(251, 191, 36, 0.65)", glow: "0 0 22px rgba(251, 191, 36, 0.25)", bg: "linear-gradient(135deg, rgba(161, 98, 7, 0.45), rgba(38, 14, 68, 0.92))" };
    if (type === "vip_cinema") return { badge: "سينما VIP", border: "rgba(129, 140, 248, 0.65)", glow: "0 0 22px rgba(129, 140, 248, 0.25)", bg: "linear-gradient(135deg, rgba(79, 70, 229, 0.48), rgba(24, 8, 45, 0.94))" };
    if (type === "birthday_room") return { badge: "حفلة عيد ميلاد", border: "rgba(244, 114, 182, 0.65)", glow: "0 0 22px rgba(244, 114, 182, 0.25)", bg: "linear-gradient(135deg, rgba(157, 23, 77, 0.48), rgba(52, 12, 50, 0.92))" };
    return { badge: "فيلا VIP", border: "rgba(250, 204, 21, 0.65)", glow: "0 0 22px rgba(250, 204, 21, 0.22)", bg: "linear-gradient(135deg, rgba(120, 53, 15, 0.42), rgba(29, 12, 54, 0.92))" };
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "18px 14px 95px", background: "radial-gradient(circle at 50% 14%, #361757 0%, #1b0b30 55%, #10061e 100%)", color: "#fff", fontFamily: "sans-serif", direction: "rtl" }}>
      {renderReplaceModal()}
      {askReplace && (
        <div onClick={() => setAskReplace(false)} style={{ position: "fixed", inset: 0, zIndex: 99999, background: "rgba(10,4,22,0.86)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "340px", borderRadius: "24px", padding: "22px", background: "linear-gradient(180deg, rgba(56,25,98,0.98), rgba(18,7,36,0.99))", border: "1.5px solid #e879f9", boxShadow: "0 0 28px rgba(217,70,239,0.5)", color: "#fff", textAlign: "center", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ fontSize: "17px", fontWeight: "900", color: "#f5d0fe" }}>استبدال الغرفة الحالية؟</div>
            <div style={{ fontSize: "13px", color: "#e9d5ff", lineHeight: 1.6 }}>لديك غرفة نشطة حالياً! عند الاستبدال سيتم حذف غرفتك القديمة وإنشاء الجديدة مع بقاء نفس المتابعين والمنضمين فيها.</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "6px" }}>
              <button type="button" onClick={() => setAskReplace(false)} style={{ padding: "11px", borderRadius: "14px", border: "1px solid rgba(216,180,254,0.35)", background: "rgba(255,255,255,0.08)", color: "#e9d5ff", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>إلغاء</button>
              <button type="button" onClick={() => { setAskReplace(false); if (onOpenCreate) onOpenCreate(); }} style={{ padding: "11px", borderRadius: "14px", border: "none", background: "linear-gradient(90deg, #9333ea, #c026d3)", color: "#fff", fontSize: "13px", fontWeight: "900", cursor: "pointer" }}>نعم، استبدال</button>
            </div>
          </div>
        </div>
      )}
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", padding: "0 4px" }}>
        <div>
          <div style={{ fontSize: "24px", fontWeight: "900", textShadow: "0 0 14px rgba(216,180,254,0.65)" }}>الغرف المتاحة</div>
          <div style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "2px" }}>اختر عالماً ثلاثي الأبعاد للدخول</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button type="button" onClick={() => setSearchOpen(!searchOpen)} style={{ width: "42px", height: "42px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.35)", color: "#e9d5ff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
          <button type="button" onClick={() => {
    const myId = localStorage.getItem("veloura_id") || "849201";
    const myName = localStorage.getItem("veloura_name") || "";
    const savedId = localStorage.getItem("veloura_my_room_id");
    const isMine = (r) => (savedId && String(r?.id) === String(savedId)) || String(r?.ownerId || "") === String(myId) || (myName && String(r?.ownerName || "") === String(myName));
    if (rooms.some(isMine) || followedRooms.some(isMine)) setConfirmReplace(true);
    else if (onOpenCreate) onOpenCreate();
  }} style={{ padding: "10px 16px", borderRadius: "24px", background: "linear-gradient(90deg, #a855f7, #7e22ce)", border: "1.5px solid rgba(240,171,252,0.65)", boxShadow: "0 0 18px rgba(168,85,247,0.55)", color: "#fff", fontSize: "13px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
          <span>إنشاء غرفة</span>
          <span style={{ fontSize: "17px", lineHeight: 1 }}>+</span>
        </button>
        </div>
      </div>

      {searchOpen && (
        <div onClick={() => setSearchOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 10004, background: "rgba(10, 4, 22, 0.72)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "86px 16px 16px", direction: "rtl" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "400px", padding: "14px", borderRadius: "20px", background: "rgba(32, 13, 62, 0.94)", border: "1px solid rgba(216, 180, 254, 0.45)", boxShadow: "0 16px 36px rgba(0, 0, 0, 0.55)", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", gap: "8px" }}>
              <input autoFocus value={searchId} onChange={(e) => setSearchId(e.target.value)} placeholder="اكتب رقم ID اللاعب..." style={{ flex: 1, padding: "11px 13px", borderRadius: "13px", border: "1px solid rgba(216,180,254,0.35)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "13.5px", outline: "none" }} />
              <button type="button" onClick={runSearch} style={{ padding: "0 18px", borderRadius: "13px", border: "none", background: "linear-gradient(90deg,#9333ea,#c026d3)", color: "#fff", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>بحث</button>
            </div>
            {searchRes && (
              <div style={{ padding: "10px 12px", borderRadius: "14px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(216,180,254,0.2)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div onClick={() => { setSearchOpen(false); setViewingPlayer({ id: searchRes.id, name: searchRes.name }); }} style={{ cursor: "pointer" }}><div style={{ fontSize: "13.5px", fontWeight: "bold" }}>{searchRes.name}</div><div style={{ fontSize: "11px", color: "#c084fc" }}>ID: {searchRes.id}</div></div>
                {searchRes.room && <button type="button" onClick={() => { setSearchOpen(false); onJoinRoom(searchRes.room); }} style={{ padding: "7px 14px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg,#9333ea,#c026d3)", color: "#fff", fontSize: "12px", fontWeight: "bold", cursor: "pointer" }}>دخول غرفته</button>}
              </div>
            )}
          </div>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", marginBottom: "18px", padding: "5px", borderRadius: "24px", background: "rgba(25,10,48,0.85)", border: "1px solid rgba(216,180,254,0.25)" }}>
        <button type="button" onClick={() => setRoomTab("active")} style={{ padding: "11px", borderRadius: "20px", border: "none", background: roomTab === "active" ? "linear-gradient(90deg,#a855f7,#c026d3)" : "transparent", color: roomTab === "active" ? "#fff" : "#c084fc", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>الغرف النشطة</button>
        <button type="button" onClick={() => setRoomTab("following")} style={{ padding: "11px", borderRadius: "20px", border: "none", background: roomTab === "following" ? "linear-gradient(90deg,#a855f7,#c026d3)" : "transparent", color: roomTab === "following" ? "#fff" : "#c084fc", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>المتابَعة ({uniqueFollowed.length})</button>
      </div>
      {/* Horizontal 3D Diorama Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {displayList.map((r) => { const myId = localStorage.getItem("veloura_id") || "849201"; const isMyRoom = String(r.ownerId || "") === String(myId) || String(r.ownerId || "") === "849201"; const amIVerified = Number(localStorage.getItem("veloura_verified_until") || 0) > Date.now(); const isRoomVerified = isMyRoom ? amIVerified : Boolean(r.verified);
          const st = getStyle(r.type);
          const cleanName = String(r.name || "").replace(/[\u{1F300}-\u{1FAFF}]/gu, "").trim();
          return (
            <div key={r.id} onClick={() => onJoinRoom(r)} style={{ borderRadius: "22px", background: st.bg, border: `1.5px solid ${st.border}`, boxShadow: `0 10px 26px rgba(0,0,0,0.45), ${st.glow}`, padding: "10px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", cursor: "pointer" }}>
              {/* Right Info Column */}
              <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "5px", padding: "3px 10px", borderRadius: "14px", background: "rgba(15, 23, 42, 0.65)", border: "1px solid rgba(74, 222, 128, 0.4)", fontSize: "11px", fontWeight: "bold", color: "#4ade80" }}>
                  <span>{r.players || 1}/{r.maxPlayers || 12} متصل</span>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#4ade80" }} />
                </div>

                <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 12px", borderRadius: "16px", background: "rgba(45, 20, 78, 0.78)", border: `1px solid ${st.border}`, fontSize: "12px", fontWeight: "bold", color: "#fff" }}>
                  <span>{st.badge}</span>
                  <BadgeIcon type={r.type} />
                </div>


                <div style={{ fontSize: "16px", fontWeight: "900", color: "#fff", textAlign: "right", width: "100%", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {cleanName} {isRoomVerified && (<span style={{ display: "inline-flex", alignItems: "center", gap: "4px", marginRight: "6px" }}><svg width="15" height="15" viewBox="0 0 24 24" fill="#38bdf8"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg><span style={{ fontSize: "10px", padding: "2px 7px", borderRadius: "8px", background: "rgba(56,189,248,0.22)", border: "1px solid rgba(56,189,248,0.45)", color: "#7dd3fc" }}>مثبت</span></span>)}
                </div>
                <div style={{ width: "100%", padding: "8px 0", borderRadius: "18px", background: "linear-gradient(90deg, #9333ea, #6b21a8)", border: "1px solid rgba(232,121,249,0.55)", boxShadow: "0 4px 14px rgba(147,51,234,0.45)", textAlign: "center", fontSize: "13px", fontWeight: "bold", color: "#fff" }}>
                  ‹ دخول
                </div>
              </div>
              {r.cover ? <img src={r.cover} alt={cleanName} style={{ width: "152px", height: "160px", borderRadius: "16px", objectFit: "cover", border: "1.5px solid " + st.border, flexShrink: 0 }} /> : <Diorama3D type={r.type} />}
            </div>
          );
        })}
      </div>
          {viewingPlayer && <PlayerProfileModal player={viewingPlayer} onClose={() => setViewingPlayer(null)} />}
    </div>
  );
}
