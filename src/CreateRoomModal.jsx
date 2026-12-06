import React, { useState } from "react";

const modal = {
  overlay: { position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3000, padding: "20px", direction: "rtl" },
  box: { backgroundColor: "#fff", borderRadius: "20px", width: "100%", maxWidth: "360px", padding: "20px", boxShadow: "0 10px 25px rgba(0,0,0,0.2)", fontFamily: "sans-serif" },
  title: { fontSize: "18px", fontWeight: "bold", color: "#111827", marginBottom: "16px", textAlign: "center" },
  label: { display: "block", fontSize: "13px", fontWeight: "bold", color: "#374151", marginBottom: "6px" },
  input: { width: "100%", padding: "12px", borderRadius: "12px", border: "1px solid #e5e7eb", backgroundColor: "#f9fafb", fontSize: "14px", marginBottom: "14px", boxSizing: "border-box", outline: "none" },
  typesGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "16px" },
  typeCard: (active) => ({
    padding: "10px 6px", borderRadius: "12px", textAlign: "center", cursor: "pointer", fontSize: "13px", fontWeight: "bold",
    border: active ? "2px solid #7c3aed" : "1px solid #e5e7eb",
    backgroundColor: active ? "#f3e8ff" : "#fff",
    color: active ? "#6d28d9" : "#4b5563"
  }),
  imgUpload: { border: "1.5px dashed #cbd5e1", borderRadius: "12px", padding: "12px", textAlign: "center", cursor: "pointer", marginBottom: "16px", color: "#64748b", fontSize: "13px", overflow: "hidden" },
  btnRow: { display: "flex", gap: "10px" },
  createBtn: { flex: 2, padding: "12px", borderRadius: "14px", border: "none", background: "linear-gradient(90deg, #9333ea, #7c3aed)", color: "#fff", fontWeight: "bold", fontSize: "14px", cursor: "pointer" },
  cancelBtn: { flex: 1, padding: "12px", borderRadius: "14px", border: "none", backgroundColor: "#f3f4f6", color: "#4b5563", fontWeight: "bold", fontSize: "14px", cursor: "pointer" }
};
export default function CreateRoomModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [roomType, setRoomType] = useState("cafe");
  const [imagePreview, setImagePreview] = useState(null);

  const roomTypes = [
    { id: "cafe", label: "مقهى", glb: "night_cafe.glb", defaultBg: "linear-gradient(135deg, #1e1b4b, #4c1d95)" },
    { id: "house", label: "بيت", glb: "modern_house.glb", defaultBg: "linear-gradient(135deg, #064e3b, #059669)" },
    { id: "party", label: "حفلات", glb: "party_villa.glb", defaultBg: "linear-gradient(135deg, #311042, #86198f)" }
  ];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = () => {
    if (!name.trim()) return;
    const selected = roomTypes.find((t) => t.id === roomType);
    onCreate({
      id: "room_" + Date.now(),
      title: name.trim(),
      type: roomType,
      typeLabel: selected.label,
      glbModel: selected.glb,
      image: imagePreview,
      bg: selected.defaultBg,
      online: "1 متصل"
    });
    onClose();
  };

  return (
    <div style={modal.overlay}>
      <div style={modal.box}>
        <div style={modal.title}>إنشاء غرفة جديدة</div>
        <label style={modal.label}>اسم الغرفة</label>
        <input style={modal.input} placeholder="مثال: مقهى الأصدقاء..." value={name} onChange={(e) => setName(e.target.value)} />
        <label style={modal.label}>نوع الغرفة</label>
        <div style={modal.typesGrid}>
          {roomTypes.map((t) => (
            <div key={t.id} style={modal.typeCard(roomType === t.id)} onClick={() => setRoomType(t.id)}>{t.label}</div>
          ))}
        </div>
        <label style={modal.label}>صورة الغرفة</label>
        <label style={modal.imgUpload}>
          <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleImageChange} />
          {imagePreview ? <img src={imagePreview} alt="preview" style={{ width: "100%", height: "90px", objectFit: "cover", borderRadius: "8px" }} /> : <span>اضغط لاختيار صورة من هاتفك</span>}
        </label>
        <div style={modal.btnRow}>
          <button style={modal.createBtn} onClick={handleSubmit}>إنشاء ودخول</button>
          <button style={modal.cancelBtn} onClick={onClose}>إلغاء</button>
        </div>
      </div>
    </div>
  );
}
