import React, { useState } from "react";
const ROOMS = [
  { id: "beach_house", type: "beach_house", typeLabel: "البيت الشاطئي", defaultTitle: "البيت الشاطئي الملكي", desc: "إطلالة بحرية مفتوحة مع أثاث عصري", bg: "linear-gradient(135deg, #0077b6, #00b4d8)", icon: "🏖️" },
  { id: "party_villa", type: "party_villa", typeLabel: "فيلا فاخرة", defaultTitle: "فيلا السهر VIP", desc: "مسبح، صالة ضيافة فخمة وإضاءة دافئة", bg: "linear-gradient(135deg, #311042, #86198f)", icon: "🏰" },
  { id: "night_cafe", type: "night_cafe", typeLabel: "مقهى السهر", defaultTitle: "مقهى الليل والموسيقى", desc: "طاولات قهوة، ركن بار وإضاءة نيون", bg: "linear-gradient(135deg, #1e1b4b, #4c1d95)", icon: "☕" },
  { id: "wedding_hall", type: "wedding_hall", typeLabel: "صالة أعراس", defaultTitle: "قاعة الأفراح الملكية", desc: "ممر زهور، كوشة مضيئة وطاولات ضيوف", bg: "linear-gradient(135deg, #831843, #db2777)", icon: "💍" },
  { id: "birthday_room", type: "birthday_room", typeLabel: "غرفة عيد ميلاد", defaultTitle: "حفلة عيد ميلاد سعيد", desc: "كعكة احتفال، بالونات ملونة وهدايا", bg: "linear-gradient(135deg, #9a3412, #ea580c)", icon: "🎂" },
  { id: "vip_cinema", type: "vip_cinema", typeLabel: "صالة سينما VIP", defaultTitle: "سينما الأصدقاء", desc: "شاشة عرض عملاقة وكنب مريح", bg: "linear-gradient(135deg, #0f172a, #334155)", icon: "🎬" }
];
export default function CreateRoomModal({ onClose, onCreate }) {
  const [sel, setSel] = useState(ROOMS[0]);
  const [title, setTitle] = useState("");
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(9,5,20,0.85)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl" }}>
      <div style={{ width: "100%", maxWidth: "450px", maxHeight: "88vh", overflowY: "auto", background: "#160d2c", border: "1px solid #a855f7", borderRadius: "22px", padding: "18px", color: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
          <h3 style={{ margin: 0, fontSize: "18px" }}>✨ اختر غرفة جاهزة للإنشاء</h3>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", width: "30px", height: "30px", borderRadius: "50%" }}>✕</button>
        </div>
        <input type="text" placeholder={`اسم الغرفة (${sel.defaultTitle})`} value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: "100%", padding: "11px", borderRadius: "12px", border: "1px solid #7c3aed", background: "rgba(255,255,255,0.08)", color: "#fff", marginBottom: "12px", boxSizing: "border-box" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "14px" }}>
          {ROOMS.map((r) => (
            <div key={r.id} onClick={() => setSel(r)} style={{ background: r.bg, borderRadius: "14px", padding: "10px", border: sel.id === r.id ? "2.5px solid #00f3ff" : "2px solid transparent" }}>
              <div style={{ fontSize: "24px" }}>{r.icon}</div>
              <div style={{ fontWeight: "bold", fontSize: "13px" }}>{r.typeLabel}</div>
              <div style={{ fontSize: "10px", opacity: 0.85 }}>{r.desc}</div>
            </div>
          ))}
        </div>
        <button onClick={() => { onCreate({ id: "r_" + Date.now(), title: title.trim() || sel.defaultTitle, type: sel.type, typeLabel: sel.typeLabel, online: "1 منضم", followers: 1, bg: sel.bg, image: sel.image, icon: sel.icon }); onClose(); }} style={{ width: "100%", padding: "13px", borderRadius: "16px", border: "none", background: "linear-gradient(90deg, #7c3aed, #00b4d8)", color: "#fff", fontWeight: "bold", fontSize: "15px" }}>🚀 إنشاء ودخول الغرفة الجاهزة</button>
      </div>
    </div>
  );
}