import ProfileScreen from "./ProfileScreen";
import AvatarCustomizer from "./AvatarCustomizer";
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
  const [gender, setGender] = useState(() => localStorage.getItem("veloura_gender") || "male");
  const [userName, setUserName] = useState("مستخدم Veloura");
  const [profilePic, setProfilePic] = useState(null);
  const [coins, setCoins] = useState(1500);
  const [rooms, setRooms] = useState([{ id: "beach", title: "البيت الشاطئي الاستوائي 🏖️", typeLabel: "شاطئ", glbModel: "beach_house.glb", online: "2.4K متواجد", bg: "linear-gradient(135deg, #0284c7, #06b6d4)" }, 
    { id: "night_cafe", title: "المقهى الليلي", typeLabel: "مقهى", glbModel: "night_cafe.glb", online: "1.2K متصل", bg: "linear-gradient(135deg, #1e1b4b, #4c1d95)" },
    { id: "party_villa", image: "/villa_thumb.jpg", image: "/villa_thumb.jpg", title: "فيلا الحفلات", typeLabel: "حفلات", glbModel: "party_villa.glb", online: "850 متصل", bg: "linear-gradient(135deg, #311042, #86198f)" }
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
      {tab !== "profile" && (<div style={ui.header}>
        <span>{tab === "rooms" ? "الغرف المتاحة" : tab === "avatar" ? "تخصيص شخصيتك" : tab === "chat" ? "الرسائل" : "ملفي"}</span>
        {tab === "rooms" && <button style={ui.newRoomBtn} onClick={() => setShowCreateModal(true)}>+ إنشاء غرفة</button>}
      </div>)}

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
          <AvatarCustomizer
            initialGender={gender}
            onClose={() => setTab("rooms")}
            onConfirm={(data) => {
              setGender(data.gender);
              localStorage.setItem("veloura_gender", data.gender);
              setTab("rooms");
            }}
          />
        )}

        {tab === "chat" && (
        <div style={{ ...ui.cardList, alignItems: "center", justifyContent: "center", color: "#6b7280" }}>
          <p>لا توجد رسائل خاصة حالياً</p>
        </div>
      )}

      {tab === "profile" && (
        <ProfileScreen username={userName} setUsername={setUserName} pic={profilePic} setPic={setProfilePic} coins={coins} setCoins={setCoins} onEditAvatar={() => setTab("avatar")} onLogout={() => setLoggedIn(false)} />
      )}

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, height: "68px", background: "rgba(22, 9, 43, 0.92)", backdropFilter: "blur(14px)", borderTop: "1px solid rgba(216, 180, 254, 0.25)", display: "flex", justifyContent: "space-around", alignItems: "center", zIndex: 50, boxShadow: "0 -6px 24px rgba(0,0,0,0.5)", direction: "rtl" }}>
        {[
          { id: "rooms", label: "الغرف", d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" },
          { id: "avatar", label: "الشخصيات", d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" },
          { id: "chat", label: "الرسائل", d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" },
          { id: "profile", label: "ملفي", d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" },
        ].map((t) => {
          const active = tab === t.id;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ background: active ? "rgba(168,85,247,0.22)" : "transparent", border: active ? "1px solid rgba(216,180,254,0.35)" : "1px solid transparent", borderRadius: "14px", padding: "6px 14px", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px", color: active ? "#f0abfc" : "#94a3b8", cursor: "pointer", transition: "all 0.2s" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={active ? "#e879f9" : "#94a3b8"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={active ? { filter: "drop-shadow(0 0 6px #e879f9)" } : {}}><path d={t.d} /></svg>
              <span style={{ fontSize: "11px", fontWeight: active ? "bold" : "normal" }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
