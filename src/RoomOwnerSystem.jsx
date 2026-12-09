import React, { useState, useEffect, useRef } from "react";

const NeonIcon = ({ name, color = "#e879f9", size = 18 }) => {
  const st = { filter: `drop-shadow(0 0 5px ${color})` };
  if (name === "sofa") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><path d="M2 11h20v6H2z"/><path d="M5 17v3M19 17v3"/></svg>;
  if (name === "table") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><ellipse cx="12" cy="8" rx="9" ry="3"/><path d="M12 11v9M8 20h8"/></svg>;
  if (name === "lights") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/></svg>;
  if (name === "flowers") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><circle cx="12" cy="9" r="3"/><path d="M12 12v10M8 17c2-2 6-2 8 0"/></svg>;
  if (name === "cake") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M12 7v4M12 4v1"/></svg>;
  if (name === "arch") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><path d="M5 21V11a7 7 0 0 1 14 0v10M3 21h18"/></svg>;
  if (name === "users") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
  if (name === "star") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
  if (name === "gem") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><polygon points="6 3 18 3 22 9 12 21 2 9 6 3"/></svg>;
  if (name === "logout") return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" style={st}><path d="M2 7l4.5 4.5L12 5l5.5 6.5L22 7l-2 11H4L2 7z"/></svg>;
};

const ITEMS = [
  { id: "sofa", name: "كنبة فاخرة" }, { id: "table", name: "طاولة" },
  { id: "lights", name: "إضاءة" }, { id: "flowers", name: "زهور" },
  { id: "cake", name: "كيكة" }, { id: "arch", name: "قوس زهور" },
];

export default function RoomOwnerSystem({ room, onUpdateRoomName, onFurnitureAction, onLeaveRoom }) {
  const myId = localStorage.getItem("veloura_uid") || "";
  const isOwner = Boolean(room?.isMine || (room?.ownerId && room.ownerId === myId));
  const [manage, setManage] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [visitorHub, setVisitorHub] = useState(false);
  const [hubTab, setHubTab] = useState("vip");
  
  const [editMode, setEditMode] = useState(false);
  const [welcomeMsg, setWelcomeMsg] = useState(() => { try { const wm = JSON.parse(localStorage.getItem("veloura_room_welcomes") || "{}"); return room?.welcomeMsg || wm[room?.id] || wm[room?.name] || ""; } catch { return ""; } });
  const [name, setName] = useState((room?.title || room?.name || "غرفة Veloura").replace(/[\u{1F300}-\u{1FAFF}]/gu, "").trim());
  const [joinGems, setJoinGems] = useState(Number(room?.joinGems ?? 50));
  const [followed, setFollowed] = useState(() => {
    try {
      const list = JSON.parse(localStorage.getItem("veloura_followed_rooms") || "[]");
      return list.some((r) => String(r.id) === String(room?.id));
    } catch { return false; }
  });
  const [showJoinedBadge, setShowJoinedBadge] = useState(false);
  const memberKey = String(room?.id || room?.name || "veloura_main_room");
  const [joinedMember, setJoinedMember] = useState(() => {
    try {
      const expMap = JSON.parse(localStorage.getItem("veloura_joined_rooms_exp") || "{}");
      return Number(expMap[memberKey] || 0) > Date.now();
    } catch { return false; }
  });
  useEffect(() => {
    try {
      const expMap = JSON.parse(localStorage.getItem("veloura_joined_rooms_exp") || "{}");
      if (Number(expMap[memberKey] || 0) > Date.now()) setJoinedMember(true);
    } catch {}
  }, [memberKey]);
  const [hideJoinBtn, setHideJoinBtn] = useState(false);
  const [followers, setFollowers] = useState(() => {
    try {
      const stats = JSON.parse(localStorage.getItem("veloura_room_stats") || "{}");
      return Number(stats[String(room?.id || room?.name)]?.followers || 0);
    } catch { return 0; }
  });
  const [gemsBalance, setGemsBalance] = useState(() => Number(localStorage.getItem("veloura_gems") || 450));
  const roomKey = "veloura_time_" + (room?.id || "default");
  const [staySeconds, setStaySeconds] = useState(() => Number(localStorage.getItem(roomKey) || 0));
  React.useEffect(() => {
    const iv = setInterval(() => {
      setStaySeconds((prev) => {
        const next = prev + 1;
        try { localStorage.setItem(roomKey, String(next)); } catch {}
        return next;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [roomKey]);
  const stayHours = Math.floor(staySeconds / 3600);
  const isActiveVIP = stayHours >= 3;
  const myName = localStorage.getItem("veloura_name") || "أنت";
  const myPic = localStorage.getItem("veloura_pic") || "data:image/svg+xml;utf8,<svg xmlns=%22http://w3.org viewBox=%220 0 80 80%22><rect width=%2280%22 height=%2280%22 rx=%200%22 fill=%22%233b0764%22/><circle cx=%200%22 cy=%2230%22 r=%2214%22 fill=%22%23f0abfc%22/><path d=%22M16 70c4-15 44-15 48 0%22 fill=%22%23c084fc%22/></svg>";
  const realJoined = joinedMember ? [{ name: myName, role: "نشط الآن في الغرفة", lvl: "VIP", color: "#4ade80", img: myPic }] : [];
  const realVIPs = isActiveVIP ? [{ name: myName, role: "نشط لأكثر من " + stayHours + " ساعات", lvl: stayHours + " س", color: "#facc15", img: myPic }] : [];
  const realFollowers = followed ? [{ name: myName, img: myPic }] : [];

  const handleFollow = (e) => {
    e.stopPropagation();
    if (followed) return;
    setFollowed(true);
    setFollowers((f) => {
    const next = f + 1;
    try {
      const stats = JSON.parse(localStorage.getItem("veloura_room_stats") || "{}");
      const k = memberKey;
      stats[k] = { ...(stats[k] || {}), followers: next };
      localStorage.setItem("veloura_room_stats", JSON.stringify(stats));
    } catch {}
    return next;
  });
    try {
      const list = JSON.parse(localStorage.getItem("veloura_followed_rooms") || "[]");
      if (!list.some((r) => String(r.id) === String(room?.id))) {
        list.unshift({ ...room, followers: followers + 1 });
        localStorage.setItem("veloura_followed_rooms", JSON.stringify(list));
        window.dispatchEvent(new Event("veloura_rooms_updated"));
      }
    } catch {}
  };
  const handleJoinWithGems = (e) => {
    e.stopPropagation();
    if (joinedMember) return;
    if (gemsBalance >= joinGems) {
      const next = gemsBalance - joinGems;
      setGemsBalance(next);
      try { localStorage.setItem("veloura_gems", String(next)); } catch {}
      setJoinedMember(true);
  try {
    const k = roomKey;
    const expMap = JSON.parse(localStorage.getItem("veloura_joined_rooms_exp") || "{}");
    expMap[k] = Date.now() + 7 * 24 * 60 * 60 * 1000;
    localStorage.setItem("veloura_joined_rooms_exp", JSON.stringify(expMap));
    const stats = JSON.parse(localStorage.getItem("veloura_room_stats") || "{}");
    const nextM = Number(stats[k]?.members || 0) + 1;
    stats[k] = { ...(stats[k] || {}), members: nextM };
    localStorage.setItem("veloura_room_stats", JSON.stringify(stats));
    if (typeof setMembers === "function") setMembers(nextM);
    if (typeof setMembersCount === "function") setMembersCount(nextM);
  } catch {}
  setMembersCount((m) => m + 1);
  try {
    const fl = JSON.parse(localStorage.getItem("veloura_followed_rooms") || "[]");
    const nextFl = fl.map((r) => String(r.id) === String(room?.id) ? { ...r, membersCount: (r.membersCount || 0) + 1 } : r);
    localStorage.setItem("veloura_followed_rooms", JSON.stringify(nextFl));
  } catch {}
  setShowJoinedBadge(true);
  setTimeout(() => setShowJoinedBadge(false), 1000);
      setTimeout(() => setHideJoinBtn(true), 5000);
    }
  };

  return (
    <>
      <div style={{ position: "fixed", top: "12px", left: "12px", zIndex: 6000, display: "flex", alignItems: "center", gap: "8px" }}><div onClick={() => { if (isOwner) { try { const wm = JSON.parse(localStorage.getItem("veloura_room_welcomes") || "{}"); if (room?.id) wm[room.id] = welcomeMsg.trim(); if (name.trim()) wm[name.trim()] = welcomeMsg.trim(); localStorage.setItem("veloura_room_welcomes", JSON.stringify(wm)); } catch {}
                  setEditMode(false); setManage(true); } else { setVisitorHub(true); } }} style={{ display: "flex", alignItems: "center", gap: "5px", background: "linear-gradient(135deg, rgba(45,20,78,0.9), rgba(20,9,38,0.95))", backdropFilter: "blur(10px)", border: "1.5px solid rgba(216,180,254,0.45)", borderRadius: "12px", padding: "4px 6px", cursor: isOwner ? "pointer" : "default", boxShadow: "0 6px 20px rgba(0,0,0,0.5)", direction: "ltr", fontFamily: "sans-serif" }}>
        <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: "rgba(168,85,07,0.28)", border: "1px solid rgba(232,121,09,0.55)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          {room?.cover ? <img src={room.cover} alt="room" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <NeonIcon name="crown" color="#fde047" size={16} />}
        </div>
        {!followed ? (
          <button type="button" onClick={handleFollow} style={{ padding: "4px 7px", borderRadius: "9px", background: "linear-gradient(90deg, #a855f7, #7e22ce)", border: "1px solid rgba(00,171,252,0.65)", color: "#fff", fontSize: "10px", fontWeight: "bold", cursor: "pointer", whiteSpace: "nowrap" }}>+ متابعة</button>
        ) : !hideJoinBtn ? (
          (!joinedMember || showJoinedBadge) ? (<button type="button" onClick={(e) => {
  e.stopPropagation();
  if (joinedMember) return;
  const cost = Number(joinGems ?? 0);
  const curGems = Number(localStorage.getItem("veloura_gems") ?? 6759);
  if (curGems < cost) {
    alert("رصيد الماس غير كافٍ للانضمام!");
    return;
  }
  const nextGems = curGems - cost;
  localStorage.setItem("veloura_gems", String(nextGems));
  window.dispatchEvent(new Event("veloura_gems_updated"));
  setJoinedMember(true);
}} style={{ padding: "4px 8px", borderRadius: "9px", background: joinedMember ? "rgba(34, 197, 94, 0.25)" : "linear-gradient(90deg, #d946ef, #9333ea)", border: joinedMember ? "1px solid rgba(74, 222, 128, 0.6)" : "1px solid rgba(250, 204, 21, 0.65)", color: joinedMember ? "#4ade80" : "#fde047", fontSize: "10px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", whiteSpace: "nowrap" }}>
            {joinedMember ? <span>منضم ✓</span> : <><span>انضمام ({joinGems})</span><NeonIcon name="gem" color="#f0abfc" size={13} /></>}
          </button>) : null
        ) : null}
        <div style={{ maxWidth: "92px", overflow: "hidden", textAlign: "right", direction: "rtl" }}>
          <div style={{ fontSize: "11px", fontWeight: "bold", color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
    <span>{name}</span>
    {(Boolean(room?.verified) || Number(localStorage.getItem("veloura_verified_until") || 0) > Date.now()) && (
      <span style={{ direction: "ltr", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "15px", height: "15px", borderRadius: "50%", background: "#38bdf8", flexShrink: 0 }}><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg></span>
    )}
  </span></div>
          <div style={{ fontSize: "9px", color: "#4ade80", fontWeight: "bold", marginTop: "2px" }}>{room?.online || room?.players || 0} • {followers}</div>
        </div>
      </div><button type="button" onClick={() => setConfirmExit(true)} title="خروج" style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255, 255, 255, 0.14)", backdropFilter: "blur(8px)", border: "1.5px solid rgba(255, 255, 255, 0.45)", boxShadow: "0 4px 14px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg></button></div>

      {confirmExit && (
        <div style={{ position: "fixed", inset: 0, zIndex: 99999, background: "rgba(10, 4, 22, 0.82)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl", fontFamily: "sans-serif" }}>
          <div style={{ width: "88%", maxWidth: "310px", background: "radial-gradient(circle at 50% 10%, #341654 0%, #1a0b2e 65%, #110620 100%)", border: "1.5px solid rgba(216,180,254,0.45)", borderRadius: "22px", padding: "18px 16px", color: "#fff", textAlign: "center", boxShadow: "0 0 35px rgba(168,85,07,0.4)" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(239,68,68,0.18)", border: "1px solid rgba(08,113,113,0.5)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
              <NeonIcon name="logout" color="#fca5a5" size={20} />
            </div>
            <div style={{ fontSize: "16px", fontWeight: "900", marginBottom: "6px" }}>تأكيد الخروج</div>
            <div style={{ fontSize: "12px", color: "#cbd5e1", marginBottom: "16px" }}>هل أنت متأكد أنك تريد الخروج من الغرفة؟</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button type="button" onClick={() => { setConfirmExit(false); if (typeof onLeaveRoom === "function") { onLeaveRoom(); } else { window.dispatchEvent(new Event("veloura_leave_room")); window.history.back(); } }} style={{ padding: "10px", borderRadius: "14px", border: "1px solid rgba(08,113,113,0.6)", background: "linear-gradient(90deg, #dc2626, #991b1b)", color: "#fff", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>نعم، خروج</button>
              <button type="button" onClick={() => setConfirmExit(false)} style={{ padding: "10px", borderRadius: "14px", border: "1px solid rgba(216,180,254,0.35)", background: "rgba(45, 20, 78, 0.85)", color: "#e9d5ff", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>إلغاء</button>
            </div>
          </div>
        </div>
      )}

      {!isOwner && visitorHub && (
        <div style={{ position: "fixed", inset: 0, zIndex: 2000, background: "rgba(10, 4, 22, 0.8)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "14px", direction: "rtl", fontFamily: "sans-serif" }}>
          <div style={{ width: "92%", maxWidth: "350px", maxHeight: "86vh", overflowY: "auto", background: "radial-gradient(circle at 50% 10%, #341654 0%, #1a0b2e 65%, #110620 100%)", border: "1.5px solid rgba(216,180,254,0.45)", borderRadius: "22px", padding: "14px", color: "#fff", boxShadow: "0 0 35px rgba(168,85,07,0.35)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <span style={{ fontSize: "15px", fontWeight: "900" }}>مجتمع الغرفة والنشطون</span>
              <button type="button" onClick={() => setVisitorHub(false)} style={{ width: "30px", height: "30px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.35)", color: "#fff", cursor: "pointer" }}>✕</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px", marginBottom: "12px" }}>
              {[
                { id: "vip", label: "المميزون" },
                { id: "joined", label: "المنضمون (" + (room?.online || room?.players || 0) + ")" },
                { id: "followers", label: "المتابعون (" + followers + ")" }
              ].map((t) => (
                <button key={t.id} type="button" onClick={() => setHubTab(t.id)} style={{ padding: "7px 4px", borderRadius: "12px", background: hubTab === t.id ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "rgba(42, 18, 72, 0.78)", border: hubTab === t.id ? "1px solid #f0abfc" : "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "11px", fontWeight: "bold", cursor: "pointer" }}>{t.label}</button>
              ))}
            </div>
            {hubTab === "vip" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ fontSize: "11px", color: "#fde047", fontWeight: "bold" }}>المميزون النشطون دائماً في الغرفة</div>
                {realVIPs.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "20px 10px", color: "#cbd5e1", fontSize: "12px", background: "rgba(45, 20, 78, 0.5)", borderRadius: "14px", border: "1px dashed rgba(216,180,254,0.3)" }}>تظهر صور المميزين هنا بعد البقاء 3 ساعات نشطاً في الغرفة (وقتك الحالي: {Math.floor(staySeconds / 60)} دقيقة)</div>
                ) : realVIPs.map((u, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(65,30,105,0.72)", border: "1px solid rgba(250,204,21,0.45)", borderRadius: "14px", padding: "8px 10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <img src={u.img} alt={u.name} style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", border: "2px solid #facc15" }} />
                      <div><div style={{ fontSize: "13px", fontWeight: "bold" }}>{u.name}</div><div style={{ fontSize: "10px", color: "#cbd5e1" }}>{u.role}</div></div>
                    </div>
                    <span style={{ padding: "3px 8px", borderRadius: "10px", background: "rgba(250,204,21,0.2)", color: "#fde047", fontSize: "10px", fontWeight: "bold" }}>{u.lvl}</span>
                  </div>
                ))}
              </div>
            )}
            {hubTab === "joined" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                {realJoined.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "22px 10px", color: "#cbd5e1", fontSize: "12px", background: "rgba(45, 20, 78, 0.5)", borderRadius: "14px", border: "1px dashed rgba(216,180,254,0.3)" }}>لا يوجد منضمون حالياً</div>
                ) : realJoined.map((u, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(45, 20, 78, 0.72)", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "13px", padding: "7px 10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                      <img src={u.img} alt={u.name} style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover", border: "1.5px solid #4ade80" }} />
                      <span style={{ fontSize: "12px", fontWeight: "bold" }}>{u.name}</span>
                    </div>
                    <span style={{ fontSize: "10px", color: "#4ade80", fontWeight: "bold" }}>منضم</span>
                  </div>
                ))}
              </div>
            )}
            {hubTab === "followers" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                {realFollowers.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "22px 10px", color: "#cbd5e1", fontSize: "12px", background: "rgba(45, 20, 78, 0.5)", borderRadius: "14px", border: "1px dashed rgba(216,180,254,0.3)" }}>لا يوجد متابعون حالياً</div>
                ) : realFollowers.map((u, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(45, 20, 78, 0.72)", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "13px", padding: "7px 10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                      <img src={u.img} alt={u.name} style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover", border: "1.5px solid #e879f9" }} />
                      <span style={{ fontSize: "12px", fontWeight: "bold" }}>{u.name}</span>
                    </div>
                    <span style={{ fontSize: "10px", color: "#f0abfc", fontWeight: "bold" }}>متابع</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {isOwner && manage && (
        <div style={{ position: "fixed", inset: 0, zIndex: 950, background: "rgba(10, 4, 22, 0.78)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl", fontFamily: "sans-serif" }}>
          <div style={{ width: "92%", maxWidth: "340px", maxHeight: "86vh", overflowY: "auto", background: "radial-gradient(circle at 50% 10%, #341654 0%, #1a0b2e 65%, #110620 100%)", border: "1.5px solid rgba(216,180,254,0.45)", borderRadius: "22px", padding: "14px", color: "#fff", boxShadow: "0 0 35px rgba(168,85,07,0.35)", boxSizing: "border-box" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <span style={{ fontSize: "18px", fontWeight: "900", textShadow: "0 0 10px rgba(216,180,254,0.55)" }}>إدارة الغرفة والإحصائيات</span>
              <button type="button" onClick={() => setManage(false)} style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.35)", color: "#fff", cursor: "pointer" }}>✕</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "10px", textAlign: "center" }}>
              <div style={{ background: "rgba(45, 20, 78, 0.75)", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "16px", padding: "8px 6px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "18px", fontWeight: "900", color: "#4ade80" }}>
                  <span>{room?.online || room?.players || 0}</span>
                  <NeonIcon name="users" color="#4ade80" size={18} />
                </div>
                <div style={{ fontSize: "11px", color: "#cbd5e1", marginTop: "4px" }}>المنضمون</div>
              </div>

              <div style={{ background: "rgba(45, 20, 78, 0.75)", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "16px", padding: "8px 6px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "18px", fontWeight: "900", color: "#fde047" }}>
                  <span>{followers}</span>
                  <NeonIcon name="star" color="#fde047" size={18} />
                </div>
                <div style={{ fontSize: "11px", color: "#cbd5e1", marginTop: "4px" }}>المتابعون</div>
              </div>
            </div>

            <div style={{ marginBottom: "10px" }}>
              <div style={{ fontSize: "11px", color: "#e9d5ff", marginBottom: "4px" }}>اسم الغرفة</div>
              <div style={{ display: "flex", gap: "8px" }}>
                <input value={name} onChange={(e) => setName(e.target.value)} style={{ flex: 1, padding: "10px 12px", borderRadius: "14px", border: "1px solid rgba(216,180,254,0.32)", background: "rgba(38, 16, 66, 0.78)", color: "#fff", fontSize: "13px", outline: "none" }} />
                </div>
                <div style={{ marginTop: "10px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: "#e9d5ff", marginBottom: "6px" }}>رسالة الترحيب بالزوار</div>
                  <input value={welcomeMsg} onChange={(e) => setWelcomeMsg(e.target.value)} placeholder="اكتب رسالة الترحيب عند دخول الزوار..." style={{ width: "100%", padding: "10px 12px", borderRadius: "12px", border: "1px solid rgba(216,180,254,0.32)", background: "rgba(38, 16, 66, 0.78)", color: "#fff", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
                <button type="button" onClick={() => { if (isOwner) { setEditMode(false); setManage(true); } else { setVisitorHub(true); } }} style={{ padding: "0 16px", borderRadius: "14px", border: "1px solid rgba(232,121,09,0.5)", background: "linear-gradient(90deg, #9333ea, #6b21a8)", color: "#fff", fontWeight: "bold", fontSize: "13px", cursor: "pointer" }}>حفظ</button>
              </div>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <div style={{ fontSize: "11px", color: "#e9d5ff", marginBottom: "5px" }}>قيمة الانضمام بالجواهر (رصيدك: {Number(localStorage.getItem("veloura_gems") ?? 6759)})</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "6px" }}>
                {[0, 25, 50, 100].map((g) => (
                  <button key={g} type="button" onClick={() => setJoinGems(g)} style={{ padding: "7px 0", borderRadius: "12px", background: joinGems === g ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "rgba(42, 18, 72, 0.78)", border: joinGems === g ? "1px solid #f0abfc" : "1px solid rgba(216,180,254,0.28)", color: "#fde047", fontSize: "10px", fontWeight: "bold", cursor: "pointer" }}>{g === 0 ? "مجاني" : g}</button>
                ))}
              </div>
            </div>

            <button type="button" onClick={() => { setManage(false); setEditMode(true); }} style={{ width: "100%", padding: "11px", borderRadius: "14px", border: "1px solid rgba(232,121,09,0.55)", background: "linear-gradient(90deg, #a855f7, #7e22ce)", boxShadow: "0 4px 16px rgba(168,85,07,0.45)", color: "#fff", fontWeight: "bold", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}><NeonIcon name="sofa" color="#fff" size={16} /><span>تعديل الأثاث والديكور</span></button>

            
          </div>
        </div>
      )}

      {isOwner && editMode && (
        <div style={{ position: "fixed", bottom: "74px", left: "50%", transform: "translateX(-50%)", zIndex: 1200, width: "64%", maxWidth: "330px", background: "rgba(22, 9, 43, 0.92)", backdropFilter: "blur(10px)", border: "1px solid rgba(216,180,254,0.45)", borderRadius: "16px", padding: "8px 10px", color: "#fff", direction: "rtl", fontFamily: "sans-serif", boxShadow: "0 8px 0px rgba(0,0,0,0.6)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
            <span style={{ fontSize: "11px", fontWeight: "bold", color: "#f0abfc" }}>الأثاث والديكور</span>
            <button type="button" onClick={() => setEditMode(false)} style={{ background: "linear-gradient(90deg, #9333ea, #6b21a8)", border: "1px solid #f0abfc", color: "#fff", padding: "2px 10px", borderRadius: "10px", fontSize: "10px", fontWeight: "bold", cursor: "pointer" }}>إنهاء</button>
          </div>
          <div style={{ display: "flex", gap: "5px", overflowX: "auto", marginBottom: "6px", paddingBottom: "2px" }}>
            {ITEMS.map((it) => (
              <button key={it.id} type="button" onClick={() => onFurnitureAction({ type: "add", item: it.id, name: it.name, id: Date.now() })} style={{ minWidth: "54px", background: "rgba(45, 20, 78, 0.85)", border: "1px solid rgba(216,180,254,0.3)", borderRadius: "10px", padding: "5px 3px", color: "#fff", fontSize: "9px", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", cursor: "pointer", flexShrink: 0 }}>
                <NeonIcon name={it.id} color="#e879f9" size={14} />
                <span>{it.name}</span>
              </button>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "4px", flexWrap: "wrap" }}>
            <button type="button" onClick={() => onFurnitureAction({ type: "move", dx: 0.6, dz: 0, id: Date.now() })} style={{ padding: "3px 7px", borderRadius: "8px", border: "1px solid rgba(216,180,254,0.3)", background: "rgba(53,0,88,0.85)", color: "#fff", fontSize: "10px", cursor: "pointer" }}>يمين</button>
            <button type="button" onClick={() => onFurnitureAction({ type: "move", dx: 0, dz: 0.6, id: Date.now() })} style={{ padding: "3px 7px", borderRadius: "8px", border: "1px solid rgba(216,180,254,0.3)", background: "rgba(53,0,88,0.85)", color: "#fff", fontSize: "10px", cursor: "pointer" }}>أمام</button>
            <button type="button" onClick={() => onFurnitureAction({ type: "move", dx: -0.6, dz: 0, id: Date.now() })} style={{ padding: "3px 7px", borderRadius: "8px", border: "1px solid rgba(216,180,254,0.3)", background: "rgba(53,0,88,0.85)", color: "#fff", fontSize: "10px", cursor: "pointer" }}>يسار</button>
            <button type="button" onClick={() => onFurnitureAction({ type: "move", dx: 0, dz: -0.6, id: Date.now() })} style={{ padding: "3px 7px", borderRadius: "8px", border: "1px solid rgba(216,180,254,0.3)", background: "rgba(53,0,88,0.85)", color: "#fff", fontSize: "10px", cursor: "pointer" }}>خلف</button>
            <button type="button" onClick={() => onFurnitureAction({ type: "rotate", id: Date.now() })} style={{ padding: "3px 7px", borderRadius: "8px", border: "1px solid rgba(250,204,21,0.45)", background: "rgba(120,53,15,0.65)", color: "#fde047", fontSize: "10px", cursor: "pointer" }}>تدوير</button>
            <button type="button" onClick={() => onFurnitureAction({ type: "delete", id: Date.now() })} style={{ padding: "3px 7px", borderRadius: "8px", border: "1px solid rgba(08,113,113,0.45)", background: "rgba(127,29,29,0.75)", color: "#fca5a5", fontSize: "10px", cursor: "pointer" }}>حذف</button>
          </div>
        </div>
      )}
    </>
  );
}
