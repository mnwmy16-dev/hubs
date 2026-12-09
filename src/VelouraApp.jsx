import React, { useState, useEffect } from "react";
import { ScreenOrientation } from "@capacitor/screen-orientation";
import MainAppScreens from "./MainAppScreens";
import RoomControls from "./RoomControls";
import WeelifeFeatures from "./WeelifeFeatures";
import World3DScene from "./World3DScene";
import RoomOwnerSystem from "./RoomOwnerSystem";

export default function VelouraApp() {
  const [currentRoom, setCurrentRoom] = useState(null);
  const [isLoadingRoom, setIsLoadingRoom] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [messages, setMessages] = useState([{ sender: "النظام", text: (() => { try { const wm = JSON.parse(localStorage.getItem("veloura_room_welcomes") || "{}"); return room?.welcomeMsg || wm[room?.id] || wm[room?.name] || "أهلاً بك في الغرفة!"; } catch { return "أهلاً بك في الغرفة!"; } })() }]);
  const [nearChair, setNearChair] = useState(null);
  const [actionEvent, setActionEvent] = useState(null);
  const [furnitureEvent, setFurnitureEvent] = useState(null);
  const [settings, setSettings] = useState({ volume: 80, sensitivity: 5, runSensitivity: 5, quality: "high" });

  const handleJoinRoom = async (room) => {
    setIsLoadingRoom(true);
    const pName = localStorage.getItem("veloura_name") || "لاعب Veloura";
    const isVip = localStorage.getItem("veloura_vip_verified") === "true" || Number(localStorage.getItem("veloura_verified_until") || 0) > Date.now();
    const ownerWelcome = (() => { try { const wm = JSON.parse(localStorage.getItem("veloura_room_welcomes") || "{}"); return room?.welcomeMsg || wm[room?.id] || wm[room?.name] || (room?.name === "مقهى ليلي" ? "أهلاً بكم في مقهى ليلي VIP، نتمنى لكم وقتاً ممتعاً!" : ""); } catch { return ""; } })();
    const baseMsgs = isVip
      ? [{ sender: "VIP", playerName: pName, isVipJoin: true }, { sender: "النظام", text: "أهلاً بك في الغرفة!" }]
      : [{ sender: "النظام", text: `انضم ${pName} إلى الغرفة!` }, { sender: "النظام", text: "أهلاً بك في الغرفة!" }];
    if (ownerWelcome) baseMsgs.push({ sender: room?.ownerName || "صاحب الغرفة", text: ownerWelcome });
    setMessages(baseMsgs);
    setLoadProgress(15); setTimeout(() => { setLoadProgress(100); setIsLoadingRoom(false); }, 2500);
    setCurrentRoom(room);

    try {
      await ScreenOrientation.lock({ orientation: "landscape" });
    } catch (e) {}

    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    if (window.screen && window.screen.orientation && window.screen.orientation.lock) {
      window.screen.orientation.lock("landscape").catch(() => {});
    }
  };

  useEffect(() => {
    if (!isLoadingRoom) return;
    const timer = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 92) return 92;
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [isLoadingRoom]);

  const handleSceneLoaded = (val) => {
    if (val >= 100) {
      setLoadProgress(100);
      setTimeout(() => {
        setIsLoadingRoom(false);
      }, 450);
    }
  };

  const triggerAction = (type) => {
    setActionEvent({ type, id: Date.now() });
  };

  if (false) {
    return <MainAppScreens onJoinRoom={handleJoinRoom} />;
  }

  return (
    <>{!currentRoom && <div style={{ position: "fixed", inset: 0, zIndex: 99999 }}><MainAppScreens onJoinRoom={handleJoinRoom} /></div>}{!currentRoom && <div style={{ position: "fixed", inset: 0, zIndex: 99999 }}><MainAppScreens onJoinRoom={handleJoinRoom} /></div>}
      <World3DScene
        roomType={currentRoom?.type || "cafe"}
        gender="male"
        actionEvent={actionEvent}
        onNearChairChange={setNearChair}
        onLoadProgress={handleSceneLoaded}
        furnitureEvent={furnitureEvent}
        settings={settings}
      />

      {isLoadingRoom && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          background: "radial-gradient(circle at center, #241046 0%, #0d061c 65%, #05020a 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontFamily: "sans-serif"
        }}>
          <style>{`
            @keyframes velouraFloat {
              0%, 100% { transform: translateY(0px) scale(1); text-shadow: 0 0 20px #00f3ff, 0 0 40px #9d4edd; }
              50% { transform: translateY(-6px) scale(1.04); text-shadow: 0 0 30px #00f3ff, 0 0 60px #c77dff; }
            }
            @keyframes barShimmer {
              0% { background-position: 0% 50%; }
              100% { background-position: 200% 50%; }
            }
          `}</style>

          <div style={{
            fontSize: "48px",
            fontWeight: "900",
            letterSpacing: "4px",
            color: "#e0fbfc",
            marginBottom: "8px",
            animation: "velouraFloat 2.2s ease-in-out infinite"
          }}>
            Veloura
          </div>

          <div style={{
            fontSize: "15px",
            color: "#a8dadc",
            marginBottom: "28px",
            letterSpacing: "1px"
          }}>
            جاري تجهيز الغرفة والدخول... {loadProgress}%
          </div>

          <div style={{
            width: "62%",
            maxWidth: "460px",
            height: "24px",
            borderRadius: "20px",
            border: "2px solid #00f3ff",
            padding: "3px",
            background: "rgba(0, 243, 255, 0.08)",
            boxShadow: "0 0 20px rgba(0, 243, 255, 0.35), inset 0 0 10px rgba(0, 243, 255, 0.2)"
          }}>
            <div style={{
              width: `${loadProgress}%`,
              height: "100%",
              borderRadius: "16px",
              background: "linear-gradient(90deg, #00f3ff, #48cae4, #b5179e, #00f3ff)",
              backgroundSize: "200% 100%",
              animation: "barShimmer 1.5s linear infinite",
              transition: "width 0.25s ease-out",
              boxShadow: "0 0 14px #00f3ff"
            }} />
          </div>
        </div>
      )}

      {!isLoadingRoom && (
        <>
          <RoomOwnerSystem room={currentRoom} onUpdateRoomName={(t) => setCurrentRoom(p => ({...p, title: t}))} onFurnitureAction={(e) => setFurnitureEvent(e)} onLeaveRoom={async () => { try { await ScreenOrientation.lock({ orientation: "portrait" }); } catch(e){} setCurrentRoom(null); }} />
          {currentRoom && (<>
      {currentRoom && (<>
      <RoomControls
            nearChair={nearChair}
            onSit={() => triggerAction("sit")}
            onAnim={(animId) => triggerAction(animId)}
            onJump={() => triggerAction("jump")}
            onPunch={() => triggerAction("punch")}
            onPush={() => triggerAction("push")}
            messages={messages}
            onSend={(txt) => setMessages((prev) => [...prev, { sender: "أنت", text: txt }])}
            settings={settings}
            onUpdateSettings={setSettings}
          />
          <WeelifeFeatures
            onSendGift={(g) => setMessages((prev) => [...prev, { sender: "أنت", text: `أرسل هدية ${g.name}` }])}
          />
        </>
      )}
    </>)}
</>)}
</>
  );
}
