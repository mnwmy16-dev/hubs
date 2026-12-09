import React, { useState, useEffect } from "react";

const SvgIcon = ({ id, size = 26, glow = true }) => {
  const st = glow ? { filter: "drop-shadow(0 0 8px #e879f9)" } : {};
  const stroke = "#f5d0fe";
  if (id === "chars") return <svg style={st} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
  if (id === "clothes") return <svg style={st} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" /></svg>;
  if (id === "face") return <svg style={st} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>;
  if (id === "shoes") return <svg style={st} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9"><path d="M2 18h20v2H2z" /><path d="M4 18v-5l5-2 3-4h4l2 5 4 2v4" /></svg>;
  return <svg style={st} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9"><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" /></svg>;
};

const GemSvg = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#d946ef" stroke="#f5d0fe" strokeWidth="1.5"><polygon points="6 3 18 3 22 9 12 21 2 9" /></svg>
);

const CoinSvg = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#eab308" stroke="#fef08a" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /></svg>
);

const BASE_ITEMS = [
  { id: "ch1", tab: "chars", name: "شخصية النخبة", price: 950, cur: "gems", color: "#38bdf8", gender: "male" },
  { id: "ch2", tab: "chars", name: "فيلورا الملكية", price: 1200, cur: "gems", color: "#ec4899", gender: "female" },
  { id: "ch3", tab: "chars", name: "فارس السايبر", price: 2400, cur: "coins", color: "#6366f1", gender: "male" },
  { id: "ch4", tab: "chars", name: "أميرة النجوم", price: 890, cur: "gems", color: "#f472b6", gender: "female" },
  { id: "c1", tab: "clothes", name: "سترة السايبر", price: 550, cur: "coins", color: "#9333ea" },
  { id: "c2", tab: "clothes", name: "بدلة المجرة", price: 320, cur: "gems", color: "#3b82f6" },
  { id: "c3", tab: "clothes", name: "معطف النخبة", price: 780, cur: "coins", color: "#0f766e" },
  { id: "c4", tab: "clothes", name: "درع الفجر", price: 640, cur: "gems", color: "#eab308" },
  { id: "f1", tab: "face", name: "توهج النيون", price: 280, cur: "coins", color: "#fbcfe8" },
  { id: "f2", tab: "face", name: "عيون الكريستال", price: 210, cur: "gems", color: "#7dd3fc" },
  { id: "f3", tab: "face", name: "بريق القمر", price: 350, cur: "coins", color: "#e2e8f0" },
  { id: "f4", tab: "face", name: "هالة الشمس", price: 420, cur: "gems", color: "#fde047" },
  { id: "s1", tab: "shoes", name: "حذاء النيون", price: 450, cur: "gems", color: "#38bdf8" },
  { id: "s2", tab: "shoes", name: "سنيكرز ملكي", price: 390, cur: "gems", color: "#c084fc" },
  { id: "s3", tab: "shoes", name: "بوت الليل", price: 520, cur: "gems", color: "#6366f1" },
  { id: "s4", tab: "shoes", name: "حذاء السرعة", price: 480, cur: "gems", color: "#f472b6" },
  { id: "a1", tab: "acc", name: "تاج الهولوغرام", price: 850, cur: "gems", color: "#38bdf8" },
  { id: "a2", tab: "acc", name: "نظارات السايبر", price: 499, cur: "gems", color: "#ec4899" },
  { id: "a3", tab: "acc", name: "هالة البنفسج", price: 650, cur: "gems", color: "#c084fc" },
  { id: "a4", tab: "acc", name: "أجنحة النور", price: 420, cur: "gems", color: "#eab308" },
];
export default function VipShopModal({ onClose, onApplyLook }) {
  const [tab, setTab] = useState(() => window._vShopTab || "shoes");
  const [gems, setGems] = useState(() => Number(localStorage.getItem("veloura_gems") || 6759));
  const [coins, setCoins] = useState(() => Number(localStorage.getItem("veloura_coins") || 14700));
  const [owned, setOwned] = useState(() => {
    try { return JSON.parse(localStorage.getItem("veloura_owned_items") || '["ch1"]'); } catch { return ["ch1"]; }
  });
  const [equipped, setEquipped] = useState(() => {
    try { return JSON.parse(localStorage.getItem("veloura_equipped_items") || '{"chars":"ch1"}'); } catch { return { chars: "ch1" }; }
  });
  const [customItems, setCustomItems] = useState([]);
  const [selId, setSelId] = useState("s1");
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("veloura_custom_shop") || "[]");
      setCustomItems(raw.map((it) => ({
        id: String(it.id),
        tab: ["chars", "face", "shoes", "acc"].includes(it.kind) ? it.kind : "clothes",
        name: it.name,
        price: Number(it.price || 150),
        cur: it.cur || "gems",
        color: "#e879f9",
        img: it.img || "",
      })));
    } catch {}
  }, []);

  const allItems = [...customItems, ...BASE_ITEMS];
  const list = allItems.filter((x) => x.tab === tab);
  const active = list.find((x) => x.id === selId) || list[0];
  const notify = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };

  const handleSelect = (item) => {
    setSelId(item.id);
    if (onApplyLook) onApplyLook({ color: item.color, gender: item.gender });
  };

  const handleBuyOrEquip = () => {
    if (!active) return;
    const isOwned = owned.includes(active.id);
    if (!isOwned) {
      if (active.cur === "gems") {
        if (gems < active.price) return notify("رصيد الماس غير كافٍ!");
        const ng = gems - active.price; setGems(ng); localStorage.setItem("veloura_gems", String(ng));
        window.dispatchEvent(new Event("veloura_gems_updated"));
      } else {
        if (coins < active.price) return notify("رصيد العملات غير كافٍ!");
        const nc = coins - active.price; setCoins(nc); localStorage.setItem("veloura_coins", String(nc));
        window.dispatchEvent(new Event("veloura_coins_updated"));
      }
      const no = [...owned, active.id]; setOwned(no); localStorage.setItem("veloura_owned_items", JSON.stringify(no));
      notify(`تم شراء ${active.name} بنجاح!`);
    } else {
      notify(`تم تجهيز ${active.name}`);
    }
    const ne = { ...equipped, [active.tab]: active.id }; setEquipped(ne); localStorage.setItem("veloura_equipped_items", JSON.stringify(ne));
    if (onApplyLook) onApplyLook({ color: active.color, gender: active.gender });
  };

  const tabs = [
    { id: "chars", label: "الشخصيات" },
    { id: "clothes", label: "الملابس" },
    { id: "face", label: "الملامح" },
    { id: "shoes", label: "الأحذية" },
    { id: "acc", label: "الإكسسوارات" },
  ];

  const isOwned = active ? owned.includes(active.id) : false;
  const isEq = active ? equipped[active.tab] === active.id : false;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 10000, background: "linear-gradient(180deg, rgba(16,6,34,0.12) 0%, rgba(16,6,34,0.08) 38%, rgba(16,6,34,0.94) 47%, rgba(12,4,26,0.99) 100%)", display: "flex", flexDirection: "column", justifyContent: "space-between", direction: "rtl", fontFamily: "sans-serif" }}>
      {toast && <div style={{ position: "fixed", top: "68px", left: "50%", transform: "translateX(-50%)", zIndex: 20000, padding: "8px 18px", borderRadius: "20px", background: "linear-gradient(90deg, #6b21a8, #c026d3)", border: "1px solid #f5d0fe", color: "#fff", fontSize: "12px", fontWeight: "bold" }}>{toast}</div>}

      <div style={{ height: "47%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "14px 16px 10px", pointerEvents: "none" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "4px 6px 4px 10px", borderRadius: "20px", background: "rgba(32,14,62,0.85)", border: "1px solid rgba(232,121,249,0.5)", boxShadow: "0 0 12px rgba(217,70,239,0.3)" }}>
              <span style={{ width: "17px", height: "17px", borderRadius: "50%", background: "#c026d3", color: "#fff", fontSize: "12px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>+</span>
              <span style={{ fontSize: "12px", fontWeight: "900", color: "#fff" }}>{gems}</span>
              <GemSvg size={13} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "4px 6px 4px 10px", borderRadius: "20px", background: "rgba(32,14,62,0.85)", border: "1px solid rgba(250,204,21,0.5)", boxShadow: "0 0 12px rgba(234,179,8,0.25)" }}>
              <span style={{ width: "17px", height: "17px", borderRadius: "50%", background: "#eab308", color: "#1a0b2e", fontSize: "12px", fontWeight: "900", display: "flex", alignItems: "center", justifyContent: "center" }}>+</span>
              <span style={{ fontSize: "12px", fontWeight: "900", color: "#fff" }}>{coins}</span>
              <CoinSvg size={13} />
            </div>
          </div>

          <div style={{ padding: "6px 22px", borderRadius: "20px", background: "rgba(34,14,64,0.88)", border: "1.5px solid rgba(232,121,249,0.6)", boxShadow: "0 0 16px rgba(217,70,239,0.4)", color: "#fff", fontSize: "13px", fontWeight: "900" }}>
            <span style={{display:"inline-flex",alignItems:"center",gap:"6px"}}><SvgIcon id={tab} size={15} glow={true} /><span>{active?.name || "حذاء النيون"}</span></span>
          </div>

          <button type="button" onClick={onClose} style={{ pointerEvents: "auto", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(34,14,64,0.88)", border: "1.5px solid rgba(232,121,249,0.55)", boxShadow: "0 0 14px rgba(217,70,239,0.35)", color: "#fff", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <button type="button" onClick={handleBuyOrEquip} style={{ pointerEvents: "auto", padding: "9px 28px", borderRadius: "24px", background: isOwned ? "linear-gradient(90deg, #059669, #10b981)" : "linear-gradient(90deg, #7e22ce, #c026d3, #7e22ce)", border: "1.5px solid #f5d0fe", boxShadow: "0 0 22px rgba(217,70,239,0.7)", color: "#fff", fontSize: "14px", fontWeight: "900", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
            {isEq ? <span>مُجهّز حالياً ✓</span> : isOwned ? <span>تجهيز {active?.name}</span> : <><span>{active?.name}</span><span>•</span><span>{active?.price}</span>{active?.cur === "gems" ? <GemSvg size={14} /> : <CoinSvg size={14} />}</>}
          </button>
        </div>
      </div>

      <div style={{ height: "53%", margin: "0 10px 10px", borderRadius: "26px", background: "linear-gradient(180deg, rgba(46,16,96,0.94), rgba(20,8,42,0.98))", border: "1.5px solid #d946ef", boxShadow: "0 0 28px rgba(217,70,239,0.45), inset 0 0 18px rgba(192,132,252,0.2)", padding: "12px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <SvgIcon id="acc" size={20} glow={true} />
            <span style={{ fontSize: "17px", fontWeight: "900", color: "#fff", textShadow: "0 0 10px #e879f9" }}>متجر VIP</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", padding: "3px 10px", borderRadius: "14px", background: "rgba(18,7,38,0.75)", border: "1px solid rgba(250,204,21,0.35)", fontSize: "11px", fontWeight: "bold", color: "#fff" }}>
              <CoinSvg size={12} /> {coins}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", padding: "3px 10px", borderRadius: "14px", background: "rgba(18,7,38,0.75)", border: "1px solid rgba(232,121,249,0.4)", fontSize: "11px", fontWeight: "bold", color: "#fff" }}>
              <GemSvg size={12} /> {gems}
            </span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "4px", marginBottom: "10px" }}>
          {tabs.map((t) => {
            const act = tab === t.id;
            return (
              <button key={t.id} type="button" onClick={() => setTab(t.id)} style={{ padding: "6px 2px", borderRadius: "12px", border: act ? "1.5px solid #f5d0fe" : "1px solid transparent", background: act ? "linear-gradient(135deg, rgba(168,85,247,0.55), rgba(217,70,239,0.45))" : "rgba(18,7,38,0.45)", boxShadow: act ? "0 0 14px rgba(232,121,249,0.65)" : "none", color: "#fff", fontSize: "10px", fontWeight: act ? "900" : "bold", cursor: "pointer" }}>
                {t.label}
              </button>
            );
          })}
        </div>
        <div style={{ flex: 1, overflowY: "auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "9px" }}>
          {list.map((item) => {
            const isSel = active?.id === item.id;
            const isOwn = owned.includes(item.id);
            return (
              <div key={item.id} onClick={() => handleSelect(item)} style={{ position: "relative", borderRadius: "18px", padding: "10px 8px", background: isSel ? "linear-gradient(180deg, rgba(112,26,117,0.65), rgba(46,16,101,0.9))" : "linear-gradient(180deg, rgba(46,16,101,0.55), rgba(22,9,48,0.88))", border: isSel ? "2px solid #f5d0fe" : "1px solid rgba(216,180,254,0.28)", boxShadow: isSel ? "0 0 18px rgba(232,121,249,0.65), inset 0 0 12px rgba(232,121,249,0.3)" : "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", cursor: "pointer" }}>
                {isSel && <span style={{position:"absolute",top:"7px",right:"7px",width:"18px",height:"18px",borderRadius:"50%",background:"rgba(232,121,249,0.25)",border:"1.5px solid #f5d0fe",color:"#fff",fontSize:"11px",fontWeight:"900",display:"flex",alignItems:"center",justifyContent:"center"}}>✓</span>}
                {isOwn && <span style={{ position: "absolute", top: "6px", left: "7px", fontSize: "9px", padding: "1px 6px", borderRadius: "6px", background: "rgba(16,185,129,0.25)", border: "1px solid #34d399", color: "#6ee7b7", fontWeight: "bold" }}>مملوك</span>}
                {item.img ? (
                  <img src={item.img} alt={item.name} style={{ width: "48px", height: "48px", borderRadius: "12px", objectFit: "cover", border: "1px solid rgba(255,255,255,0.3)" }} />
                ) : (
                  <div style={{ width: "50px", height: "46px", borderRadius: "14px", background: `radial-gradient(circle, ${item.color}44, rgba(18,7,38,0.85))`, border: "1px solid rgba(216,180,254,0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <SvgIcon id={item.tab} size={24} glow={true} />
                  </div>
                )}
                <div style={{ fontSize: "12px", fontWeight: "900", color: "#fff", textAlign: "center" }}>{item.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: "900", color: item.cur === "gems" ? "#f5d0fe" : "#fde047" }}>
                  {item.cur === "gems" ? <GemSvg size={12} /> : <CoinSvg size={12} />}
                  <span>{item.price}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
