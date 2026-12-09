import React, { useState } from "react";

export default function PlayerProfileModal({ player, onClose }) {
  if (!player) return null;
  const [friends, setFriends] = useState(() => { try { return JSON.parse(localStorage.getItem("veloura_friends_ids") || "[]"); } catch { return []; } });
  const [following, setFollowing] = useState(() => { try { return JSON.parse(localStorage.getItem("veloura_following_ids") || "[]"); } catch { return []; } });
  const [reportMode, setReportMode] = useState(false);
  const [reason, setReason] = useState("إزعاج أو سبام");
  const [giftOpen, setGiftOpen] = useState(false);
  const [toast, setToast] = useState("");

  const notify = (m) => { setToast(m); setTimeout(() => setToast(""), 2300); };
  const isFriend = friends.some((f) => f.id === player.id);
  const isFollowing = following.some((f) => f.id === player.id);

  const toggleFriend = () => {
    const next = isFriend ? friends.filter((f) => f.id !== player.id) : [{ id: player.id, name: player.name }, ...friends];
    setFriends(next); localStorage.setItem("veloura_friends_ids", JSON.stringify(next));
    window.dispatchEvent(new Event("veloura_shop_updated"));
    notify(isFriend ? "تمت الإزالة من الأصدقاء" : "تمت إضافة " + player.name + " كصديق ✓");
  };

  const toggleFollow = () => {
    const next = isFollowing ? following.filter((f) => f.id !== player.id) : [{ id: player.id, name: player.name }, ...following];
    setFollowing(next); localStorage.setItem("veloura_following_ids", JSON.stringify(next));
    window.dispatchEvent(new Event("veloura_shop_updated"));
    notify(isFollowing ? "تم إلغاء المتابعة" : "أنت تتابع " + player.name + " الآن ✓");
  };

  const sendReport = () => {
    const prev = JSON.parse(localStorage.getItem("veloura_reports") || "[]");
    localStorage.setItem("veloura_reports", JSON.stringify([{ id: "rep_" + Date.now(), reporterId: "849201", targetId: player.id, reason, note: "من الملف الشخصي", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }, ...prev]));
    window.dispatchEvent(new Event("veloura_shop_updated")); setReportMode(false); notify("تم إرسال البلاغ للإدارة ✓");
  };

  const sendQuickGift = (gName, cost) => {
    const curGems = Number(localStorage.getItem("veloura_gems") || 450);
    if (curGems < cost) { notify("رصيد الجواهر غير كافٍ"); return; }
    localStorage.setItem("veloura_gems", String(curGems - cost));
    window.dispatchEvent(new Event("veloura_shop_updated")); setGiftOpen(false); notify("تم إرسال " + gName + " ✓");
  };

  const followersCount = (player.id === "849201" ? 128 : 24) + (isFollowing ? 1 : 0);
  const friendsCount = (player.id === "849201" ? friends.length : 12) + (isFriend && player.id !== "849201" ? 1 : 0);

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 10060, background: "rgba(10, 4, 22, 0.84)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", direction: "rtl", fontFamily: "sans-serif" }}>
      {toast && (
        <div style={{ position: "fixed", top: "20px", left: "50%", transform: "translateX(-50%)", zIndex: 10070, background: "rgba(30, 12, 56, 0.96)", border: "1px solid #e879f9", borderRadius: "20px", padding: "8px 18px", color: "#f5d0fe", fontSize: "12px", fontWeight: "bold", boxShadow: "0 0 20px rgba(217,70,239,0.45)" }}>
          {toast}
        </div>
      )}

      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: "365px", borderRadius: "26px", padding: "18px", background: "linear-gradient(155deg, rgba(56, 23, 98, 0.94), rgba(18, 7, 36, 0.98))", border: "1.5px solid rgba(216, 180, 254, 0.45)", boxShadow: "0 16px 44px rgba(0,0,0,0.65), 0 0 28px rgba(168,85,247,0.32)", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
        <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button type="button" onClick={() => setReportMode(!reportMode)} style={{ padding: "6px 12px", borderRadius: "12px", background: "rgba(244, 63, 94, 0.16)", border: "1px solid rgba(251, 113, 133, 0.55)", color: "#fda4af", fontSize: "11.5px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fb7185" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <span>الإبلاغ</span>
          </button>
          <button type="button" onClick={onClose} style={{ width: "34px", height: "34px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", fontSize: "18px", cursor: "pointer" }}>×</button>
        </div>

        <div style={{ width: "96px", height: "96px", borderRadius: "50%", padding: "4px", background: "linear-gradient(135deg, #e879f9, #7e22ce)", boxShadow: "0 0 24px rgba(217, 70, 239, 0.55)" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle at 50% 35%, #3b1764, #140726)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#f0abfc" strokeWidth="1.7"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "18px", fontWeight: "900" }}>
            <span>{player.name}</span>
            {(player.id === "849201" && Number(localStorage.getItem("veloura_verified_until") || 0) > Date.now()) && (<svg width="16" height="16" viewBox="0 0 24 24" fill="#38bdf8"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10" fill="none" stroke="#fff" strokeWidth="2.2"/></svg>)}
          </div>
          <div onClick={() => { navigator.clipboard?.writeText(String(player.id)); notify("تم نسخ ID: " + player.id); }} style={{ padding: "4px 14px", borderRadius: "14px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(216,180,254,0.28)", fontSize: "12px", color: "#e9d5ff", cursor: "pointer" }}>
            ID: {player.id}
          </div>
          {(player.id === "849201" && Number(localStorage.getItem("veloura_verified_until") || 0) > Date.now()) ? (
            <div style={{ padding: "4px 15px", borderRadius: "16px", background: "rgba(234,179,8,0.22)", border: "1px solid rgba(250,204,21,0.55)", color: "#fde047", fontSize: "11px", fontWeight: "bold" }}>
              مستخدم مميز
            </div>
          ) : (
            <div style={{ padding: "4px 14px", borderRadius: "14px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(216,180,254,0.25)", color: "#c4b5fd", fontSize: "11px" }}>
              عضو Veloura
            </div>
          )}
        </div>

        <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <div style={{ padding: "11px 8px", borderRadius: "16px", background: "rgba(35, 14, 66, 0.8)", border: "1px solid rgba(216,180,254,0.28)", textAlign: "center" }}>
            <div style={{ fontSize: "17px", fontWeight: "900" }}>{friendsCount}</div>
            <div style={{ fontSize: "11px", color: "#c4b5fd" }}>الأصدقاء</div>
          </div>
          <div style={{ padding: "11px 8px", borderRadius: "16px", background: "rgba(35, 14, 66, 0.8)", border: "1px solid rgba(216,180,254,0.28)", textAlign: "center" }}>
            <div style={{ fontSize: "17px", fontWeight: "900" }}>{followersCount}</div>
            <div style={{ fontSize: "11px", color: "#c4b5fd" }}>المتابعون</div>
          </div>
        </div>

        {reportMode && (
          <div style={{ width: "100%", padding: "10px", borderRadius: "14px", background: "rgba(244,63,94,0.12)", border: "1px solid rgba(251,113,133,0.4)", display: "flex", gap: "6px" }}>
            <select value={reason} onChange={(e) => setReason(e.target.value)} style={{ flex: 1, padding: "7px", borderRadius: "10px", background: "#1e0b36", color: "#fff", border: "1px solid rgba(251,113,133,0.4)", fontSize: "11.5px" }}>
              <option value="إزعاج أو سبام">إزعاج أو سبام</option>
              <option value="محتوى غير لائق">محتوى غير لائق</option>
              <option value="انتحال شخصية">انتحال شخصية</option>
            </select>
            <button type="button" onClick={sendReport} style={{ padding: "7px 12px", borderRadius: "10px", border: "none", background: "#e11d48", color: "#fff", fontSize: "11.5px", fontWeight: "bold", cursor: "pointer" }}>إرسال</button>
          </div>
        )}
        {giftOpen && (
          <div style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px", padding: "8px", borderRadius: "14px", background: "rgba(250,204,21,0.1)", border: "1px solid rgba(250,204,21,0.35)" }}>
            <button type="button" onClick={() => sendQuickGift("تاج ملكي", 100)} style={{ padding: "7px 4px", borderRadius: "10px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(250,204,21,0.4)", color: "#fde047", fontSize: "10.5px", fontWeight: "bold", cursor: "pointer" }}>تاج (100)</button>
            <button type="button" onClick={() => sendQuickGift("قلب نيون", 50)} style={{ padding: "7px 4px", borderRadius: "10px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(232,121,249,0.4)", color: "#f0abfc", fontSize: "10.5px", fontWeight: "bold", cursor: "pointer" }}>قلب (50)</button>
            <button type="button" onClick={() => sendQuickGift("سيارة VIP", 300)} style={{ padding: "7px 4px", borderRadius: "10px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(56,189,248,0.4)", color: "#7dd3fc", fontSize: "10.5px", fontWeight: "bold", cursor: "pointer" }}>سيارة (300)</button>
          </div>
        )}
        <div style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
          <button type="button" onClick={toggleFriend} style={{ padding: "10px 4px", borderRadius: "14px", border: "1px solid rgba(240,171,252,0.55)", background: isFriend ? "rgba(16,185,129,0.28)" : "linear-gradient(135deg, #9333ea, #c026d3)", color: "#fff", fontSize: "11px", fontWeight: "bold", cursor: "pointer" }}>{isFriend ? "صديق ✓" : "+ إضافة صديق"}</button>
          <button type="button" onClick={toggleFollow} style={{ padding: "10px 4px", borderRadius: "14px", border: "1px solid rgba(216,180,254,0.4)", background: isFollowing ? "rgba(168,85,247,0.35)" : "rgba(255,255,255,0.08)", color: "#f3e8ff", fontSize: "11px", fontWeight: "bold", cursor: "pointer" }}>{isFollowing ? "متابَع ✓" : "متابعة"}</button>
          <button type="button" onClick={() => setGiftOpen(!giftOpen)} style={{ padding: "10px 4px", borderRadius: "14px", border: "1px solid rgba(250,204,21,0.55)", background: "linear-gradient(135deg, rgba(217,119,6,0.45), rgba(192,38,211,0.45))", color: "#fde047", fontSize: "11px", fontWeight: "bold", cursor: "pointer" }}>إرسال هدية</button>
        </div>
      </div>
    </div>
  );
}
