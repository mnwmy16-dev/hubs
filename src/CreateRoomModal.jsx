import React, { useState } from "react";

const WorldIcon = ({ id }) => {
  if (id === "beach_house") return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2"><path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"/></svg>;
  if (id === "night_cafe") return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f0abfc" strokeWidth="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg>;
  if (id === "wedding_hall") return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="2"><circle cx="9" cy="13" r="5"/><circle cx="15" cy="13" r="5"/></svg>;
  if (id === "vip_cinema") return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.5"/><circle cx="12" cy="16" r="1.5"/></svg>;
  if (id === "birthday_room") return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f472b6" strokeWidth="2"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/></svg>;
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fde047" strokeWidth="2"><path d="M2 7l4.5 4.5L12 5l5.5 6.5L22 7l-2 11H4L2 7z"/></svg>;
};

const WORLDS = [
  { id: "party_villa", label: "فيلا VIP", bg: "linear-gradient(135deg, rgba(120,53,15,0.45), rgba(38,14,68,0.92))" },
  { id: "beach_house", label: "بيت شاطئي", bg: "linear-gradient(135deg, rgba(14,116,144,0.48), rgba(32,12,58,0.92))" },
  { id: "night_cafe", label: "مقهى ليلي", bg: "linear-gradient(135deg, rgba(88,28,135,0.58), rgba(28,10,52,0.94))" },
  { id: "wedding_hall", label: "صالة أعراس", bg: "linear-gradient(135deg, rgba(161,98,7,0.42), rgba(38,14,68,0.92))" },
  { id: "vip_cinema", label: "سينما VIP", bg: "linear-gradient(135deg, rgba(76,29,149,0.58), rgba(24,9,46,0.94))" },
  { id: "birthday_room", label: "حفلة عيد ميلاد", bg: "linear-gradient(135deg, rgba(157,23,77,0.48), rgba(32,12,58,0.92))" },
];

export default function CreateRoomModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("party_villa");
  const [maxPlayers, setMaxPlayers] = useState(4);
  const [joinGems, setJoinGems] = useState(50);
  const [cover, setCover] = useState("");

  const handleCover = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setCover(r.result);
    r.readAsDataURL(f);
  };

  const handleSubmit = (e) => {
    const myId = localStorage.getItem("veloura_uid") || (() => { const id = "u_" + Date.now(); localStorage.setItem("veloura_uid", id); return id; })();
    e.preventDefault();
    const chosen = WORLDS.find((w) => w.id === type) || WORLDS[0];
    if (onCreate) onCreate({ id: "room_" + Date.now(), name: name.trim() || chosen.label, type, players: 1, maxPlayers, cover, ownerId: myId, isMine: true, joinGems: Number(joinGems) || 0 });
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(10, 4, 22, 0.85)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "14px", fontFamily: "sans-serif", direction: "rtl" }}>
      <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: "400px", maxHeight: "92vh", overflowY: "auto", background: "radial-gradient(circle at 50% 10%, #341654 0%, #1a0b2e 65%, #110620 100%)", border: "1.5px solid rgba(216,180,254,0.45)", borderRadius: "28px", padding: "16px", boxShadow: "0 0 35px rgba(168,85,247,0.35)", color: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <span style={{ fontSize: "20px", fontWeight: "900" }}>إنشاء غرفة جديدة</span>
          <button type="button" onClick={onClose} style={{ width: "34px", height: "34px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1.5px solid rgba(216,180,254,0.4)", color: "#fff", cursor: "pointer" }}>✕</button>
        </div>

        <div style={{ marginBottom: "12px" }}>
          <div style={{ fontSize: "12px", fontWeight: "bold", color: "#e9d5ff", marginBottom: "5px", borderRight: "3px solid #c084fc", paddingRight: "8px" }}>اسم الغرفة</div>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="أدخل اسم غرفتك..." style={{ width: "100%", padding: "11px 14px", borderRadius: "14px", background: "rgba(38, 16, 66, 0.78)", border: "1px solid rgba(216,180,254,0.32)", color: "#fff", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <div style={{ fontSize: "12px", fontWeight: "bold", color: "#e9d5ff", marginBottom: "5px", borderRight: "3px solid #c084fc", paddingRight: "8px" }}>صورة الغرفة (اختياري)</div>
          <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", borderRadius: "14px", background: "rgba(38, 16, 66, 0.78)", border: "1px dashed rgba(216,180,254,0.45)", cursor: "pointer" }}>
            <span style={{ fontSize: "12px", color: "#e9d5ff" }}>{cover ? "تم اختيار صورة الغرفة بنجاح" : "اضغط لرفع صورة من جهازك"}</span>
            {cover && <img src={cover} alt="cover" style={{ width: "34px", height: "34px", borderRadius: "8px", objectFit: "cover", border: "1px solid #f0abfc" }} />}
            <input type="file" accept="image/*" onChange={handleCover} style={{ display: "none" }} />
          </label>
        </div>

        <div style={{ marginBottom: "12px" }}>
          <div style={{ fontSize: "12px", fontWeight: "bold", color: "#e9d5ff", marginBottom: "6px", borderRight: "3px solid #c084fc", paddingRight: "8px" }}>اختر نوع العالم</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            {WORLDS.map((w) => {
              const sel = type === w.id;
              return (
                <button key={w.id} type="button" onClick={() => setType(w.id)} style={{ position: "relative", padding: "11px 8px", borderRadius: "15px", background: w.bg, border: sel ? "2px solid #f0abfc" : "1px solid rgba(216,180,254,0.28)", display: "flex", flexDirection: "column", alignItems: "center", gap: "5px", cursor: "pointer" }}>
                  {sel && <span style={{ position: "absolute", top: "5px", left: "5px", width: "16px", height: "16px", borderRadius: "50%", background: "#d946ef", color: "#fff", fontSize: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>}
                  <WorldIcon id={w.id} />
                  <span style={{ fontSize: "12px", fontWeight: "bold", color: "#fff" }}>{w.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ marginBottom: "14px" }}>
          <div style={{ fontSize: "12px", fontWeight: "bold", color: "#e9d5ff", marginBottom: "6px", borderRight: "3px solid #c084fc", paddingRight: "8px" }}>الحد الأقصى للاعبين</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
            {[4, 8, 12, 16].map((n) => (
              <button key={n} type="button" onClick={() => setMaxPlayers(n)} style={{ padding: "8px 0", borderRadius: "16px", background: maxPlayers === n ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "rgba(42, 18, 72, 0.78)", border: maxPlayers === n ? "1.5px solid #f0abfc" : "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>{n}</button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "14px" }}>
          <div style={{ fontSize: "12px", fontWeight: "bold", color: "#e9d5ff", marginBottom: "6px", borderRight: "3px solid #c084fc", paddingRight: "8px" }}>قيمة الانضمام بالجواهر</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
            {[0, 25, 50, 100].map((g) => (
              <button key={g} type="button" onClick={() => setJoinGems(g)} style={{ padding: "8px 0", borderRadius: "16px", background: joinGems === g ? "linear-gradient(90deg, #9333ea, #6b21a8)" : "rgba(42, 18, 72, 0.78)", border: joinGems === g ? "1.5px solid #f0abfc" : "1px solid rgba(216,180,254,0.28)", color: "#fde047", fontSize: "12px", fontWeight: "bold", cursor: "pointer" }}>{g === 0 ? "مجاني" : g + " جوهرة"}</button>
            ))}
          </div>
        </div>

        <button type="submit" style={{ width: "100%", padding: "13px", borderRadius: "22px", background: "linear-gradient(90deg, #a855f7, #7e22ce)", border: "1.5px solid rgba(240,171,252,0.65)", color: "#fff", fontSize: "15px", fontWeight: "900", cursor: "pointer" }}>إنشاء ودخول الغرفة ✓</button>
      </form>
    </div>
  );
}
