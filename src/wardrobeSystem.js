import * as THREE from "three";
const OUTFITS = [
  { id: "tuxedo", name: "Black Tuxedo", top: 0x111317, pants: 0x111317, shoes: 0x0a0a0c, accent: 0xf8f9fa },
  { id: "navy", name: "Navy Suit", top: 0x1b365d, pants: 0x1b365d, shoes: 0x5c3a21, accent: 0xd0e1f9 },
  { id: "beige", name: "Beige Classic", top: 0xdccbb5, pants: 0xdccbb5, shoes: 0x8d6e63, accent: 0xffffff },
  { id: "street", name: "Green Street", top: 0x163828, pants: 0x1e293b, shoes: 0xa3e635, accent: 0x94a3b8 },
  { id: "hoodie", name: "Grey Hoodie", top: 0x4b5563, pants: 0x18181b, shoes: 0xf1f5f9, accent: 0x374151 },
  { id: "summer", name: "Summer Linen", top: 0xe7dec8, pants: 0xa88f71, shoes: 0xffffff, accent: 0xf5f5f4 }
];
export function applyOutfitToPlayer(player, outfitId) {
  if (!player) return;
  const o = OUTFITS.find(x => x.id === outfitId) || OUTFITS[0];
  localStorage.setItem("veloura_outfit", o.id);
  player.traverse(c => {
    if (c.isMesh && c.material) {
      const n = (c.name + " " + (c.material.name || "")).toLowerCase();
      if (/hair|head|face|skin|eye|glass|hand/.test(n)) return;
      const mats = Array.isArray(c.material) ? c.material : [c.material];
      mats.forEach(m => {
        if (/shoe|boot|sneaker|foot/.test(n)) m.color.setHex(o.shoes);
        else if (/pant|jean|leg|trouser|short/.test(n)) m.color.setHex(o.pants);
        else if (/shirt|inner|tie/.test(n)) m.color.setHex(o.accent);
        else m.color.setHex(o.top);
        m.needsUpdate = true;
      });
    }
  });
}
export function initWardrobeUI(playerRef) {
  if (document.getElementById("veloura-wardrobe-btn")) return;
  const btn = document.createElement("button");
  btn.id = "veloura-wardrobe-btn";
  btn.innerText = "Outfits";
  Object.assign(btn.style, {
    position: "fixed", top: "16px", left: "50%", transform: "translateX(-50%)",
    zIndex: "9999", padding: "8px 18px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.4)",
    background: "rgba(20,25,35,0.85)", color: "#fff", fontWeight: "bold", fontSize: "14px", cursor: "pointer"
  });
  const panel = document.createElement("div");
  Object.assign(panel.style, {
    position: "fixed", bottom: "85px", left: "50%", transform: "translateX(-50%)",
    zIndex: "9999", display: "none", gap: "6px", padding: "10px", borderRadius: "22px",
    background: "rgba(15,20,30,0.92)", border: "1px solid rgba(255,255,255,0.25)",
    flexWrap: "wrap", justifyContent: "center", width: "92%", maxWidth: "480px"
  });
  OUTFITS.forEach(o => {
    const b = document.createElement("button");
    b.innerText = o.name;
    Object.assign(b.style, {
      padding: "7px 12px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.3)",
      background: "#" + o.top.toString(16).padStart(6, "0"), color: o.id === "beige" || o.id === "summer" ? "#111" : "#fff",
      fontWeight: "bold", fontSize: "12px", cursor: "pointer"
    });
    b.onclick = (e) => { e.stopPropagation(); applyOutfitToPlayer(playerRef?.current || window.__vPlayer, o.id); };
    panel.appendChild(b);
  });
  btn.onclick = (e) => { e.stopPropagation(); panel.style.display = panel.style.display === "flex" ? "none" : "flex"; };
  document.body.appendChild(btn);
  document.body.appendChild(panel);
  const saved = localStorage.getItem("veloura_outfit");
  if (saved) setTimeout(() => applyOutfitToPlayer(playerRef?.current || window.__vPlayer, saved), 1200);
}
