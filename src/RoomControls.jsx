import React, { useState } from "react";

const Icons = {
  Dance: () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="12" cy="4" r="2"/><path d="M9 12l3-3 3 3M12 9v6l-3 5M12 15l3 5M6 9l3 3M18 9l-3 3"/></svg>),
  Bell: () => (<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>),
  Settings: () => (<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>),
  Chat: () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>),
  Jump: () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M12 19V5M5 12l7-7 7 7"/></svg>),
  Punch: () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M18 11V6a2 2 0 0 0-4 0v0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>),
  Push: () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>),
  Sit: () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/></svg>)
};

const styles = {
  hud: { position: "fixed", inset: 0, pointerEvents: "none", fontFamily: "sans-serif", zIndex: 1000, userSelect: "none" },
  btn: {
    position: "absolute", pointerEvents: "auto", backgroundColor: "rgba(255, 255, 255, 0.16)", backdropFilter: "blur(14px)",
    border: "1.5px solid rgba(255, 255, 255, 0.55)", borderRadius: "50%", color: "#fff",
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", gap: "2px"
  },
  topBar: { position: "absolute", top: "14px", right: "18px", display: "flex", gap: "10px", pointerEvents: "auto" },
  topIcon: { position: "relative", width: "40px", height: "40px" },
  menu: {
    position: "absolute", top: "62px", right: "60px", pointerEvents: "auto",
    backgroundColor: "rgba(30, 35, 45, 0.78)", backdropFilter: "blur(16px)",
    border: "1.5px solid rgba(255, 255, 255, 0.55)", borderRadius: "14px", padding: "10px",
    display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px", width: "200px"
  },
  menuItem: {
    backgroundColor: "rgba(255, 255, 255, 0.18)", border: "1px solid rgba(255, 255, 255, 0.35)",
    borderRadius: "8px", color: "#fff", padding: "8px", fontSize: "13px", cursor: "pointer", fontWeight: "bold"
  },
  settingsPanel: {
    position: "absolute", top: "64px", right: "18px", pointerEvents: "auto", width: "250px",
    backgroundColor: "rgba(30, 35, 45, 0.85)", backdropFilter: "blur(18px)",
    border: "1.5px solid rgba(255, 255, 255, 0.55)", borderRadius: "16px", padding: "14px", color: "#fff", direction: "rtl"
  },
  qBtn: (active) => ({
    flex: 1, padding: "6px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.4)",
    backgroundColor: active ? "#7c3aed" : "rgba(255,255,255,0.15)", color: "#fff", fontSize: "12px", fontWeight: "bold", cursor: "pointer"
  }),
  chatBox: {
    position: "absolute", bottom: "145px", left: "18px", width: "210px", maxHeight: "110px",
    overflowY: "auto", pointerEvents: "auto", display: "flex", flexDirection: "column", gap: "5px"
  },
  msg: {
    backgroundColor: "rgba(255, 255, 255, 0.18)", backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.35)", color: "#fff", padding: "5px 10px",
    borderRadius: "10px", fontSize: "11px", width: "fit-content"
  },
  chatBtn: {
    position: "absolute", bottom: "18px", left: "46%", transform: "translateX(-50%)", pointerEvents: "auto",
    backgroundColor: "rgba(255, 255, 255, 0.16)", backdropFilter: "blur(14px)",
    border: "1.5px solid rgba(255, 255, 255, 0.55)", borderRadius: "22px", padding: "8px 18px",
    color: "#fff", fontSize: "13px", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer"
  },
  sitBtn: {
    position: "absolute", transform: "translate(-50%, -120%)", pointerEvents: "auto",
    backgroundColor: "rgba(255, 255, 255, 0.25)", backdropFilter: "blur(14px)",
    border: "1.5px solid rgba(255, 255, 255, 0.65)", borderRadius: "20px", padding: "6px 14px",
    color: "#fff", fontSize: "13px", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer"
  }
};
export default function RoomControls({ nearChair, onSit, onAnim, onJump, onPunch, onPush, messages = [], onSend, settings, onUpdateSettings }) {
  const [emotesOpen, setEmotesOpen] = useState(false);
  const [gridOpen, setGridOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [subTab, setSubTab] = useState("sound");
  const [chatOpen, setChatOpen] = useState(false);
  const [text, setText] = useState("");

  const emotes = [
    { id: "wave", label: "تحية" }, { id: "shrug", label: "هز كتف" },
    { id: "dance1", label: "رقصة 1" }, { id: "dance2", label: "رقصة 2" },
    { id: "clap", label: "تصفيق" }, { id: "laugh", label: "ضحك" }
  ];

  const send = (e) => {
    e.preventDefault();
    if (text.trim()) { onSend(text.trim()); setText(""); setChatOpen(false); }
  };

  return (
    <div style={styles.hud}>
      {nearChair && (
        <button style={{ ...styles.sitBtn, left: nearChair.x + "px", top: nearChair.y + "px" }} onClick={onSit}>
          <Icons.Sit /><span>جلوس</span>
        </button>
      )}
      <div style={styles.topBar}>
        <button style={{ ...styles.btn, ...styles.topIcon }} onClick={() => { setEmotesOpen(!emotesOpen); setSettingsOpen(false); }}><Icons.Dance /></button>
        <button style={{ ...styles.btn, ...styles.topIcon }}><Icons.Bell /></button>
        <button style={{ ...styles.btn, ...styles.topIcon }} onClick={() => { setGridOpen(!gridOpen); setSettingsOpen(false); setEmotesOpen(false); }} title="القائمة"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></button>
      </div>

      {emotesOpen && (
        <div style={styles.menu}>
          {emotes.map((m) => (
            <button key={m.id} style={styles.menuItem} onClick={() => { onAnim(m.id); setEmotesOpen(false); }}>{m.label}</button>
          ))}
        </div>
      )}

      {gridOpen && (
        <div style={{ position: "fixed", top: "64px", right: "82px", zIndex: 2550, pointerEvents: "auto", width: "185px", background: "rgba(255, 255, 255, 0.14)", backdropFilter: "blur(12px)", border: "1.5px solid rgba(255, 255, 255, 0.42)", borderRadius: "18px", padding: "10px", boxShadow: "0 8px 24px rgba(0,0,0,0.35)", direction: "rtl" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
            <button
              type="button"
              onClick={() => { setGridOpen(false); setSubTab("sound"); setSettingsOpen(true); }}
              style={{ padding: "12px 6px", borderRadius: "14px", background: "rgba(255, 255, 255, 0.16)", border: "1px solid rgba(255, 255, 255, 0.4)", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: "bold", cursor: "pointer" }}
            >
              <Icons.Settings />
              <span>الإعدادات</span>
            </button>
          </div>
        </div>
      )}

      {settingsOpen && (
        <div style={{ position: "fixed", top: "64px", right: "82px", zIndex: 2600, pointerEvents: "auto", width: "265px", background: "radial-gradient(circle at 50% 10%, #341654 0%, #1a0b2e 65%, #110620 100%)", border: "1.5px solid rgba(216,180,254,0.45)", borderRadius: "20px", padding: "14px", color: "#fff", direction: "rtl", boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
            <span style={{ fontSize: "14px", fontWeight: "900" }}>الإعدادات</span>
            <button type="button" onClick={() => setSettingsOpen(false)} style={{ width: "26px", height: "26px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.35)", color: "#fff", cursor: "pointer", fontSize: "12px" }}>✕</button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" }}>
            <button
              type="button"
              onClick={() => setSubTab("sound")}
              style={{ padding: "9px 6px", borderRadius: "13px", background: subTab === "sound" ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "rgba(45, 20, 78, 0.8)", border: subTab === "sound" ? "1.5px solid #f0abfc" : "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "12px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              <span>الصوت</span>
            </button>

            <button
              type="button"
              onClick={() => setSubTab("graphics")}
              style={{ padding: "9px 6px", borderRadius: "13px", background: subTab === "graphics" ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "rgba(45, 20, 78, 0.8)", border: subTab === "graphics" ? "1.5px solid #f0abfc" : "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "12px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
              <span>الرسومات</span>
            </button>
          </div>

          {subTab === "sound" && (
            <div style={{ background: "rgba(45, 20, 78, 0.65)", border: "1px solid rgba(216,180,254,0.25)", borderRadius: "14px", padding: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", marginBottom: "8px" }}>
                <span>مستوى الصوت</span>
                <span style={{ color: "#f0abfc", fontWeight: "bold" }}>{settings.volume}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.volume}
                onChange={(e) => onUpdateSettings({ ...settings, volume: Number(e.target.value) })}
                style={{ width: "100%", accentColor: "#d946ef" }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", marginTop: "8px" }}>
                <button type="button" onClick={() => onUpdateSettings({ ...settings, volume: 0 })} style={{ padding: "6px", borderRadius: "10px", border: "1px solid rgba(216,180,254,0.3)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "11px", cursor: "pointer" }}>كتم الصوت</button>
                <button type="button" onClick={() => onUpdateSettings({ ...settings, volume: 85 })} style={{ padding: "6px", borderRadius: "10px", border: "1px solid rgba(232,121,249,0.5)", background: "rgba(168,85,247,0.3)", color: "#f0abfc", fontSize: "11px", cursor: "pointer" }}>تشغيل (85%)</button>
              </div>
            </div>
          )}

          {subTab === "graphics" && (
            <div style={{ background: "rgba(45, 20, 78, 0.65)", border: "1px solid rgba(216,180,254,0.25)", borderRadius: "14px", padding: "10px" }}>
              <div style={{ fontSize: "11px", color: "#cbd5e1", marginBottom: "8px" }}>اختر جودة الرسومات الثلاثية الأبعاد:</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
                {[
                  { id: "high", label: "عالي" },
                  { id: "med", label: "متوسط" },
                  { id: "low", label: "منخفض" }
                ].map((q) => {
                  const active = settings.quality === q.id;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onPointerDown={() => onUpdateSettings({ ...settings, quality: q.id })} onClick={() => onUpdateSettings({ ...settings, quality: q.id })}
                      style={{ padding: "8px 4px", borderRadius: "11px", background: active ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "rgba(26, 11, 46, 0.8)", border: active ? "1.5px solid #f0abfc" : "1px solid rgba(216,180,254,0.28)", color: active ? "#fff" : "#cbd5e1", fontSize: "12px", fontWeight: "bold", cursor: "pointer" }}
                    >
                      {q.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      <div style={styles.chatBox}>
        {messages.map((m, i) => m.isVipJoin ? (
          <div key={i} style={{ direction: "rtl", display: "inline-flex", alignItems: "center", gap: "4px", padding: "4px 10px", borderRadius: "12px", background: "linear-gradient(270deg, rgba(88,28,135,0.92) 0%, rgba(79,70,229,0.88) 48%, rgba(14,116,144,0.92) 100%)", border: "1px solid #7dd3fc", boxShadow: "0 0 10px rgba(56,189,248,0.4)", fontSize: "11px", fontWeight: "900", whiteSpace: "nowrap", maxWidth: "fit-content" }}>
            <span style={{ color: "#fde047", textShadow: "0 0 8px rgba(250,204,21,0.6)" }}>انضم</span>
            <span style={{ color: "#fff" }}>{m.playerName || "Veloura"}</span>
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "13px", height: "13px", borderRadius: "50%", background: "#38bdf8", color: "#fff", fontSize: "8px", fontWeight: "900", boxShadow: "0 0 8px #38bdf8" }}>✓</span>
            <span style={{ color: "#f8fafc" }}>إلى الغرفة!</span>
          </div>
        ) : (
          <div key={i} style={{ ...styles.msg, direction: "rtl", padding: "4px 10px", borderRadius: "12px", fontSize: "11px", background: "rgba(255, 255, 255, 0.16)", backdropFilter: "blur(14px)", border: "1px solid rgba(255, 255, 255, 0.45)", boxShadow: "0 2px 8px rgba(0,0,0,0.25)", color: "#fff", whiteSpace: "nowrap", maxWidth: "fit-content" }}>
            <strong>{m.sender}:</strong> {m.text}
          </div>
        ))}
      </div>
      {!chatOpen ? (
        <button style={styles.chatBtn} onClick={() => setChatOpen(true)}><Icons.Chat /><span>إرسال رسالة...</span></button>
      ) : (
        <form onSubmit={send} style={{ ...styles.chatBtn, padding: "6px 12px", width: "230px" }}>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="اكتب رسالتك..." autoFocus
            style={{ background: "transparent", border: "none", color: "#fff", outline: "none", flex: 1, fontSize: "13px" }} />
          <button type="submit" style={{ background: "rgba(255,255,255,0.35)", border: "none", borderRadius: "12px", color: "#fff", padding: "4px 10px" }}>إرسال</button>
        </form>
      )}
      <button style={{ ...styles.btn, bottom: "18px", right: "18px", width: "62px", height: "62px", fontSize: "12px", fontWeight: "bold" }} onPointerDown={onJump}>
        <Icons.Jump /><span>قفز</span>
      </button>
      <button style={{ ...styles.btn, bottom: "88px", right: "24px", width: "50px", height: "50px", fontSize: "11px", fontWeight: "bold" }} onPointerDown={onPunch}>
        <Icons.Punch /><span>ضرب</span>
      </button>
      <button style={{ ...styles.btn, bottom: "20px", right: "88px", width: "50px", height: "50px", fontSize: "11px", fontWeight: "bold" }} onPointerDown={onPush}>
        <Icons.Push /><span>دفع</span>
      </button>
    </div>
  );
}
