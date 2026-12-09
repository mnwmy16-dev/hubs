import React, { useState } from "react";

const GiftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 7C12 7 12 3.5 9.2 3.5C7.4 3.5 6.5 4.8 6.5 5.8C6.5 6.8 7.5 7 9.2 7H12ZM12 7C12 7 12 3.5 14.8 3.5C16.6 3.5 17.5 4.8 17.5 5.8C17.5 6.8 16.5 7 14.8 7H12Z" />
    <rect x="3.5" y="7" width="17" height="4" rx="1.5" />
    <path d="M5 11V18.5C5 19.6046 5.89543 20.5 7 20.5H17C18.1046 20.5 19 19.6046 19 18.5V11" />
    <path d="M12 7V20.5" />
  </svg>
);

const GemIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" style={{ filter: "drop-shadow(0 0 5px #38bdf8)" }}>
    <polygon points="6 3 18 3 22 9 12 21 2 9 6 3" />
    <line x1="2" y1="9" x2="22" y2="9" />
  </svg>
);

const GiftVisual = ({ gift, size = 30 }) => {
  if (gift.image) {
    return (
      <img
        src={gift.image}
        alt={gift.name}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          borderRadius: size > 40 ? "18px" : "8px",
          filter: `drop-shadow(0 0 ${size > 40 ? "18px" : "6px"} ${gift.color || "#e879f9"})`
        }}
      />
    );
  }
  const color = gift.color || "#e879f9";
  const glow = { filter: `drop-shadow(0 0 7px ${color})` };
  const icons = {
    rose: <><path d="M12 21V11M12 15C9 15 7 13 7 11M12 13C15 13 17 11 17 9" strokeLinecap="round" /><path d="M12 11C15.5 11 17 8.5 17 6C17 4 15 3 12 5C9 3 7 4 7 6C7 8.5 8.5 11 12 11Z" /></>,
    heart: <path d="M12 20.5C12 20.5 3.5 14.5 3.5 8.5C3.5 5.8 5.6 3.8 8.2 3.8C9.9 3.8 11.4 4.7 12 6C12.6 4.7 14.1 3.8 15.8 3.8C18.4 3.8 20.5 5.8 20.5 8.5C20.5 14.5 12 20.5 12 20.5Z" />,
    coffee: <><path d="M4 9H16V15C16 17.8 13.8 20 11 20H9C6.2 20 4 17.8 4 15V9Z" /><path d="M16 10H18.5C19.9 10 21 11.1 21 12.5C21 13.9 19.9 15 18.5 15H16" /><path d="M8 4V6M12 4V6" strokeLinecap="round" /></>,
    ring: <><circle cx="12" cy="14" r="6.5" /><polygon points="9 4 15 4 17 7 12 10 7 7 9 4" /></>,
    crown: <path d="M3 18H21L19 7L14.5 12L12 5L9.5 12L5 7L3 18Z" strokeLinejoin="round" />,
    fireworks: <><path d="M12 3V7M12 17V21M3 12H7M17 12H21M5.6 5.6L8.5 8.5M15.5 15.5L18.4 18.4M18.4 5.6L15.5 8.5M8.5 15.5L5.6 18.4" strokeLinecap="round" /><circle cx="12" cy="12" r="2.5" /></>,
    car: <><path d="M3 13L5.5 7H18.5L21 13V18H18.5V16H5.5V18H3V13Z" strokeLinejoin="round" /><circle cx="7" cy="13.5" r="1.2" /><circle cx="17" cy="13.5" r="1.2" /></>,
    rocket: <><path d="M12 3C15.5 6 17 10.5 16 15H8C7 10.5 8.5 6 12 3Z" /><path d="M8 13L4.5 16.5L8 16M16 13L19.5 16.5L16 16M10 18L12 21L14 18" strokeLinejoin="round" /></>,
    yacht: <><path d="M3 16H21L18.5 20H5.5L3 16Z" strokeLinejoin="round" /><path d="M6 16L10 8H16L18 16" strokeLinejoin="round" /></>,
    villa: <><path d="M3 11L12 4L21 11V20H3V11Z" strokeLinejoin="round" /><path d="M9.5 20V14H14.5V20" /></>,
    dragon: <path d="M12 3L16 8L21 7L17 13L20 19L12 16L4 19L7 13L3 7L8 8L12 3Z" strokeLinejoin="round" />,
    diamond: <><polygon points="6 3 18 3 22 9 12 21 2 9 6 3" /><line x1="2" y1="9" x2="22" y2="9" /></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" style={glow}>{icons[gift.id] || icons.diamond}</svg>;
};

const DEFAULT_GIFTS = [
  { id: "rose", name: "وردة جوري", price: 10, color: "#fb7185", category: "normal" },
  { id: "heart", name: "قلب متوهج", price: 25, color: "#f43f5e", category: "normal" },
  { id: "balloon", name: "بالون نيون", price: 35, color: "#38bdf8", category: "normal" },
  { id: "coffee", name: "قهوة مسائية", price: 50, color: "#f59e0b", category: "normal" },
  { id: "star", name: "نجمة لامعة", price: 75, color: "#fde047", category: "normal" },
  { id: "perfume", name: "عطر ملكي", price: 90, color: "#e879f9", category: "normal" },
  { id: "ring", name: "خاتم ألماس", price: 120, color: "#38bdf8", category: "vip" },
  { id: "crown", name: "تاج ملكي", price: 200, color: "#facc15", category: "vip" },
  { id: "planet", name: "كوكب زحل", price: 280, color: "#a78bfa", category: "vip" },
  { id: "fireworks", name: "ألعاب نارية", price: 350, color: "#c084fc", category: "special" },
  { id: "car", name: "سيارة فاخرة", price: 500, color: "#22d3ee", category: "vip" },
  { id: "rocket", name: "صاروخ فضائي", price: 800, color: "#fb923c", category: "special" },
  { id: "jet", name: "طائرة خاصة", price: 1000, color: "#60a5fa", category: "vip" },
  { id: "yacht", name: "يخت ذهبي", price: 1200, color: "#34d399", category: "vip" },
  { id: "villa", name: "قصر ملكي", price: 2000, color: "#e879f9", category: "vip" },
  { id: "palace", name: "قلعة السحاب", price: 3000, color: "#f472b6", category: "vip" },
  { id: "diamond", name: "ألماسة نادرة", price: 4000, color: "#38bdf8", category: "vip" },
  { id: "dragon", name: "تنين أسطوري", price: 5500, color: "#fa72b6", category: "special" },
  { id: "phoenix", name: "طائر الفينيق", price: 7500, color: "#fb7185", category: "special" },
  { id: "galaxy", name: "مجرة الكون", price: 9999, color: "#c084fc", category: "special" },
];
const box = {
  giftBtn: { position: "fixed", bottom: "185px", right: "24px", width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "rgba(255, 255, 255, 0.14)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", border: "1.5px solid rgba(255, 255, 255, 0.35)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 1001 },
  panel: { position: "fixed", bottom: "72px", right: "84px", width: "315px", maxHeight: "265px", padding: "12px", borderRadius: "20px", background: "linear-gradient(160deg, rgba(54, 23, 87, 0.92), rgba(16, 6, 30, 0.96))", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", border: "1.5px solid rgba(196, 181, 253, 0.45)", boxShadow: "0 12px 35px rgba(10, 4, 20, 0.8)", zIndex: 1001, display: "flex", flexDirection: "column", gap: "8px", direction: "rtl" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: "6px", borderBottom: "1px solid rgba(196, 181, 253, 0.2)" },
  balanceBadge: { display: "flex", alignItems: "center", gap: "5px", padding: "3px 10px", borderRadius: "999px", background: "rgba(56, 189, 248, 0.15)", border: "1px solid rgba(56, 189, 248, 0.45)", color: "#e0f2fe", fontSize: "12px", fontWeight: "bold" },
  tabs: { display: "flex", gap: "5px" },
  tab: (active) => ({ flex: 1, padding: "4px 0", borderRadius: "10px", fontSize: "11px", fontWeight: "bold", cursor: "pointer", border: active ? "1px solid #d8b4fe" : "1px solid rgba(255,255,255,0.12)", background: active ? "rgba(168, 85, 247, 0.35)" : "rgba(255,255,255,0.06)", color: active ? "#fff" : "#cbd5e1" }),
  grid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "7px", overflowY: "auto", paddingRight: "2px" },
  item: { background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(196, 181, 253, 0.28)", borderRadius: "14px", padding: "7px 4px", color: "#ffffff", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", cursor: "pointer" },
  banner: { position: "fixed", top: "42%", left: "50%", transform: "translate(-50%, -50%)", pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 1002 },
  input: { width: "100%", padding: "7px 10px", borderRadius: "10px", border: "1px solid rgba(196,181,253,0.4)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "12px", outline: "none", boxSizing: "border-box" }
};

export default function MeolifeFeatures({ onSendGift }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("all");
  const [qty, setQty] = useState(1);
  const [activeGift, setActiveGift] = useState(null);
  const [gems, setGems] = useState(() => Number(localStorage.getItem("veloura_gems") ?? 2500));
  const [customGifts, setCustomGifts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("veloura_custom_gifts") || "[]"); } catch { return []; }
  });
  const [tapCount, setTapCount] = useState(0);
  const [pinModal, setPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);
  const [secretPanel, setSecretPanel] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("100");
  const [newCategory, setNewCategory] = useState("vip");
  const [newImage, setNewImage] = useState("");

  const handleSecretTap = () => {
    const next = tapCount + 1;
    if (next >= 10) { setTapCount(0); setOpen(false); setPinInput(""); setPinError(false); setPinModal(true); }
    else { setTapCount(next); setTimeout(() => setTapCount(0), 3000); }
  };

  const verifyPin = () => {
    if (pinInput.trim() === "14231423") { setPinModal(false); setSecretPanel(true); setShowAddForm(false); }
    else { setPinError(true); }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(140 / img.width, 140 / img.height, 1);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        setNewImage(canvas.toDataURL("image/png"));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };
  const saveNewGift = () => {
    if (!newName.trim()) return;
    const giftObj = { id: "custom_" + Date.now(), name: newName.trim(), price: Math.max(0, Number(newPrice) || 0), category: newCategory, image: newImage, color: newCategory === "vip" ? "#facc15" : newCategory === "special" ? "#e879f9" : "#38bdf8", isCustom: true };
    const updated = [giftObj, ...customGifts];
    setCustomGifts(updated);
    localStorage.setItem("veloura_custom_gifts", JSON.stringify(updated));
    setNewName(""); setNewPrice("100"); setNewImage(""); setShowAddForm(false);
  };

  const deleteCustomGift = (id) => {
    const updated = customGifts.filter((g) => g.id !== id);
    setCustomGifts(updated);
    localStorage.setItem("veloura_custom_gifts", JSON.stringify(updated));
  };

  const allGifts = [...customGifts, ...DEFAULT_GIFTS];
  const filteredGifts = tab === "all" ? allGifts : allGifts.filter((g) => g.category === tab);

    const triggerGift = (g) => {
    const totalCost = g.price * qty;
    if (gems < totalCost) { setActiveGift({ name: "رصيد الجواهر غير كافٍ", isError: true }); setTimeout(() => setActiveGift(null), 2200); return; }
    const next = gems - totalCost;
    setGems(next); localStorage.setItem("veloura_gems", String(next));
    window.dispatchEvent(new Event("veloura_gems_updated"));
    const sentItem = { ...g, qty, totalCost };
    setOpen(false); setActiveGift(sentItem);
    if (onSendGift) onSendGift(sentItem);
    setTimeout(() => setActiveGift(null), 3200);
  };

  return (
    <>
      <style>{`@keyframes velouraGiftPop { 0% { transform: scale(0.2) translateY(30px); opacity: 0; } 70% { transform: scale(1.15) translateY(-5px); opacity: 1; } 100% { transform: scale(1) translateY(0); opacity: 1; } }`}</style>
      {activeGift && <div style={box.banner}>{activeGift.isError ? <div style={{ background: "rgba(244, 63, 94, 0.88)", padding: "8px 18px", borderRadius: "999px", color: "#fff", fontSize: "13px", fontWeight: "bold" }}>{activeGift.name} {activeGift.qty > 1 ? `×${activeGift.qty}` : ""}</div> : <div style={{ animation: "velouraGiftPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)" }}><GiftVisual gift={activeGift} size={95} /></div>}</div>}
      <button style={box.giftBtn} onClick={() => { setOpen(!open); setPinModal(false); setSecretPanel(false); }} aria-label="الهدايا"><GiftIcon /></button>
      {open && (
        <div style={box.panel}>
          <div style={box.header}>
            <span onClick={handleSecretTap} style={{ color: "#f3e8ff", fontWeight: "bold", fontSize: "14px", cursor: "pointer", userSelect: "none" }}>صندوق الهدايا</span>
            <div style={box.balanceBadge}><GemIcon size={13} /><span>{gems.toLocaleString()}</span></div>
          </div>
          <div style={box.tabs}>
            <button style={box.tab(tab === "all")} onClick={() => setTab("all")}>الكل</button>
            <button style={box.tab(tab === "normal")} onClick={() => setTab("normal")}>عادية</button>
            <button style={box.tab(tab === "vip")} onClick={() => setTab("vip")}>VIP</button>
            <button style={box.tab(tab === "special")} onClick={() => setTab("special")}>خاصة</button>
          </div>
          <div style={box.grid}>
            {filteredGifts.map((g) => (
              <button key={g.id} style={box.item} onClick={() => triggerGift(g)}>
                <GiftVisual gift={g} size={30} />
                <div style={{ fontWeight: "bold", fontSize: "11px", color: "#f8fafc" }}>{g.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: "3px", fontSize: "11px", color: "#bae6fd" }}><GemIcon size={11} /><span>{g.price * qty}</span></div>
              </button>
            ))}
          </div>
        </div>
      )}
      {pinModal && (
        <div style={{ ...box.panel, width: "260px", border: "1.5px solid #facc15" }}>
          <div style={box.header}><span style={{ color: "#facc15", fontWeight: "bold", fontSize: "13px" }}>أدخل الرمز السري</span><button onClick={() => setPinModal(false)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer" }}>✕</button></div>
          <input type="password" inputMode="numeric" placeholder="الرمز السري..." value={pinInput} onChange={(e) => { setPinInput(e.target.value); setPinError(false); }} style={box.input} />
          {pinError && <span style={{ color: "#fb7185", fontSize: "11px" }}>الرمز غير صحيح!</span>}
          <button onClick={verifyPin} style={{ ...box.item, background: "linear-gradient(90deg, #9333ea, #db2777)", border: "none", padding: "8px", fontWeight: "bold", fontSize: "12px" }}>دخول</button>
        </div>
      )}
      {secretPanel && (
        <div style={{ ...box.panel, width: "310px", maxHeight: "330px", border: "1.5px solid #facc15", boxShadow: "0 0 28px rgba(250, 204, 21, 0.35)" }}>
          <div style={box.header}><span style={{ color: "#facc15", fontWeight: "bold", fontSize: "13px" }}>القائمة السرية للإدارة</span><button onClick={() => setSecretPanel(false)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer" }}>✕</button></div>
          {!showAddForm ? (
            <>
              <div style={{ display: "flex", gap: "6px" }}>
                <button onClick={() => setShowAddForm(true)} style={{ ...box.item, flex: 1, background: "rgba(250, 204, 21, 0.18)", borderColor: "#facc15", padding: "9px 4px" }}><span style={{ fontSize: "12px", color: "#fef08a", fontWeight: "bold" }}>+ إضافة هدية</span></button>
                <button onClick={() => { const n = gems + 10000; setGems(n); localStorage.setItem("veloura_gems", String(n)); }} style={{ ...box.item, flex: 1, borderColor: "#38bdf8", padding: "9px 4px" }}><span style={{ fontSize: "12px", color: "#38bdf8", fontWeight: "bold" }}>+10,000 جوهرة</span></button>
              </div>
              {customGifts.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "5px", overflowY: "auto", maxHeight: "150px", marginTop: "4px" }}>
                  <span style={{ fontSize: "11px", color: "#e9d5ff" }}>الهدايا المضافة ({customGifts.length}):</span>
                  {customGifts.map((cg) => (
                    <div key={cg.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.06)", padding: "5px 8px", borderRadius: "10px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><GiftVisual gift={cg} size={22} /><span style={{ fontSize: "11px", color: "#fff" }}>{cg.name}</span></div>
                      <button onClick={() => deleteCustomGift(cg.id)} style={{ background: "rgba(244,63,94,0.25)", border: "none", color: "#fda4af", borderRadius: "6px", padding: "2px 6px", fontSize: "11px", cursor: "pointer" }}>حذف</button>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
              <input placeholder="اسم الهدية" value={newName} onChange={(e) => setNewName(e.target.value)} style={box.input} />
              <input type="number" placeholder="السعر بالجواهر" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} style={box.input} />
              <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} style={{ ...box.input, background: "#1e0b36" }}>
                <option value="normal">قائمة الهدايا العادية</option>
                <option value="vip">قائمة هدايا VIP</option>
                <option value="special">قائمة الهدايا الخاصة / الأخرى</option>
              </select>
              <label style={{ ...box.input, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
                <span>{newImage ? "تم اختيار الصورة ✓" : "اختر صورة الهدية من الجهاز"}</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
              </label>
              <div style={{ display: "flex", gap: "6px" }}>
                <button onClick={saveNewGift} style={{ ...box.item, flex: 1, background: "linear-gradient(90deg, #9333ea, #db2777)", border: "none", fontWeight: "bold", fontSize: "12px" }}>حفظ الهدية</button>
                <button onClick={() => setShowAddForm(false)} style={{ ...box.item, flex: 1, fontSize: "12px" }}>إلغاء</button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
