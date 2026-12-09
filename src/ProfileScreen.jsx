import SecretAdminModal from "./SecretAdminModal";
import React, { useRef, useState } from "react";

const IconCrown = ({ color = "#e879f9", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
    <path d="M2 7l4.5 4.5L12 5l5.5 6.5L22 7l-2 11H4L2 7z" />
    <path d="M4 21h16" />
  </svg>
);

const IconBell = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const IconGear = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const IconCamera = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b21a8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);

const IconCopy = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const IconUser = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconCoin = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#eab308" stroke="#fef08a" strokeWidth="1.6">
    <circle cx="12" cy="12" r="9" />
    <text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#422006" stroke="none">S</text>
  </svg>
);

const IconDiamond = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="url(#diaGrad)" stroke="#e879f9" strokeWidth="1.4" strokeLinejoin="round">
    <defs>
      <linearGradient id="diaGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f0abfc" />
        <stop offset="100%" stopColor="#9333ea" />
      </linearGradient>
    </defs>
    <polygon points="6 3 18 3 22 9 12 21 2 9 6 3" />
  </svg>
);

const IconStar = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="url(#starGrad)" stroke="#fde047" strokeWidth="1.4" strokeLinejoin="round">
    <defs>
      <linearGradient id="starGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#ca8a04" />
      </linearGradient>
    </defs>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const IconShirt = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 5px rgba(192,132,252,0.6))" }}>
    <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
  </svg>
);

const IconGift = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 5px rgba(250,204,21,0.55))" }}>
    <polyline points="20 12 20 22 4 22 4 12" />
    <rect x="2" y="7" width="20" height="5" />
    <line x1="12" y1="22" x2="12" y2="7" />
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
  </svg>
);

const IconLogout = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 5px rgba(248,113,113,0.5))" }}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

export default function ProfileScreen(props) {
  if (!sessionStorage.getItem("v_reset_once")) {  sessionStorage.setItem("v_reset_once", "1"); }
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [verifyAlert, setVerifyAlert] = useState("");
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifs, setNotifs] = useState(() => {
    try { const s = JSON.parse(localStorage.getItem("veloura_notifications") || "null"); return Array.isArray(s) && s.length ? s : [
  { id: "n1", type: "char", title: "شخصية جديدة في المتجر!", desc: "تمت إضافة شخصية نجم VIP الحصرية إلى متجر الأزياء.", time: "الآن", unread: true },
  { id: "n2", type: "clothes", title: "تشكيلة ألبسة نيون جديدة", desc: "اكتشف بدلة السايبر وسترة الليل الملكية في قسم الملابس.", time: "منذ ساعة", unread: true },
  { id: "n3", type: "offer", title: "عرض التوثيق الرسمي VIP", desc: "احصل على الشارة الزرقاء وتثبيت غرفك في الأعلى لمدة 30 يوماً.", time: "اليوم", unread: true }
]; } catch { return [
  { id: "n1", type: "char", title: "شخصية جديدة في المتجر!", desc: "تمت إضافة شخصية نجم VIP الحصرية إلى متجر الأزياء.", time: "الآن", unread: true },
  { id: "n2", type: "clothes", title: "تشكيلة ألبسة نيون جديدة", desc: "اكتشف بدلة السايبر وسترة الليل الملكية في قسم الملابس.", time: "منذ ساعة", unread: true },
  { id: "n3", type: "offer", title: "عرض التوثيق الرسمي VIP", desc: "احصل على الشارة الزرقاء وتثبيت غرفك في الأعلى لمدة 30 يوماً.", time: "اليوم", unread: true }
]; }
  });
  React.useEffect(() => {
    const syncN = () => { try { const s = JSON.parse(localStorage.getItem("veloura_notifications") || "[]"); if (Array.isArray(s)) setNotifs(s); } catch {} };
    window.addEventListener("veloura_notif_updated", syncN);
    return () => window.removeEventListener("veloura_notif_updated", syncN);
  }, []);
  const unreadCount = notifs.filter(n => n.unread).length;
  const [draftName, setDraftName] = useState("");
  const [draftPic, setDraftPic] = useState("");
  const [rawAvatar, setRawAvatar] = useState("");
  const [avPos, setAvPos] = useState({ x: 0, y: 0 });
  const [avZoom, setAvZoom] = useState(1);
  const avDrag = useRef({ active: false, pinching: false, sx: 0, sy: 0, ox: 0, oy: 0, dist: 0, oz: 1 });
  const avImgRef = useRef(null);
  const [gemsBal, setGemsBal] = useState(() => Number(localStorage.getItem("veloura_gems") ?? 0));
  React.useEffect(() => { const syncG = () => setGemsBal(Number(localStorage.getItem("veloura_gems") ?? 0)); window.addEventListener("veloura_gems_updated", syncG); return () => window.removeEventListener("veloura_gems_updated", syncG); }, []);
  const [verifySuccessToast, setVerifySuccessToast] = useState("");
  const [, setForceTick] = useState(0);
  const [nowTs, setNowTs] = useState(() => Date.now());
  React.useEffect(() => { const iv = setInterval(() => setNowTs(Date.now()), 1000); return () => clearInterval(iv); }, []);
  const vUntil = Number(localStorage.getItem("veloura_verified_until") || 0);
  const remMs = Math.max(0, vUntil - nowTs);
  const fmtCountdown = (ms) => {
    const s = Math.floor(ms / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${d}ي ${h}س ${m}د ${sec}ث`;
  };
  const {
    username = "Veloura",
    setUsername = () => {},
    pic = null,
    setPic = () => {},
    coins = 1500,
    setCoins = () => {},
    onEditAvatar = () => {},
    onLogout = () => {},
  } = props || {};
  const [savedName, setSavedName] = useState(() => localStorage.getItem("veloura_name") || username);
  const [savedPic, setSavedPic] = useState(() => localStorage.getItem("veloura_pic") || pic || "");

  const [idTaps, setIdTaps] = useState(0);
  const [secretPinOpen, setSecretPinOpen] = useState(false);
  const onIdClick = () => { const n = idTaps + 1; if (n >= 5) { setIdTaps(0); setSecretPinOpen(true); } else { setIdTaps(n); setTimeout(() => setIdTaps(0), 3000); } };
  const fileRef = useRef(null);

  const handlePhoto = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      setPic(r.result);
      try { localStorage.setItem("veloura_pic", r.result); } catch (err) {}
    };
    r.readAsDataURL(f);
  };

  const handleRename = () => {
    const n = window.prompt("أدخل الاسم الجديد:", username);
    if (n && n.trim()) {
      setUsername(n.trim());
      try { localStorage.setItem("veloura_name", n.trim()); } catch (err) {}
    }
  };

  const handleTopup = () => {
    const next = Number(coins || 0) + 500;
    setCoins(next);
    try { localStorage.setItem("veloura_coins", String(next)); } catch (err) {}
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "18px 16px 95px", background: "radial-gradient(circle at 50% 16%, #361757 0%, #1b0b30 55%, #10061e 100%)", color: "#fff", fontFamily: "sans-serif", direction: "rtl", boxSizing: "border-box" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", padding: "0 4px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div>
            <div style={{ fontSize: "24px", fontWeight: "900", color: "#fff", textShadow: "0 0 14px rgba(216,180,254,0.65)" }}>Veloura</div>
            <div style={{ fontSize: "11px", color: "#cbd5e1" }}>Social Game</div>
          </div>
          <IconCrown color="#e879f9" size={28} />
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button type="button" onClick={() => { setDraftName(savedName); setDraftPic(savedPic); setEditProfileOpen(true); }} style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(216,180,254,0.28)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#e9d5ff" }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          </button>
          <button type="button" onClick={() => setNotifOpen(true)} style={{ position: "relative", width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(216,180,254,0.28)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <IconBell />
            {unreadCount > 0 && <span style={{ position: "absolute", top: "-3px", right: "-3px", background: "#ef4444", color: "#fff", fontSize: "10px", fontWeight: "bold", width: "17px", height: "17px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 8px rgba(239,68,68,0.7)" }}>{unreadCount}</span>}
          </button>
          <button type="button" style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(216,180,254,0.28)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <IconGear />
          </button>
        </div>
      </div>

      <div style={{ borderRadius: "22px", padding: "22px 18px", background: "linear-gradient(135deg, rgba(65,30,105,0.62), rgba(32,14,56,0.85))", border: "1.5px solid rgba(216,180,254,0.35)", boxShadow: "0 12px 30px rgba(0,0,0,0.45), inset 0 0 24px rgba(168,85,247,0.16)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", marginBottom: "16px" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "21px", fontWeight: "bold", color: "#fff" }}>{savedName}</span>
            {Number(localStorage.getItem("veloura_verified_until") || 0) > Date.now() && (<span style={{ background: "#38bdf8", color: "#0f172a", borderRadius: "50%", width: "19px", height: "19px", fontSize: "11px", fontWeight: "900", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 12px #38bdf8, 0 0 22px rgba(56,189,248,0.75)" }}>✓</span>)}
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#cbd5e1", marginTop: "6px" }}>
            <span onClick={onIdClick} style={{ cursor: "pointer", userSelect: "none" }}>ID: 849201</span>
            <IconCopy />

          </div>
          <div>
            {Number(localStorage.getItem("veloura_verified_until") || 0) > Date.now() && (<div style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "10px", padding: "5px 14px", borderRadius: "20px", background: "linear-gradient(90deg, rgba(161,128,45,0.42), rgba(113,86,28,0.55))", border: "1px solid rgba(250,204,21,0.8)", fontSize: "12px", fontWeight: "bold", color: "#fde047", boxShadow: "0 0 14px rgba(250,204,21,0.45), inset 0 0 8px rgba(250,204,21,0.2)" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fde047" strokeWidth="2.2"><path d="M2 18h20L19 6l-5 5-2-6-2 6-5-5-3 12z"/></svg><span>مستخدم مميز</span></div>)}
          </div>
        </div>

        <div style={{ position: "relative", width: "92px", height: "92px", flexShrink: 0 }}>
          <div  style={{ width: "92px", height: "92px", borderRadius: "50%", padding: "3px", cursor: "pointer", background: "linear-gradient(135deg, #facc15, #e879f9, #a855f7)", boxShadow: "0 0 22px rgba(217,70,239,0.65)" }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: "#1a0b2e", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {savedPic ? <img src={savedPic} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <IconUser />}
            </div>
          </div>
          
          <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "16px" }}>
        <div style={{ background: "linear-gradient(180deg, rgba(55,26,88,0.8), rgba(29,12,52,0.92))", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "16px", padding: "14px 8px", display: "flex", flexDirection: "column", alignItems: "center" }}><div style={{ display: "flex", alignItems: "center", gap: "6px" }}><IconDiamond /><span style={{ fontSize: "16px", fontWeight: "900" }}>{gemsBal}</span></div><div style={{ fontSize: "12px", color: "#c084fc", marginTop: "6px" }}>الماس</div></div>

        <div style={{ background: "linear-gradient(180deg, rgba(53,24,88,0.8), rgba(29,12,52,0.92))", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "16px", padding: "14px 8px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "16px", fontWeight: "900" }}>450</span>
          </div>
          <div style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "6px" }}>المتابعين ‹</div>
        </div>

        <div style={{ background: "linear-gradient(180deg, rgba(53,24,88,0.8), rgba(29,12,52,0.92))", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "16px", padding: "14px 8px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "16px", fontWeight: "900" }}>128</span>
          </div>
          <div style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "6px" }}>الأصدقاء ‹</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
        <button type="button" onClick={() => { setVerifyAlert(""); setVerifyModalOpen(true); }} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "15px 18px", borderRadius: "16px", background: "linear-gradient(90deg, rgba(14,116,144,0.45), rgba(30,27,75,0.85))", border: "1px solid rgba(56,189,248,0.45)", color: "#fff", fontSize: "15px", fontWeight: "bold", cursor: "pointer" }}><div style={{ display: "flex", alignItems: "center", gap: "12px" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="#38bdf8"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg><div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}><span>التوثيق الرسمي وتثبيت الغرف</span>{remMs > 0 && <span style={{ fontSize: "11px", color: "#7dd3fc", fontWeight: "normal", marginTop: "2px" }}>ينتهي الاشتراك بعد: {fmtCountdown(remMs)}</span>}</div></div><span style={{ fontSize: "18px", color: "#7dd3fc" }}>‹</span></button>
        

        <button type="button" onClick={onEditAvatar} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "15px 18px", borderRadius: "16px", background: "linear-gradient(90deg, rgba(53,24,88,0.82), rgba(29,12,52,0.95))", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", fontSize: "15px", fontWeight: "bold", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><IconShirt /><span>تعديل الشخصية والملابس</span></div>
          <span style={{ fontSize: "18px", color: "#c084fc" }}>‹</span>
        </button>

        <button type="button" onClick={handleTopup} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "15px 18px", borderRadius: "16px", background: "linear-gradient(90deg, rgba(53,24,88,0.82), rgba(29,12,52,0.95))", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", fontSize: "15px", fontWeight: "bold", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><IconGift /><span>شحن العملات (تجريبي +500)</span></div>
          <span style={{ fontSize: "18px", color: "#c084fc" }}>‹</span>
        </button>

        <button type="button" onClick={onLogout} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "15px 18px", borderRadius: "16px", background: "linear-gradient(90deg, rgba(88,24,42,0.75), rgba(48,14,32,0.92))", border: "1px solid rgba(248,113,113,0.38)", color: "#fca5a5", fontSize: "15px", fontWeight: "bold", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><IconLogout /><span>تسجيل الخروج</span></div>
          <span style={{ fontSize: "18px", color: "#f87171" }}>‹</span>
        </button>
      </div>
          <SecretAdminModal pinOpen={secretPinOpen} onClosePin={() => setSecretPinOpen(false)} />
    {verifySuccessToast && (<div style={{ position: "fixed", top: "22px", left: "50%", transform: "translateX(-50%)", zIndex: 10020, padding: "12px 20px", borderRadius: "16px", background: "linear-gradient(90deg, rgba(5,150,105,0.95), rgba(16,185,129,0.95))", border: "1.5px solid #6ee7b7", boxShadow: "0 10px 28px rgba(16,185,129,0.45)", color: "#fff", fontSize: "13.5px", fontWeight: "900", whiteSpace: "nowrap" }}>{verifySuccessToast}</div>)}
      {notifOpen && (
        <div onClick={() => setNotifOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 10009, background: "rgba(10,4,22,0.85)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "375px", maxHeight: "82vh", borderRadius: "24px", padding: "18px", background: "linear-gradient(180deg, #2d114d 0%, #150726 100%)", border: "1.5px solid rgba(216,180,254,0.45)", boxShadow: "0 18px 44px rgba(0,0,0,0.65)", color: "#fff", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "16px", fontWeight: "900", color: "#f5d0fe" }}>الإشعارات والتحديثات</span>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                {unreadCount > 0 && (
                  <button type="button" onClick={() => { const updated = notifs.map(n => ({ ...n, unread: false })); setNotifs(updated); try { localStorage.setItem("veloura_notifications", JSON.stringify(updated)); } catch {} }} style={{ padding: "5px 10px", borderRadius: "10px", border: "1px solid rgba(216,180,254,0.35)", background: "rgba(168,85,247,0.22)", color: "#e9d5ff", fontSize: "11px", fontWeight: "bold", cursor: "pointer" }}>قراءة الكل</button>
                )}
                <button type="button" onClick={() => setNotifOpen(false)} style={{ width: "28px", height: "28px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", cursor: "pointer" }}>✕</button>
              </div>
            </div>
            <div style={{ overflowY: "auto", display: "flex", flexDirection: "column", gap: "8px", paddingLeft: "2px" }}>
              {notifs.map((n) => {
                const badgeColor = n.type === "char" ? "#facc15" : n.type === "clothes" ? "#e879f9" : "#38bdf8";
                const badgeLabel = n.type === "char" ? "شخصية جديدة" : n.type === "clothes" ? "ألبسة جديدة" : "عرض خاص";
                return (
                  <div key={n.id} onClick={() => {
    const updated = notifs.map(x => x.id === n.id ? { ...x, unread: false } : x);
    setNotifs(updated);
    try { localStorage.setItem("veloura_notifications", JSON.stringify(updated)); } catch {}
    setNotifOpen(false);
    if (n.type === "char" || n.type === "clothes") {
      window._vShopTab = n.type === "char" ? "chars" : "clothes";
      sessionStorage.setItem("veloura_auto_open_shop", window._vShopTab);
      window.dispatchEvent(new CustomEvent("veloura_navigate", { detail: { tab: "avatar", shopTab: window._vShopTab } }));
      if (typeof onEditAvatar === "function") onEditAvatar();
    } else if (n.type === "offer") {
      setVerifyAlert("");
      setVerifyModalOpen(true);
    }
  }} style={{ padding: "12px", borderRadius: "16px", background: n.unread ? "rgba(168,85,247,0.18)" : "rgba(255,255,255,0.05)", border: n.unread ? "1px solid rgba(232,121,249,0.5)" : "1px solid rgba(216,180,254,0.18)", display: "flex", flexDirection: "column", gap: "5px", cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "10.5px", fontWeight: "bold", padding: "2px 8px", borderRadius: "8px", background: "rgba(255,255,255,0.08)", color: badgeColor, border: "1px solid " + badgeColor }}>{badgeLabel}</span>
                      <span style={{ fontSize: "10.5px", color: "#c4b5fd" }}>{n.time}</span>
                    </div>
                    <div style={{ fontSize: "13.5px", fontWeight: "bold", color: "#fff" }}>{n.title}</div>
                    <div style={{ fontSize: "12px", color: "#e9d5ff", lineHeight: 1.5 }}>{n.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {editProfileOpen && (
        <div onClick={() => setEditProfileOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 10008, background: "rgba(10,4,22,0.85)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "350px", borderRadius: "24px", padding: "20px", background: "linear-gradient(180deg, #2d114d, #160829)", border: "1.5px solid rgba(216,180,254,0.45)", boxShadow: "0 18px 44px rgba(0,0,0,0.65)", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
            <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "16px", fontWeight: "900", color: "#f5d0fe" }}>تعديل الملف الشخصي</span>
              <button type="button" onClick={() => setEditProfileOpen(false)} style={{ width: "28px", height: "28px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", cursor: "pointer" }}>✕</button>
            </div>
            <label style={{ width: "86px", height: "86px", borderRadius: "50%", border: "2px solid #d946ef", background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", cursor: "pointer", position: "relative" }}>
              {draftPic ? <img src={draftPic} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ fontSize: "11px", color: "#e9d5ff", textAlign: "center" }}>اختر صورة</span>}
              <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { setRawAvatar(r.result); setAvPos({ x: 0, y: 0 }); setAvZoom(1); }; r.readAsDataURL(f); }} style={{ display: "none" }} />
            </label>
            {rawAvatar && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", padding: "10px", borderRadius: "18px", background: "rgba(15,6,32,0.85)", border: "1px solid rgba(216,180,254,0.4)" }}>
                <div style={{ fontSize: "12px", color: "#f5d0fe" }}>اسحب بإصبع وكبّر بإصبعين</div>
                <div
                  onTouchStart={(e) => {
                    if (e.touches.length === 2) {
                      const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
                      avDrag.current = { ...avDrag.current, active: false, pinching: true, dist: d, oz: avZoom };
                    } else if (e.touches.length === 1) {
                      const t = e.touches[0];
                      avDrag.current = { ...avDrag.current, active: true, pinching: false, sx: t.clientX, sy: t.clientY, ox: avPos.x, oy: avPos.y };
                    }
                  }}
                  onTouchMove={(e) => {
                    if (e.touches.length === 2 && avDrag.current.pinching) {
                      const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
                      setAvZoom(Math.min(3.5, Math.max(0.6, avDrag.current.oz * (d / avDrag.current.dist))));
                    } else if (e.touches.length === 1 && avDrag.current.active) {
                      const t = e.touches[0];
                      setAvPos({ x: avDrag.current.ox + (t.clientX - avDrag.current.sx), y: avDrag.current.oy + (t.clientY - avDrag.current.sy) });
                    }
                  }}
                  onTouchEnd={() => { avDrag.current.active = false; avDrag.current.pinching = false; }}
                  style={{ width: "180px", height: "180px", borderRadius: "50%", overflow: "hidden", border: "2px solid #d946ef", background: "#140826", touchAction: "none", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  <img ref={avImgRef} src={rawAvatar} alt="crop" draggable={false} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", transform: `translate(${avPos.x}px, ${avPos.y}px) scale(${avZoom})`, userSelect: "none", pointerEvents: "none" }} />
                </div>
                <button type="button" onClick={() => {
                  const img = avImgRef.current;
                  if (img) {
                    const box = 180, c = document.createElement("canvas"); c.width = 256; c.height = 256;
                    const ctx = c.getContext("2d"); ctx.fillStyle = "#140826"; ctx.fillRect(0, 0, 256, 256);
                    const s = Math.min(box / img.naturalWidth, box / img.naturalHeight) * avZoom * (256 / box);
                    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
                    ctx.drawImage(img, (256 - dw) / 2 + avPos.x * (256 / box), (256 - dh) / 2 + avPos.y * (256 / box), dw, dh);
                    setDraftPic(c.toDataURL("image/jpeg", 0.88));
                  }
                  setRawAvatar("");
                }} style={{ padding: "7px 16px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg,#9333ea,#c026d3)", color: "#fff", fontSize: "12px", fontWeight: "bold", cursor: "pointer" }}>اعتماد القص ✓</button>
              </div>
            )}
            <input type="text" value={draftName} onChange={(e) => setDraftName(e.target.value)} placeholder="اكتب اسمك الجديد..." style={{ width: "100%", padding: "12px 14px", borderRadius: "14px", border: "1px solid rgba(216,180,254,0.38)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", outline: "none", textAlign: "center" }} />
            <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "8px" }}>
              <button type="button" onClick={() => setEditProfileOpen(false)} style={{ padding: "11px", borderRadius: "14px", border: "1px solid rgba(216,180,254,0.35)", background: "rgba(255,255,255,0.08)", color: "#e9d5ff", fontSize: "13px", cursor: "pointer" }}>إلغاء</button>
              <button type="button" onClick={() => { if (draftName.trim()) { const nn = draftName.trim(); setSavedName(nn); setUsername(nn); try { localStorage.setItem("veloura_name", nn); } catch {} } if (draftPic) { setSavedPic(draftPic); setPic(draftPic); try { localStorage.setItem("veloura_pic", draftPic); } catch {} } setEditProfileOpen(false); }} style={{ padding: "11px", borderRadius: "14px", border: "none", background: "linear-gradient(90deg,#9333ea,#c026d3)", color: "#fff", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>حفظ التعديلات ✓</button>
            </div>
          </div>
        </div>
      )}
      {verifyModalOpen && (() => {
  const isV = Number(localStorage.getItem("veloura_verified_until") || 0) > Date.now();
  const daysLeft = isV ? Math.max(1, Math.ceil((Number(localStorage.getItem("veloura_verified_until")) - Date.now()) / 86400000)) : 0;
  const perks = [
    { title: "شارة التوثيق الرسمية", desc: "ظهور علامة التوثيق بجانب اسمك في كل مكان", color: "#38bdf8" },
    { title: "تثبيت غرفك في الأعلى", desc: "أولوية الظهور في قمة قائمة الغرف مع وسم مثبت", color: "#facc15" },
    { title: "تمييز ملكي في الدردشة", desc: "إطار وشارة خاصة تميّزك بين جميع اللاعبين", color: "#e879f9" },
    { title: "مكافأة دخول VIP", desc: "إشعار دخول مميز عند انضمامك لأي عالم 3D", color: "#34d399" }
  ];
  return (
    <div onClick={() => setVerifyModalOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 10006, background: "rgba(10,4,22,0.86)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "365px", borderRadius: "24px", padding: "20px", background: "linear-gradient(180deg, #271347 0%, #130726 100%)", border: "1.5px solid rgba(56,189,248,0.5)", boxShadow: "0 18px 44px rgba(0,0,0,0.65)", color: "#fff", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "17px", fontWeight: "900", color: "#7dd3fc" }}>عضوية التوثيق الرسمي VIP</span>
          <button type="button" onClick={() => setVerifyModalOpen(false)} style={{ width: "28px", height: "28px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ padding: "12px", borderRadius: "16px", background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.35)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "12px", color: "#bae6fd" }}>معاينة الاسم:</span>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "14px", fontWeight: "bold", color: "#fff" }}>{localStorage.getItem("veloura_name") || "مستخدم Veloura"}</span>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="#38bdf8"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {perks.map((pk, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 11px", borderRadius: "14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(216,180,254,0.18)" }}>
              <div style={{ width: "30px", height: "30px", borderRadius: "10px", background: "rgba(56,189,248,0.15)", border: "1px solid " + pk.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={pk.color} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <div>
                <div style={{ fontSize: "12.5px", fontWeight: "bold", color: "#fff" }}>{pk.title}</div>
                <div style={{ fontSize: "11px", color: "#c4b5fd" }}>{pk.desc}</div>
              </div>
            </div>
          ))}
        </div>
        {verifyAlert && (<div style={{ padding: "10px 12px", borderRadius: "14px", background: "rgba(239,68,68,0.2)", border: "1px solid rgba(248,113,113,0.65)", color: "#fca5a5", fontSize: "12.5px", fontWeight: "bold", textAlign: "center" }}>{verifyAlert}</div>)}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "8px", marginTop: "4px" }}>
          <button type="button" onClick={() => setVerifyModalOpen(false)} style={{ padding: "11px", borderRadius: "14px", border: "1px solid rgba(216,180,254,0.35)", background: "rgba(255,255,255,0.08)", color: "#e9d5ff", fontSize: "13px", cursor: "pointer" }}>إغلاق</button>
          <button type="button" onClick={() => {
            const vCost = Number(localStorage.getItem("veloura_verify_price") || 200);
            const g = Number(localStorage.getItem("veloura_gems") ?? 0);
            if (g < vCost) {
              setVerifyAlert("لا يمكنك تفعيل التوثيق، الماس غير كافٍ (رصيدك: " + g + " ماس)");
              return;
            }
            const nextG = g - vCost;
            localStorage.setItem("veloura_gems", String(nextG));
            if (typeof setGems === "function") setGems(nextG);
            localStorage.setItem("veloura_verified_until", String(Date.now() + 30 * 86400000));
            window.dispatchEvent(new Event("veloura_gems_updated"));
            window.dispatchEvent(new Event("veloura_rooms_updated"));
            setVerifyAlert("");
            setVerifySuccessToast("تم الاشتراك في التوثيق الرسمي بنجاح ✓");
            setTimeout(() => setVerifySuccessToast(""), 3500);
            setForceTick(t => t + 1);
            setVerifyModalOpen(false);
          }} style={{ padding: "11px", borderRadius: "14px", border: "none", background: isV ? "linear-gradient(90deg,#059669,#10b981)" : "linear-gradient(90deg,#0284c7,#7c3aed)", color: "#fff", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>
            {isV ? `موثّق (${fmtCountdown(remMs)})` : `تفعيل التوثيق (${Number(localStorage.getItem("veloura_verify_price") || 200)} ماس)`}
          </button>
        </div>
      </div>
    </div>
  );
})()}
</div>);}
