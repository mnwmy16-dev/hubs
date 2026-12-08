import React, { useRef } from "react";

export default function ProfileScreen(props) {
  const {
    username = "مستخدم Veloura",
    setUsername = () => {},
    pic = null,
    setPic = () => {},
    coins = 1500,
    setCoins = () => {},
    onEditAvatar = () => {},
    onLogout = () => {},
  } = props || {};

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
    <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 95px", background: "radial-gradient(circle at 50% 18%, #341654 0%, #1a0b2e 55%, #0f061c 100%)", color: "#fff", fontFamily: "sans-serif", direction: "rtl", boxSizing: "border-box" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", padding: "0 4px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div>
            <div style={{ fontSize: "24px", fontWeight: "900", color: "#fff", textShadow: "0 0 14px rgba(216,180,254,0.6)" }}>Veloura</div>
            <div style={{ fontSize: "11px", color: "#cbd5e1" }}>Social Game</div>
          </div>
          <span style={{ fontSize: "28px" }}>👑</span>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button type="button" style={{ position: "relative", width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "16px", cursor: "pointer" }}>
            🔔
            <span style={{ position: "absolute", top: "-3px", right: "-3px", background: "#ef4444", color: "#fff", fontSize: "10px", fontWeight: "bold", width: "17px", height: "17px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
          </button>
          <button type="button" style={{ width: "38px", height: "38px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "16px", cursor: "pointer" }}>⚙️</button>
        </div>
      </div>

      <div style={{ borderRadius: "22px", padding: "22px 18px", background: "linear-gradient(135deg, rgba(65,30,105,0.65), rgba(32,14,56,0.85))", border: "1.5px solid rgba(216,180,254,0.35)", boxShadow: "0 12px 30px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", marginBottom: "16px" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "21px", fontWeight: "bold", color: "#fff" }}>{username}</span>
            <span style={{ background: "#38bdf8", color: "#0f172a", borderRadius: "50%", width: "18px", height: "18px", fontSize: "11px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "900" }}>✓</span>
          </div>
          <div style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "6px" }}>ID: 849201 📋</div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "10px", padding: "5px 14px", borderRadius: "20px", background: "linear-gradient(90deg, rgba(161,128,48,0.42), rgba(113,86,28,0.55))", border: "1px solid rgba(250,204,21,0.55)", fontSize: "12px", fontWeight: "bold", color: "#fde047" }}>
            <span>👑</span>
            <span>مستخدم مميز</span>
          </div>
        </div>

        <div style={{ position: "relative", width: "92px", height: "92px", flexShrink: 0 }}>
          <div onClick={() => fileRef.current && fileRef.current.click()} style={{ width: "92px", height: "92px", borderRadius: "50%", padding: "3px", cursor: "pointer", background: "linear-gradient(135deg, #facc15, #e879f9, #a855f7)", boxShadow: "0 0 22px rgba(217,70,239,0.65)" }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: "#1a0b2e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "34px" }}>
              {pic ? <img src={pic} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : "😎"}
            </div>
          </div>
          <button type="button" onClick={() => fileRef.current && fileRef.current.click()} style={{ position: "absolute", bottom: "-4px", left: "50%", transform: "translateX(-50%)", width: "28px", height: "28px", borderRadius: "50%", background: "#f8fafc", border: "2px solid #9333ea", color: "#6b21a8", fontSize: "13px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>📷</button>
          <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "16px" }}>
        <div onClick={handleTopup} style={{ background: "linear-gradient(180deg, rgba(53,24,88,0.8), rgba(29,12,52,0.92))", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "16px", padding: "14px 8px", textAlign: "center", cursor: "pointer" }}>
          <div style={{ fontSize: "17px", fontWeight: "900" }}>🪙 {coins} +</div>
          <div style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "6px" }}>العملات</div>
        </div>
        <div style={{ background: "linear-gradient(180deg, rgba(53,24,88,0.8), rgba(29,12,52,0.92))", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "16px", padding: "14px 8px", textAlign: "center" }}>
          <div style={{ fontSize: "17px", fontWeight: "900" }}>💎 450</div>
          <div style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "6px" }}>المتابعين ‹</div>
        </div>
        <div style={{ background: "linear-gradient(180deg, rgba(53,24,88,0.8), rgba(29,12,52,0.92))", border: "1px solid rgba(216,180,254,0.28)", borderRadius: "16px", padding: "14px 8px", textAlign: "center" }}>
          <div style={{ fontSize: "17px", fontWeight: "900" }}>⭐ 128</div>
          <div style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "6px" }}>الأصدقاء ‹</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
        <button type="button" onClick={handleRename} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "15px 18px", borderRadius: "16px", background: "linear-gradient(90deg, rgba(53,24,88,0.82), rgba(29,12,52,0.95))", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", fontSize: "15px", fontWeight: "bold", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ fontSize: "20px" }}>👑</span><span>تعديل الاسم</span></div>
          <span style={{ fontSize: "18px", color: "#c084fc" }}>‹</span>
        </button>

        <button type="button" onClick={onEditAvatar} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "15px 18px", borderRadius: "16px", background: "linear-gradient(90deg, rgba(53,24,88,0.82), rgba(29,12,52,0.95))", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", fontSize: "15px", fontWeight: "bold", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ fontSize: "20px" }}>👕</span><span>تعديل الشخصية والملابس</span></div>
          <span style={{ fontSize: "18px", color: "#c084fc" }}>‹</span>
        </button>

        <button type="button" onClick={handleTopup} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "15px 18px", borderRadius: "16px", background: "linear-gradient(90deg, rgba(53,24,88,0.82), rgba(29,12,52,0.95))", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", fontSize: "15px", fontWeight: "bold", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ fontSize: "20px" }}>🎁</span><span>شحن العملات (تجريبي +500)</span></div>
          <span style={{ fontSize: "18px", color: "#c084fc" }}>‹</span>
        </button>

        <button type="button" onClick={onLogout} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "15px 18px", borderRadius: "16px", background: "linear-gradient(90deg, rgba(88,24,42,0.75), rgba(48,14,32,0.92))", border: "1px solid rgba(248,113,113,0.38)", color: "#fca5a5", fontSize: "15px", fontWeight: "bold", cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ fontSize: "20px" }}>🚪</span><span>تسجيل الخروج</span></div>
          <span style={{ fontSize: "18px", color: "#f87171" }}>‹</span>
        </button>
      </div>
    </div>
  );
}
