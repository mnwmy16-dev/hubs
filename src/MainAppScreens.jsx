import AvatarPreview3D from "./AvatarPreview3D";
import React, { useState } from "react";
import CreateRoomModal from "./CreateRoomModal";

const ui = {
  screen: { position: "fixed", inset: 0, backgroundColor: "#f8f9fc", fontFamily: "sans-serif", display: "flex", flexDirection: "column", zIndex: 2000, direction: "rtl" },
  header: { padding: "16px 20px", backgroundColor: "#fff", fontSize: "18px", fontWeight: "bold", color: "#1f2937", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" },
  newRoomBtn: { backgroundColor: "#7c3aed", color: "#fff", border: "none", borderRadius: "20px", padding: "7px 14px", fontSize: "13px", fontWeight: "bold", cursor: "pointer" },
  cardList: { flex: 1, padding: "16px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "14px", paddingBottom: "80px" },
  roomCard: { backgroundColor: "#fff", borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.06)", cursor: "pointer", border: "1px solid #f0f0f5" },
  roomBanner: { height: "130px", backgroundSize: "cover", backgroundPosition: "center", display: "flex", alignItems: "flex-end", padding: "12px", color: "#fff", fontWeight: "bold", fontSize: "16px", textShadow: "0 2px 6px rgba(0,0,0,0.6)" },
  roomInfo: { padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px", color: "#6b7280" },
  navBar: { position: "fixed", bottom: 0, left: 0, right: 0, height: "64px", backgroundColor: "#fff", borderTop: "1px solid #e5e7eb", display: "flex", justifyContent: "space-around", alignItems: "center" },
  navItem: (active) => ({ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", fontSize: "12px", color: active ? "#7c3aed" : "#9ca3af", fontWeight: active ? "bold" : "normal", background: "none", border: "none", cursor: "pointer" }),
  primaryBtn: { width: "100%", padding: "14px", borderRadius: "25px", border: "none", background: "linear-gradient(90deg, #9333ea, #7c3aed)", color: "#fff", fontSize: "16px", fontWeight: "bold", cursor: "pointer", marginTop: "10px" },
  input: { width: "100%", padding: "14px 16px", borderRadius: "14px", border: "1px solid #e5e7eb", backgroundColor: "#f3f4f6", fontSize: "14px", marginBottom: "12px", boxSizing: "border-box", outline: "none" },
  genderBox: { display: "flex", backgroundColor: "#ede9fe", borderRadius: "25px", padding: "4px", gap: "4px" },
  genderBtn: (active) => ({ padding: "8px 22px", borderRadius: "20px", border: "none", backgroundColor: active ? "#7c3aed" : "transparent", color: active ? "#fff" : "#6d28d9", fontWeight: "bold", fontSize: "14px", cursor: "pointer" }),
  profileHeader: { backgroundColor: "#fff", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", alignItems: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.04)" },
  avatarCircle: { width: "86px", height: "86px", borderRadius: "50%", backgroundColor: "#ede9fe", border: "3px solid #7c3aed", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative", cursor: "pointer" },
  statsRow: { display: "flex", justifyContent: "space-around", width: "100%", marginTop: "16px", paddingTop: "14px", borderTop: "1px solid #f3f4f6" },
  statItem: { display: "flex", flexDirection: "column", alignItems: "center", fontSize: "13px", color: "#6b7280" },
  menuList: { backgroundColor: "#fff", borderRadius: "18px", overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.04)" },
  menuRow: { padding: "15px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f3f4f6", fontSize: "14px", color: "#1f2937", cursor: "pointer", backgroundColor: "#fff", width: "100%", border: "none", textAlign: "right" }
};
export default function MainAppScreens({ onJoinRoom }) {
  const [loggedIn, setLoggedIn] = useState(true);
  const [tab, setTab] = useState("rooms");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [gender, setGender] = useState("male");
  const [userName, setUserName] = useState("مستخدم Veloura");
  const [profilePic, setProfilePic] = useState(null);
  const [coins, setCoins] = useState(1500);
  const [rooms, setRooms] = useState([
    { id: "night_cafe", title: "المقهى الليلي", typeLabel: "مقهى", glbModel: "night_cafe.glb", online: "1.2K متصل", bg: "linear-gradient(135deg, #1e1b4b, #4c1d95)" },
    { id: "party_villa", title: "فيلا الحفلات", typeLabel: "حفلات", glbModel: "party_villa.glb", online: "850 متصل", bg: "linear-gradient(135deg, #311042, #86198f)" }
  ]);

  const handleRoomCreated = (newRoom) => {
    setRooms((prev) => [newRoom, ...prev]);
    onJoinRoom(newRoom);
  };

  const handlePicUpload = (e) => {
    const file = e.target.files[0];
    if (file) setProfilePic(URL.createObjectURL(file));
  };

  return (
    <div style={ui.screen}>
      {showCreateModal && <CreateRoomModal onClose={() => setShowCreateModal(false)} onCreate={handleRoomCreated} />}
      <div style={ui.header}>
        <span>{tab === "rooms" ? "الغرف المتاحة" : tab === "avatar" ? "تخصيص شخصيتك" : tab === "chat" ? "الرسائل" : "ملفي"}</span>
        {tab === "rooms" && <button style={ui.newRoomBtn} onClick={() => setShowCreateModal(true)}>+ إنشاء غرفة</button>}
      </div>

      {tab === "rooms" && (
        <div style={ui.cardList}>
          {rooms.map((r) => (
            <div key={r.id} style={ui.roomCard} onClick={() => onJoinRoom(r)}>
              <div style={{ ...ui.roomBanner, background: r.image ? `url(${r.image}) center/cover` : r.bg }}>
                <span>{r.title} ({r.typeLabel})</span>
              </div>
              <div style={ui.roomInfo}>
                <span>{r.online}</span>
                <span style={{ color: "#7c3aed", fontWeight: "bold" }}>دخول الغرفة ◀</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "avatar" && (
        <div style={{ ...ui.cardList, alignItems: "center", justifyContent: "space-between" }}>
          <div style={ui.genderBox}>
            <button style={ui.genderBtn(gender === "male")} onClick={() => setGender("male")}>ذكر</button>
            <button style={ui.genderBtn(gender === "female")} onClick={() => setGender("female")}>أنثى</button>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            {["ملابس", "شعر", "وجه", "حذاء"].map((cat) => (
              <button key={cat} style={{ padding: "8px 14px", borderRadius: "20px", border: "1px solid #ddd", background: "#fff", cursor: "pointer" }}>{cat}</button>
            ))}
          </div>
          <AvatarPreview3D gender={gender} />
          <button style={ui.primaryBtn} onClick={() => setTab("rooms")}>حفظ التعديلات</button>
        </div>
      )}

      {tab === "chat" && (
        <div style={{ ...ui.cardList, alignItems: "center", justifyContent: "center", color: "#6b7280" }}>
          <p>لا توجد رسائل خاصة حالياً</p>
        </div>
      )}

      {tab === "profile" && (
        <div style={ui.cardList}>
          <div style={ui.profileHeader}>
            <label style={ui.avatarCircle}>
              <input type="file" accept="image/*" style={{ display: "none" }} onChange={handlePicUpload} />
              {profilePic ? (
                <img src={profilePic} alt="profile" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>
              )}
            </label>
            <div style={{ fontSize: "12px", color: "#7c3aed", marginTop: "6px" }}>اضغط على الصورة لتغييرها</div>
            <h3 style={{ margin: "8px 0 2px", color: "#111827" }}>{userName}</h3>
            <span style={{ fontSize: "12px", color: "#9ca3af" }}>ID: 849201</span>

            <div style={ui.statsRow}>
              <div style={ui.statItem}><strong style={{ color: "#111827", fontSize: "16px" }}>128</strong><span>الأصدقاء</span></div>
              <div style={ui.statItem}><strong style={{ color: "#111827", fontSize: "16px" }}>450</strong><span>المتابعين</span></div>
              <div style={ui.statItem}><strong style={{ color: "#7c3aed", fontSize: "16px" }}>{coins}</strong><span>العملات</span></div>
            </div>
          </div>

          <div style={ui.menuList}>
            <button style={ui.menuRow} onClick={() => { const n = prompt("أدخل اسمك الجديد:", userName); if (n) setUserName(n); }}>
              <span>تعديل الاسم</span><span style={{ color: "#9ca3af" }}>◀</span>
            </button>
            <button style={ui.menuRow} onClick={() => setTab("avatar")}>
              <span>تعديل الشخصية والملابس</span><span style={{ color: "#9ca3af" }}>◀</span>
            </button>
            <button style={ui.menuRow} onClick={() => setCoins(coins + 500)}>
              <span>شحن العملات (تجريبي +500)</span><span style={{ color: "#7c3aed", fontWeight: "bold" }}>+500</span>
            </button>
            <button style={{ ...ui.menuRow, borderBottom: "none", color: "#ef4444" }} onClick={() => setLoggedIn(false)}>
              <span>تسجيل الخروج</span><span>◀</span>
            </button>
          </div>
        </div>
      )}

      <div style={ui.navBar}>
        <button style={ui.navItem(tab === "rooms")} onClick={() => setTab("rooms")}><span>الغرف</span></button>
        <button style={ui.navItem(tab === "avatar")} onClick={() => setTab("avatar")}><span>الشخصيات</span></button>
        <button style={ui.navItem(tab === "chat")} onClick={() => setTab("chat")}><span>الرسائل</span></button>
        <button style={ui.navItem(tab === "profile")} onClick={() => setTab("profile")}><span>ملفي</span></button>
      </div>
    </div>
  );
}
