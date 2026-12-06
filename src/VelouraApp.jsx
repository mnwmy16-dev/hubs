import React, { useState } from "react";
import MainAppScreens from "./MainAppScreens";
import RoomControls from "./RoomControls";
import WeelifeFeatures from "./WeelifeFeatures";
import World3DScene from "./World3DScene";

export default function VelouraApp() {
  const [currentRoom, setCurrentRoom] = useState(null);
  const [messages, setMessages] = useState([{ sender: "النظام", text: "أهلاً بك في الغرفة!" }]);
  const [nearChair, setNearChair] = useState(null);
  const [actionEvent, setActionEvent] = useState(null);
  const [settings, setSettings] = useState({ volume: 80, sensitivity: 5, runSensitivity: 5, quality: "high" });

  const handleJoinRoom = (room) => {
    setCurrentRoom(room);
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    if (window.screen && window.screen.orientation && window.screen.orientation.lock) {
      window.screen.orientation.lock("landscape").catch(() => {});
    }
  };

  const triggerAction = (type) => {
    setActionEvent({ type, id: Date.now() });
  };

  if (!currentRoom) {
    return <MainAppScreens onJoinRoom={handleJoinRoom} />;
  }

  return (
    <>
      <World3DScene
        roomType={currentRoom.type || "cafe"}
        gender="male"
        actionEvent={actionEvent}
        onNearChairChange={setNearChair}
        settings={settings}
      />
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
  );
}
