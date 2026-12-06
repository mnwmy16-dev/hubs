import React, { useState } from "react";

const GiftIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 12 20 22 4 22 4 12" />
    <rect x="2" y="7" width="20" height="5" />
    <line x1="12" y1="22" x2="12" y2="7" />
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
  </svg>
);

const box = {
  giftBtn: {
    position: "fixed", bottom: "146px", right: "26px", width: "48px", height: "48px",
    borderRadius: "50%", backgroundColor: "rgba(255, 255, 255, 0.16)", backdropFilter: "blur(14px)",
    border: "1.5px solid rgba(255, 255, 255, 0.55)", color: "#fff",
    display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 1001
  },
  panel: {
    position: "fixed", bottom: "152px", right: "20px", width: "240px", padding: "10px",
    borderRadius: "16px", backgroundColor: "rgba(255, 255, 255, 0.22)", backdropFilter: "blur(16px)",
    border: "1.5px solid rgba(255, 255, 255, 0.55)", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px", zIndex: 1001
  },
  item: {
    backgroundColor: "rgba(255, 255, 255, 0.18)", border: "1px solid rgba(255, 255, 255, 0.35)",
    borderRadius: "10px", padding: "8px", color: "#fff", textAlign: "center", cursor: "pointer", fontSize: "13px"
  },
  banner: {
    position: "fixed", top: "70px", left: "50%", transform: "translateX(-50%)",
    backgroundColor: "rgba(124, 58, 237, 0.85)", backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.55)", borderRadius: "20px", padding: "8px 18px",
    color: "#fff", fontSize: "14px", fontWeight: "bold", zIndex: 1002
  }
};

export default function WeelifeFeatures({ onSendGift }) {
  const [open, setOpen] = useState(false);
  const [activeGift, setActiveGift] = useState(null);

  const gifts = [
    { id: "rose", name: "وردة", price: "10" },
    { id: "crown", name: "تاج ملكي", price: "100" },
    { id: "car", name: "سيارة", price: "500" },
    { id: "villa", name: "قصر", price: "2000" }
  ];

  const triggerGift = (g) => {
    setOpen(false);
    setActiveGift(g);
    if (onSendGift) onSendGift(g);
    setTimeout(() => setActiveGift(null), 3500);
  };

  return (
    <>
      {activeGift && <div style={box.banner}>تم إرسال هدية {activeGift.name} للغرفة!</div>}
      <button style={box.giftBtn} onClick={() => setOpen(!open)}><GiftIcon /></button>
      {open && (
        <div style={box.panel}>
          {gifts.map((g) => (
            <button key={g.id} style={box.item} onClick={() => triggerGift(g)}>
              <div style={{ fontWeight: "bold" }}>{g.name}</div>
              <div style={{ fontSize: "11px", opacity: 0.9 }}>{g.price} نقطة</div>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
