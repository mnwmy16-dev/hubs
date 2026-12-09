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
    const syncF = () => {
      try {
        const arr = JSON.parse(localStorage.getItem("veloura_followed_rooms") || "[]");
        const uniq = arr.length > 0 ? [arr[0]] : [];
        localStorage.setItem("veloura_followed_rooms", JSON.stringify(uniq));
        setFollowedRooms(uniq);
      } catch {}
    };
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
  const mergedFollowed = followedRooms.map((f) => rooms.find((rm) => rm.id === f.id) || { ...f, players: 0 });
  const displayList = (roomTab === "active" ? activeRooms : mergedFollowed).slice().sort((a, b) => {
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
        <button type="button" onClick={() => setRoomTab("following")} style={{ padding: "11px", borderRadius: "20px", border: "none", background: roomTab === "following" ? "linear-gradient(90deg,#a855f7,#c026d3)" : "transparent", color: roomTab === "following" ? "#fff" : "#c084fc", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>المتابَعة ({followedRooms.length})</button>
      </div>
      {/* Horizontal 3D Diorama Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {displayList.map((r) => { const isRoomVerified = Boolean(r.verified) || (isMeVer && String(r.ownerId) === "849201");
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
