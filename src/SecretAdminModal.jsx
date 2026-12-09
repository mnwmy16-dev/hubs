import React, { useState } from "react";

export default function SecretAdminModal({ pinOpen, onClosePin }) {
  const [pin, setPin] = useState("");
  const [err, setErr] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [section, setSection] = useState("home");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("100");
  const [subType, setSubType] = useState("vip");
  const [pic, setPic] = useState("");
  const [glbFile, setGlbFile] = useState(null);
  const [targetId, setTargetId] = useState("");
  const [chargeAmt, setChargeAmt] = useState("500");
    const pushAppNotif = (type, title, desc) => {
    try {
      const prev = JSON.parse(localStorage.getItem("veloura_notifications") || "[]");
      const next = [{ id: "n_" + Date.now(), type, title, desc, time: "الآن", unread: true }, ...(Array.isArray(prev) ? prev : [])];
      localStorage.setItem("veloura_notifications", JSON.stringify(next.slice(0, 30)));
      window.dispatchEvent(new Event("veloura_notif_updated"));
    } catch {}
  };
  const [vPrice, setVPrice] = useState(() => localStorage.getItem("veloura_verify_price") || "200");
  const [vTargetId, setVTargetId] = useState("849201");
  const [statusMsg, setStatusMsg] = useState("");
  const [gifts, setGifts] = useState(() => { try { return JSON.parse(localStorage.getItem("veloura_custom_gifts") || "[]"); } catch { return []; } });
  const [shopItems, setShopItems] = useState(() => { try { return JSON.parse(localStorage.getItem("veloura_custom_shop") || "[]"); } catch { return []; } });
  const [logs, setLogs] = useState(() => { try { return JSON.parse(localStorage.getItem("veloura_charge_logs") || "[]"); } catch { return []; } });

  if (!pinOpen && !unlocked) return null;
  const resetForm = (sec) => { setName(""); setPrice("100"); setPic(""); if (section === "chars") pushAppNotif("char", "شخصية جديدة في المتجر!", String("")); else if (section === "store" || section === "clothes" || section === "items") pushAppNotif("clothes", "تشكيلة ألبسة جديدة!", String("")); else if (section === "gifts") pushAppNotif("offer", "هدية جديدة متاحة الآن!", String("")); setStatusMsg(""); setSection(sec); };
  const checkPin = () => { if (pin.trim() === "14231423") { setPin(""); setErr(false); onClosePin(); setUnlocked(true); setSection("home"); } else { setErr(true); } };

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        const s = Math.min(140 / img.width, 140 / img.height, 1);
        c.width = img.width * s; c.height = img.height * s;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        setPic(c.toDataURL("image/png"));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };
  const saveGift = () => {
    if (!name.trim()) return;
    const item = { id: "custom_" + Date.now(), name: name.trim(), price: Math.max(0, Number(price) || 0), category: subType, image: pic, color: subType === "vip" ? "#facc15" : subType === "special" ? "#e879f9" : "#38bdf8", isCustom: true };
    const next = [item, ...gifts];
    setGifts(next); localStorage.setItem("veloura_custom_gifts", JSON.stringify(next));
    setName(""); setPic(""); setGlbFile(null); if (section === "chars") pushAppNotif("char", "شخصية جديدة في المتجر!", String("تمت إضافة الهدية بنجاح ✓")); else if (section === "store" || section === "clothes" || section === "items") pushAppNotif("clothes", "تشكيلة ألبسة جديدة!", String("تمت إضافة الهدية بنجاح ✓")); else if (section === "gifts") pushAppNotif("offer", "هدية جديدة متاحة الآن!", String("تمت إضافة الهدية بنجاح ✓")); setStatusMsg("تمت إضافة الهدية بنجاح ✓");
  };

  const saveGlbToDB = (id, file) => new Promise((res) => {
    const req = indexedDB.open("veloura_models_db", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("models");
    req.onsuccess = () => {
      const tx = req.result.transaction("models", "readwrite");
      tx.objectStore("models").put(file, id);
      tx.oncomplete = () => res(true);
    };
  });
  const saveShopEntry = async (kind) => {
    if (!name.trim()) return;
    const newId = "shop_" + Date.now();
    if (kind === "character" && glbFile) { await saveGlbToDB(newId, glbFile); }
    const entry = { id: newId, name: name.trim(), price: Math.max(0, Number(price) || 0), kind, subType, pic, hasGlb: !!glbFile, color: kind === "character" ? "#f472b6" : "#c084fc" };
    const next = [entry, ...shopItems];
    setShopItems(next); localStorage.setItem("veloura_custom_shop", JSON.stringify(next));
    setName(""); setPic(""); if (section === "chars") pushAppNotif("char", "شخصية جديدة في المتجر!", String(kind === "character" ? "تمت إضافة الشخصية للمتجر ✓" : "تمت إضافة العنصر للمتجر ✓")); else if (section === "store" || section === "clothes" || section === "items") pushAppNotif("clothes", "تشكيلة ألبسة جديدة!", String(kind === "character" ? "تمت إضافة الشخصية للمتجر ✓" : "تمت إضافة العنصر للمتجر ✓")); else if (section === "gifts") pushAppNotif("offer", "هدية جديدة متاحة الآن!", String(kind === "character" ? "تمت إضافة الشخصية للمتجر ✓" : "تمت إضافة العنصر للمتجر ✓")); setStatusMsg(kind === "character" ? "تمت إضافة الشخصية للمتجر ✓" : "تمت إضافة العنصر للمتجر ✓");
  };

  const sendCharge = () => {
    const cleanId = targetId.trim();
    const amt = Math.max(1, Number(chargeAmt) || 0);
    if (!cleanId) return;
    if (cleanId === "849201") {
      localStorage.setItem("veloura_gems", String(Number(localStorage.getItem("veloura_gems") ?? 2500) + amt));
      localStorage.setItem("veloura_coins", String(Number(localStorage.getItem("veloura_coins") ?? 1500) + amt));
    }
    const next = [{ id: Date.now(), targetId: cleanId, amt, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }, ...logs];
    setLogs(next); localStorage.setItem("veloura_charge_logs", JSON.stringify(next));
    setTargetId(""); if (section === "chars") pushAppNotif("char", "شخصية جديدة في المتجر!", String(`تم شحن ${amt} جوهرة للـ ID: ${cleanId} ✓`)); else if (section === "store" || section === "clothes" || section === "items") pushAppNotif("clothes", "تشكيلة ألبسة جديدة!", String(`تم شحن ${amt} جوهرة للـ ID: ${cleanId} ✓`)); else if (section === "gifts") pushAppNotif("offer", "هدية جديدة متاحة الآن!", String(`تم شحن ${amt} جوهرة للـ ID: ${cleanId} ✓`)); setStatusMsg(`تم شحن ${amt} جوهرة للـ ID: ${cleanId} ✓`);
  };

  const overlay = { position: "fixed", inset: 0, background: "rgba(10, 4, 22, 0.82)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, direction: "rtl", padding: "16px" };
  const card = { width: "100%", maxWidth: "350px", maxHeight: "85vh", overflowY: "auto", borderRadius: "22px", padding: "18px", background: "linear-gradient(160deg, rgba(54, 23, 87, 0.96), rgba(16, 6, 30, 0.98))", border: "1.5px solid #facc15", boxShadow: "0 0 32px rgba(250, 204, 21, 0.3)", color: "#fff", display: "flex", flexDirection: "column", gap: "11px" };
  const inp = { width: "100%", padding: "10px 12px", borderRadius: "12px", border: "1px solid rgba(196, 181, 253, 0.4)", background: "rgba(255, 255, 255, 0.08)", color: "#fff", fontSize: "13px", outline: "none", boxSizing: "border-box" };
  const tile = (border) => ({ padding: "14px 8px", borderRadius: "16px", border: `1px solid ${border}`, background: "rgba(255,255,255,0.07)", color: "#fff", fontWeight: "bold", fontSize: "13px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" });
  return (
    <div style={overlay} onClick={(e) => e.stopPropagation()}>
      {!unlocked ? (
        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#facc15", fontWeight: "bold", fontSize: "15px" }}>رمز الوصول السري</span>
            <button onClick={(e) => { e.stopPropagation(); setPin(""); setErr(false); setUnlocked(false); onClosePin(); }} style={{ background: "none", border: "none", color: "#fff", fontSize: "17px", cursor: "pointer" }}>✕</button>
          </div>
          <input type="password" inputMode="numeric" placeholder="أدخل الرمز السري..." value={pin} onChange={(e) => { setPin(e.target.value); setErr(false); }} style={inp} />
          {err && <span style={{ color: "#fb7185", fontSize: "12px" }}>الرمز السري غير صحيح!</span>}
          <button onClick={checkPin} style={{ padding: "10px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg, #9333ea, #db2777)", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>دخول لوحة التحكم</button>
        </div>
      ) : (
        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "#facc15", fontWeight: "bold", fontSize: "15px" }}>لوحة تحكم المطور الشاملة</span>
            <button onClick={(e) => { e.stopPropagation(); setUnlocked(false); onClosePin(); }} style={{ background: "none", border: "none", color: "#fff", fontSize: "17px", cursor: "pointer" }}>✕</button>
          </div>
          {section !== "home" && <button onClick={() => resetForm("home")} style={{ alignSelf: "flex-start", background: "rgba(255,255,255,0.1)", border: "none", color: "#e9d5ff", padding: "5px 12px", borderRadius: "10px", fontSize: "12px", cursor: "pointer" }}>→ رجوع للقائمة الرئيسية</button>}
          {statusMsg && <div style={{ padding: "8px", borderRadius: "10px", background: "rgba(52, 211, 153, 0.2)", border: "1px solid #34d399", color: "#6ee7b7", fontSize: "12px", textAlign: "center" }}>{statusMsg}</div>}
          {section === "home" && (<button type="button" onClick={() => resetForm("verify")} style={{ width: "100%", padding: "12px", marginBottom: "10px", borderRadius: "14px", border: "1px solid #38bdf8", background: "rgba(56,189,248,0.14)", color: "#7dd3fc", fontWeight: "bold", fontSize: "13.5px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}><span>سعر التوثيق VIP</span><span style={{ fontSize: "11px", color: "#bae6fd" }}>{localStorage.getItem("veloura_verify_price") || 200} جوهرة</span></button>)}
            {section === "home" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button style={tile("#facc15")} onClick={() => resetForm("gifts")}><span style={{ color: "#fef08a" }}>إدارة الهدايا</span><span style={{ fontSize: "11px", color: "#cbd5e1", fontWeight: "normal" }}>إضافة وحذف هدايا</span></button>
              <button style={tile("#38bdf8")} onClick={() => resetForm("charge")}><span style={{ color: "#7dd3fc" }}>شحن للاعبين</span><span style={{ fontSize: "11px", color: "#cbd5e1", fontWeight: "normal" }}>شحن عبر ID اللاعب</span></button>
              <button style={tile("#c084fc")} onClick={() => resetForm("shop")}><span style={{ color: "#e9d5ff" }}>المتجر (شعر/ملابس)</span><span style={{ fontSize: "11px", color: "#cbd5e1", fontWeight: "normal" }}>إضافة شعر وصورته</span></button>
              <button style={tile("#f472b6")} onClick={() => resetForm("chars")}><span style={{ color: "#fbcfe8" }}>الشخصيات</span><span style={{ fontSize: "11px", color: "#cbd5e1", fontWeight: "normal" }}>إضافة شخصية للمتجر</span></button>
            </div>
          )}
          {section === "verify" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ fontSize: "12px", color: "#7dd3fc" }}>السعر الحالي للتوثيق: {localStorage.getItem("veloura_verify_price") || 200} جوهرة</div>
                <input type="number" placeholder="اكتب سعر التوثيق بالجواهر..." value={vPrice} onChange={(e) => setVPrice(e.target.value)} style={inp} />
                <button type="button" onClick={() => { const val = Math.max(0, Number(vPrice) || 0); localStorage.setItem("veloura_verify_price", String(val)); pushAppNotif("offer", "تحديث عرض التوثيق VIP", "أصبح سعر التوثيق الرسمي الآن " + val + " ماس فقط!"); if (section === "chars") pushAppNotif("char", "شخصية جديدة في المتجر!", String("تم تحديث سعر التوثيق إلى: " + val + " جوهرة")); else if (section === "store" || section === "clothes" || section === "items") pushAppNotif("clothes", "تشكيلة ألبسة جديدة!", String("تم تحديث سعر التوثيق إلى: " + val + " جوهرة")); else if (section === "gifts") pushAppNotif("offer", "هدية جديدة متاحة الآن!", String("تم تحديث سعر التوثيق إلى: " + val + " جوهرة")); setStatusMsg("تم تحديث سعر التوثيق إلى: " + val + " جوهرة"); }} style={{ padding: "10px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg, #0284c7, #7c3aed)", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>حفظ سعر التوثيق</button>
                <div style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
                  <input type="text" placeholder="رقم ID اللاعب..." value={vTargetId} onChange={(e) => setVTargetId(e.target.value)} style={{ ...inp, flex: 1 }} />
                  <button type="button" onClick={() => { if (vTargetId.trim() === "849201") { localStorage.setItem("veloura_verified_until", String(Date.now() + 30 * 86400000)); window.dispatchEvent(new Event("veloura_rooms_updated")); } if (section === "chars") pushAppNotif("char", "شخصية جديدة في المتجر!", String("تم منح التوثيق للاعب: " + vTargetId)); else if (section === "store" || section === "clothes" || section === "items") pushAppNotif("clothes", "تشكيلة ألبسة جديدة!", String("تم منح التوثيق للاعب: " + vTargetId)); else if (section === "gifts") pushAppNotif("offer", "هدية جديدة متاحة الآن!", String("تم منح التوثيق للاعب: " + vTargetId)); setStatusMsg("تم منح التوثيق للاعب: " + vTargetId); }} style={{ padding: "0 12px", borderRadius: "12px", border: "none", background: "#059669", color: "#fff", fontSize: "12px", fontWeight: "bold", cursor: "pointer" }}>توثيق ID</button>
                </div>
                <button type="button" onClick={() => { localStorage.removeItem("veloura_verified_until"); window.dispatchEvent(new Event("veloura_rooms_updated")); if (section === "chars") pushAppNotif("char", "شخصية جديدة في المتجر!", String("تم إلغاء توثيق حسابك للتجربة")); else if (section === "store" || section === "clothes" || section === "items") pushAppNotif("clothes", "تشكيلة ألبسة جديدة!", String("تم إلغاء توثيق حسابك للتجربة")); else if (section === "gifts") pushAppNotif("offer", "هدية جديدة متاحة الآن!", String("تم إلغاء توثيق حسابك للتجربة")); setStatusMsg("تم إلغاء توثيق حسابك للتجربة"); }} style={{ padding: "9px", borderRadius: "12px", border: "1px solid rgba(248,113,113,0.45)", background: "rgba(239,68,68,0.18)", color: "#fca5a5", fontSize: "12px", fontWeight: "bold", cursor: "pointer" }}>إلغاء التوثيق الحالي</button>
              </div>
            )}
            {section === "charge" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              <input inputMode="numeric" placeholder="أدخل ID اللاعب (مثال: 849201)" value={targetId} onChange={(e) => setTargetId(e.target.value)} style={inp} />
              <input type="number" placeholder="كمية الجواهر للشحن" value={chargeAmt} onChange={(e) => setChargeAmt(e.target.value)} style={inp} />
              <button onClick={sendCharge} style={{ padding: "10px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg, #0284c7, #6366f1)", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>إرسال الشحن للاعب</button>
              {logs.map((l) => <div key={l.id} style={{ fontSize: "11px", background: "rgba(255,255,255,0.06)", padding: "5px 8px", borderRadius: "8px" }}>ID: {l.targetId} — +{l.amt} جوهرة ({l.time})</div>)}
            </div>
          )}
          {section === "gifts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <input placeholder="اسم الهدية" value={name} onChange={(e) => setName(e.target.value)} style={inp} />
              <input type="number" placeholder="السعر بالجواهر" value={price} onChange={(e) => setPrice(e.target.value)} style={inp} />
              <select value={subType} onChange={(e) => setSubType(e.target.value)} style={{ ...inp, background: "#1e0b36" }}><option value="normal">قائمة الهدايا العادية</option><option value="vip">قائمة هدايا VIP</option><option value="special">قائمة الهدايا الخاصة / الأخرى</option></select>
              <label style={{ ...inp, display: "flex", justifyContent: "space-between", cursor: "pointer" }}><span>{pic ? "تم اختيار صورة الهدية ✓" : "اختر صورة الهدية"}</span><input type="file" accept="image/*" onChange={onFile} style={{ display: "none" }} /></label>
              {section === "chars" && (
                <label style={{ ...inp, display: "flex", justifyContent: "space-between", cursor: "pointer", borderColor: "#f472b6" }}>
                  <span>{glbFile ? "تم إرفاق ملف 3D (" + glbFile.name + ") ✓" : "اختر ملف الشخصية 3D (.glb)"}</span>
                  <input type="file" accept=".glb,.gltf,model/gltf-binary" onChange={(e) => setGlbFile(e.target.files?.[0] || null)} style={{ display: "none" }} />
                </label>
              )}
              {pic && <img src={pic} alt="" style={{ width: "48px", height: "48px", objectFit: "contain", alignSelf: "center" }} />}
              <button onClick={saveGift} style={{ padding: "10px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg, #9333ea, #db2777)", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>حفظ في الهدايا</button>
              {gifts.map((g) => <div key={g.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.06)", padding: "5px 8px", borderRadius: "8px" }}><span style={{ fontSize: "12px" }}>{g.name} ({g.price})</span><button onClick={() => { const n = gifts.filter((x) => x.id !== g.id); setGifts(n); localStorage.setItem("veloura_custom_gifts", JSON.stringify(n)); }} style={{ background: "rgba(244,63,94,0.3)", border: "none", color: "#fda4af", borderRadius: "6px", padding: "2px 7px", fontSize: "11px" }}>حذف</button></div>)}
            </div>
          )}
          {(section === "shop" || section === "chars") && (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <input placeholder={section === "chars" ? "اسم الشخصية الجديدة" : "اسم الشعر أو الطقم"} value={name} onChange={(e) => setName(e.target.value)} style={inp} />
              <input type="number" placeholder="السعر في المتجر" value={price} onChange={(e) => setPrice(e.target.value)} style={inp} />
              {section === "shop" && <select value={subType} onChange={(e) => setSubType(e.target.value)} style={{ ...inp, background: "#1e0b36" }}><option value="hair">قسم الشعر</option><option value="clothes">قسم الملابس</option><option value="accessories">قسم الإكسسوارات</option></select>}
              <label style={{ ...inp, display: "flex", justifyContent: "space-between", cursor: "pointer" }}><span>{pic ? "تم اختيار الصورة ✓" : section === "chars" ? "اختر صورة الشخصية" : "اختر صورة الشعر / العنصر"}</span><input type="file" accept="image/*" onChange={onFile} style={{ display: "none" }} /></label>
              {pic && <img src={pic} alt="" style={{ width: "54px", height: "54px", objectFit: "contain", alignSelf: "center", borderRadius: "10px" }} />}
              <button onClick={() => saveShopEntry(section === "chars" ? "character" : "item")} style={{ padding: "10px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg, #9333ea, #db2777)", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>إضافة إلى المتجر</button>
              {shopItems.filter((x) => (section === "chars" ? x.kind === "character" : x.kind !== "character")).map((it) => <div key={it.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.06)", padding: "5px 8px", borderRadius: "8px" }}><div style={{ display: "flex", alignItems: "center", gap: "6px" }}>{it.pic && <img src={it.pic} alt="" style={{ width: "24px", height: "24px", borderRadius: "6px" }} />}<span style={{ fontSize: "12px" }}>{it.name} ({it.price})</span></div><button onClick={() => { const n = shopItems.filter((x) => x.id !== it.id); setShopItems(n); localStorage.setItem("veloura_custom_shop", JSON.stringify(n)); }} style={{ background: "rgba(244,63,94,0.3)", border: "none", color: "#fda4af", borderRadius: "6px", padding: "2px 7px", fontSize: "11px" }}>حذف</button></div>)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
