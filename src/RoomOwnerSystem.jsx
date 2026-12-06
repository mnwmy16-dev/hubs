import React, { useState } from "react";
const ITEMS = [
  { id: "sofa", name: "كنبة", icon: "🛋️" }, { id: "table", name: "طاولة", icon: "🪑" },
  { id: "lights", name: "إضاءة", icon: "💡" }, { id: "flowers", name: "زهور", icon: "💐" },
  { id: "cake", name: "كعكة", icon: "🎂" }, { id: "arch", name: "قوس زهور", icon: "🌸" }
];
export default function RoomOwnerSystem({ room, onUpdateRoomName, onFurnitureAction, onLeaveRoom }) {
  const [manage, setManage] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(room?.title || "غرفة Veloura");
  return (
    <>
      <div onClick={() => { setEditMode(false); setManage(true); }} style={{ position: "fixed", top: "14px", left: "14px", zIndex: 800, display: "flex", alignItems: "center", gap: "8px", background: "rgba(18,12,36,0.82)", border: "1px solid #00f3ff", borderRadius: "30px", padding: "5px 12px 5px 6px", color: "#fff", direction: "rtl" }}>
        <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: room?.bg || "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px" }}>{room?.icon || "🏖️"}</div>
        <div>
          <div style={{ fontSize: "12px", fontWeight: "bold" }}>{room?.title || "البيت الشاطئي"}</div>
          <div style={{ fontSize: "10px", color: "#4ade80" }}>● {room?.online || "24 منضم"} | ⭐ {room?.followers || 1450}</div>
        </div>
      </div>
      {manage && (
        <div style={{ position: "fixed", inset: 0, zIndex: 950, background: "rgba(0,0,0,0.65)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl" }}>
          <div style={{ width: "100%", maxWidth: "350px", background: "#180f30", border: "1px solid #00f3ff", borderRadius: "20px", padding: "16px", color: "#fff" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
              <b style={{ color: "#00f3ff" }}>⚙️ إدارة الغرفة والإحصائيات</b>
              <button onClick={() => setManage(false)} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", borderRadius: "50%", width: "26px", height: "26px" }}>✕</button>
            </div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "12px", textAlign: "center" }}>
              <div style={{ flex: 1, background: "rgba(255,255,255,0.07)", padding: "8px", borderRadius: "12px" }}><b style={{ color: "#4ade80" }}>👥 {room?.online || "24"}</b><div style={{ fontSize: "11px" }}>المنضمون</div></div>
              <div style={{ flex: 1, background: "rgba(255,255,255,0.07)", padding: "8px", borderRadius: "12px" }}><b style={{ color: "#facc15" }}>⭐ {room?.followers || 1450}</b><div style={{ fontSize: "11px" }}>المتابعون</div></div>
            </div>
            <div style={{ display: "flex", gap: "6px", marginBottom: "12px" }}>
              <input value={name} onChange={(e) => setName(e.target.value)} style={{ flex: 1, padding: "8px", borderRadius: "10px", border: "1px solid #555", background: "#0f0920", color: "#fff" }} />
              <button onClick={() => { if (name.trim()) onUpdateRoomName(name.trim()); setManage(false); }} style={{ padding: "8px 12px", borderRadius: "10px", border: "none", background: "#7c3aed", color: "#fff" }}>حفظ</button>
            </div>
            <button onClick={() => { setManage(false); setEditMode(true); }} style={{ width: "100%", padding: "11px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg, #00b4d8, #7c3aed)", color: "#fff", fontWeight: "bold", marginBottom: "8px" }}>🛋️ تعديل الأثاث والديكور</button>
            <button onClick={onLeaveRoom} style={{ width: "100%", padding: "9px", borderRadius: "12px", border: "1px solid #ef4444", background: "rgba(239,68,68,0.15)", color: "#fca5a5" }}>🚪 الخروج من الغرفة</button>
          </div>
        </div>
      )}
      {editMode && (
        <div style={{ position: "fixed", bottom: "12px", left: "50%", transform: "translateX(-50%)", zIndex: 920, width: "92%", maxWidth: "540px", background: "rgba(18,12,36,0.9)", border: "1.5px solid #00f3ff", borderRadius: "18px", padding: "10px", color: "#fff", direction: "rtl" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <b style={{ fontSize: "12px", color: "#00f3ff" }}>🛋️ تعديل الأثاث المباشر</b>
            <button onClick={() => setEditMode(false)} style={{ background: "#10b981", border: "none", color: "#fff", padding: "3px 10px", borderRadius: "10px", fontSize: "11px" }}>✓ إنهاء</button>
          </div>
          <div style={{ display: "flex", gap: "6px", overflowX: "auto", marginBottom: "6px" }}>
            {ITEMS.map((it) => (
              <button key={it.id} onClick={() => onFurnitureAction({ type: "add", item: it.id, name: it.name, id: Date.now() })} style={{ minWidth: "66px", background: "rgba(255,255,255,0.1)", border: "1px solid #444", borderRadius: "10px", padding: "5px", color: "#fff", fontSize: "11px" }}>{it.icon}<br/>+ {it.name}</button>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "6px" }}>
            <button onClick={() => onFurnitureAction({ type: "move", dx: 0, dz: -0.6, id: Date.now() })} style={{ padding: "4px 8px", borderRadius: "8px", border: "none", background: "#334155", color: "#fff", fontSize: "11px" }}>⬆️ أمام</button>
            <button onClick={() => onFurnitureAction({ type: "move", dx: 0, dz: 0.6, id: Date.now() })} style={{ padding: "4px 8px", borderRadius: "8px", border: "none", background: "#334155", color: "#fff", fontSize: "11px" }}>⬇️ خلف</button>
            <button onClick={() => onFurnitureAction({ type: "move", dx: -0.6, dz: 0, id: Date.now() })} style={{ padding: "4px 8px", borderRadius: "8px", border: "none", background: "#334155", color: "#fff", fontSize: "11px" }}>➡️ يمين</button>
            <button onClick={() => onFurnitureAction({ type: "move", dx: 0.6, dz: 0, id: Date.now() })} style={{ padding: "4px 8px", borderRadius: "8px", border: "none", background: "#334155", color: "#fff", fontSize: "11px" }}>⬅️ يسار</button>
            <button onClick={() => onFurnitureAction({ type: "rotate", id: Date.now() })} style={{ padding: "4px 8px", borderRadius: "8px", border: "none", background: "#7c3aed", color: "#fff", fontSize: "11px" }}>🔄 تدوير</button>
            <button onClick={() => onFurnitureAction({ type: "delete", id: Date.now() })} style={{ padding: "4px 8px", borderRadius: "8px", border: "none", background: "#ef4444", color: "#fff", fontSize: "11px" }}>🗑️ حذف</button>
          </div>
        </div>
      )}
    </>
  );
}