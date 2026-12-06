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
  const [settingsOpen, setSettingsOpen] = useState(false);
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
        <button style={{ ...styles.btn, ...styles.topIcon }} onClick={() => { setSettingsOpen(!settingsOpen); setEmotesOpen(false); }}><Icons.Settings /></button>
      </div>

      {emotesOpen && (
        <div style={styles.menu}>
          {emotes.map((m) => (
            <button key={m.id} style={styles.menuItem} onClick={() => { onAnim(m.id); setEmotesOpen(false); }}>{m.label}</button>
          ))}
        </div>
      )}

      {settingsOpen && (
        <div style={styles.settingsPanel}>
          <div style={{ fontWeight: "bold", fontSize: "15px", marginBottom: "12px", textAlign: "center" }}>إعدادات اللعبة</div>
          <div style={{ marginBottom: "12px" }}>
            <div style={{ fontSize: "12px", marginBottom: "4px" }}>مستوى الصوت: {settings.volume}%</div>
            <input type="range" min="0" max="100" value={settings.volume} onChange={(e) => onUpdateSettings({ ...settings, volume: Number(e.target.value) })} style={{ width: "100%" }} />
          </div>
          <div style={{ display: "flex", gap: "10px", marginBottom: "12px", direction: "ltr" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "11px", marginBottom: "4px", textAlign: "left" }}>حساسية الركض: {settings.runSensitivity ?? 5}</div>
              <input type="range" min="1" max="10" value={settings.runSensitivity ?? 5} onChange={(e) => onUpdateSettings({ ...settings, runSensitivity: Number(e.target.value) })} style={{ width: "100%" }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "11px", marginBottom: "4px", textAlign: "right" }}>حساسية الكاميرا: {settings.sensitivity}</div>
              <input type="range" min="1" max="10" value={settings.sensitivity} onChange={(e) => onUpdateSettings({ ...settings, sensitivity: Number(e.target.value) })} style={{ width: "100%" }} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: "12px", marginBottom: "6px" }}>جودة الرسومات:</div>
            <div style={{ display: "flex", gap: "6px" }}>
              {[{ id: "low", label: "منخفضة" }, { id: "med", label: "متوسطة" }, { id: "high", label: "عالية" }].map((q) => (
                <button key={q.id} style={styles.qBtn(settings.quality === q.id)} onClick={() => onUpdateSettings({ ...settings, quality: q.id })}>{q.label}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div style={styles.chatBox}>
        {messages.map((m, i) => (<div key={i} style={styles.msg}><strong>{m.sender}: </strong>{m.text}</div>))}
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
