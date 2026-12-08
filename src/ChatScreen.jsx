import React, { useState } from "react";

const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const IconSend = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const IconBack = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const IconUser = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d8b4fe" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconCrown = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 7l4.5 4.5L12 5l5.5 6.5L22 7l-2 11H4L2 7z" />
  </svg>
);

export default function ChatScreen() {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(null);
  const [input, setInput] = useState("");
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "سارة VIP",
      online: true,
      vip: true,
      unread: 2,
      time: "الآن",
      messages: [
        { from: "them", text: "أهلاً بك في فيلا السهر VIP", time: "6:55 م" },
        { from: "them", text: "هل ستدخل الغرفة الآن؟", time: "6:56 م" },
      ],
    },
    {
      id: 2,
      name: "أحمد الملكي",
      online: true,
      vip: true,
      unread: 0,
      time: "5:30 م",
      messages: [
        { from: "me", text: "تصميم الفيلا الجديد رائع جداً", time: "5:28 م" },
        { from: "them", text: "نلتقي في الحديقة بعد قليل", time: "5:30 م" },
      ],
    },
    {
      id: 3,
      name: "نور الهدى",
      online: false,
      vip: false,
      unread: 0,
      time: "أمس",
      messages: [
        { from: "them", text: "تمت إضافة الصداقة بنجاح", time: "أمس" },
      ],
    },
  ]);

  const activeChat = chats.find((c) => c.id === activeId);

  const openChat = (id) => {
    setActiveId(id);
    setChats((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || !activeChat) return;
    const text = input.trim();
    setInput("");
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? {
              ...c,
              time: "الآن",
              messages: [...c.messages, { from: "me", text, time: "الآن" }],
            }
          : c
      )
    );
  };

  const filtered = chats.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));

  if (activeChat) {
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "radial-gradient(circle at 50% 15%, #341654 0%, #180a2b 60%, #0e051a 100%)", color: "#fff", fontFamily: "sans-serif", direction: "rtl", paddingBottom: "68px" }}>
        <div style={{ padding: "14px 16px", background: "rgba(28, 11, 52, 0.85)", borderBottom: "1px solid rgba(216,180,254,0.22)", display: "flex", alignItems: "center", gap: "12px" }}>
          <button type="button" onClick={() => setActiveId(null)} style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(216,180,254,0.25)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <IconBack />
          </button>
          <div style={{ position: "relative", width: "42px", height: "42px", borderRadius: "50%", background: "linear-gradient(135deg, #a855f7, #3b0764)", border: "1.5px solid #e879f9", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IconUser />
            {activeChat.online && <span style={{ position: "absolute", bottom: "1px", right: "1px", width: "10px", height: "10px", borderRadius: "50%", background: "#22c55e", border: "2px solid #180a2b" }} />}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: "bold", fontSize: "15px" }}>
              <span>{activeChat.name}</span>
              {activeChat.vip && <IconCrown />}
            </div>
            <div style={{ fontSize: "11px", color: activeChat.online ? "#4ade80" : "#94a3b8" }}>
              {activeChat.online ? "متصل الآن" : "غير متصل"}
            </div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {activeChat.messages.map((m, i) => (
            <div key={i} style={{ alignSelf: m.from === "me" ? "flex-start" : "flex-end", maxWidth: "78%", padding: "11px 15px", borderRadius: m.from === "me" ? "18px 18px 18px 4px" : "18px 18px 4px 18px", background: m.from === "me" ? "linear-gradient(135deg, #9333ea, #6b21a8)" : "rgba(48, 21, 82, 0.85)", border: "1px solid rgba(216,180,254,0.28)", boxShadow: "0 4px 14px rgba(0,0,0,0.3)" }}>
              <div style={{ fontSize: "14px", lineHeight: 1.45 }}>{m.text}</div>
              <div style={{ fontSize: "10px", color: "#cbd5e1", marginTop: "4px", textAlign: "left" }}>{m.time}</div>
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage} style={{ padding: "10px 14px", background: "rgba(22, 9, 43, 0.92)", borderTop: "1px solid rgba(216,180,254,0.22)", display: "flex", gap: "10px", alignItems: "center" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتب رسالتك هنا..."
            style={{ flex: 1, padding: "12px 16px", borderRadius: "22px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(216,180,254,0.3)", color: "#fff", fontSize: "14px", outline: "none" }}
          />
          <button type="submit" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "linear-gradient(135deg, #c084fc, #7e22ce)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 0 14px rgba(192,132,252,0.5)" }}>
            <IconSend />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "18px 16px 90px", background: "radial-gradient(circle at 50% 15%, #341654 0%, #1a0b2e 55%, #0f061c 100%)", color: "#fff", fontFamily: "sans-serif", direction: "rtl" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <div style={{ fontSize: "23px", fontWeight: "900", textShadow: "0 0 12px rgba(216,180,254,0.55)" }}>الرسائل</div>
          <div style={{ fontSize: "11px", color: "#cbd5e1" }}>المحادثات الخاصة والأصدقاء</div>
        </div>
        <div style={{ padding: "5px 12px", borderRadius: "16px", background: "rgba(168,85,247,0.22)", border: "1px solid rgba(216,180,254,0.35)", fontSize: "12px", color: "#f0abfc", fontWeight: "bold" }}>
          {chats.filter((c) => c.online).length} متصل
        </div>
      </div>

      <div style={{ position: "relative", marginBottom: "16px" }}>
        <div style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", display: "flex" }}>
          <IconSearch />
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن صديق أو محادثة..."
          style={{ width: "100%", padding: "12px 40px 12px 14px", borderRadius: "16px", background: "rgba(45, 20, 78, 0.7)", border: "1px solid rgba(216,180,254,0.28)", color: "#fff", fontSize: "13px", outline: "none", boxSizing: "border-box" }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {filtered.map((c) => {
          const lastMsg = c.messages[c.messages.length - 1];
          return (
            <div
              key={c.id}
              onClick={() => openChat(c.id)}
              style={{
                padding: "14px 16px",
                borderRadius: "18px",
                background: "linear-gradient(135deg, rgba(58,26,95,0.72), rgba(29,12,52,0.9))",
                border: c.unread > 0 ? "1.5px solid rgba(232,121,249,0.55)" : "1px solid rgba(216,180,254,0.24)",
                boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                cursor: "pointer",
              }}
            >
              <div style={{ position: "relative", width: "50px", height: "50px", borderRadius: "50%", background: "linear-gradient(135deg, #7e22ce, #2e1065)", border: "1.5px solid rgba(216,180,254,0.45)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <IconUser />
                {c.online && <span style={{ position: "absolute", bottom: "1px", right: "1px", width: "11px", height: "11px", borderRadius: "50%", background: "#22c55e", border: "2px solid #1d0c34" }} />}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: "bold", fontSize: "15px" }}>
                    <span>{c.name}</span>
                    {c.vip && <IconCrown />}
                  </div>

                  </div>
                  <span style={{ fontSize: "11px", color: "#94a3b8" }}>{c.time}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "5px" }}>
                  <span style={{ fontSize: "13px", color: "#cbd5e1", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {lastMsg ? lastMsg.text : ""}
                  </span>
                  {c.unread > 0 && (
                    <span style={{ background: "#d946ef", color: "#fff", fontSize: "11px", fontWeight: "bold", minWidth: "20px", height: "20px", borderRadius: "10px", display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0 6px", boxShadow: "0 0 10px rgba(217,70,239,0.6)" }}>
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
          );
        })}
      </div>
    </div>
  );
}
