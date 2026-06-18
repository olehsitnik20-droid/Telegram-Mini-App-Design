import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home, Map, Users, BookOpen, User, Zap, Gem, Star,
  ChevronRight, Shield, Pickaxe, Lock,
  Gift, ShoppingBag, Settings, ArrowLeft, X, Plus,
  Trophy, Clock, AlertTriangle, Check,
  Play, Package, Layers, Compass,
  FlaskConical, ChevronUp, ChevronDown, Info,
  TrendingUp, Award, Flame, Sword
} from "lucide-react";

// ─── GAME STYLES ────────────────────────────────────────────────────────────

const GAME_CSS = `
  @keyframes glow-pulse {
    0%,100%{opacity:.6;filter:brightness(.9)}50%{opacity:1;filter:brightness(1.4)}
  }
  @keyframes float {
    0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}
  }
  @keyframes scan-line {
    0%{top:-4px}100%{top:100%}
  }
  @keyframes shimmer {
    0%{background-position:-400px 0}100%{background-position:400px 0}
  }
  @keyframes walk-r {
    0%,100%{transform:translateX(0) scaleX(1)}49%{transform:translateX(22px) scaleX(1)}
    50%{transform:translateX(22px) scaleX(-1)}99%{transform:translateX(0) scaleX(-1)}
  }
  @keyframes walk-l {
    0%,100%{transform:translateX(0) scaleX(-1)}49%{transform:translateX(-18px) scaleX(-1)}
    50%{transform:translateX(-18px) scaleX(1)}99%{transform:translateX(0) scaleX(1)}
  }
  @keyframes flicker {
    0%,89%,91%,93%,100%{opacity:1}90%,92%{opacity:.25}
  }
  @keyframes spin-slow {
    from{transform:rotate(0deg)}to{transform:rotate(360deg)}
  }
  @keyframes counter-spin {
    from{transform:rotate(0deg)}to{transform:rotate(-360deg)}
  }
  @keyframes portal-pulse {
    0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.08);opacity:1}
  }
  @keyframes particle-rise {
    0%{transform:translateY(0) scale(1);opacity:.8}
    100%{transform:translateY(-90px) scale(0);opacity:0}
  }
  @keyframes progress-fill {
    from{width:0%}to{width:var(--pw,60%)}
  }
  @keyframes badge-pop {
    0%{transform:scale(0)}70%{transform:scale(1.2)}100%{transform:scale(1)}
  }
  @keyframes slide-up-in {
    from{transform:translateY(30px);opacity:0}to{transform:translateY(0);opacity:1}
  }
  @keyframes pulse-ring {
    0%{transform:scale(1);opacity:.8}100%{transform:scale(2.2);opacity:0}
  }
  @keyframes star-burst {
    0%{transform:scale(0) rotate(-20deg);opacity:0}
    60%{transform:scale(1.3) rotate(5deg);opacity:1}
    100%{transform:scale(1) rotate(0deg);opacity:1}
  }
  @keyframes loading-bar {
    from{width:0%}to{width:100%}
  }
  @keyframes rock-shimmer {
    0%,100%{opacity:.4}50%{opacity:.7}
  }

  .a-glow{animation:glow-pulse 2.2s ease-in-out infinite}
  .a-float{animation:float 3s ease-in-out infinite}
  .a-flicker{animation:flicker 5s ease-in-out infinite}
  .a-shimmer{background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,.12) 50%,transparent 100%);
    background-size:400px 100%;animation:shimmer 2s linear infinite}
  .a-walk-r{animation:walk-r 4s ease-in-out infinite}
  .a-walk-l{animation:walk-l 5s ease-in-out infinite}
  .a-spin-slow{animation:spin-slow 18s linear infinite}
  .a-counter-spin{animation:counter-spin 12s linear infinite}
  .a-portal-pulse{animation:portal-pulse 2.4s ease-in-out infinite}
  .a-particle{animation:particle-rise 2.5s ease-out infinite}
  .a-slide-up{animation:slide-up-in .35s ease-out both}
  .a-badge-pop{animation:badge-pop .4s cubic-bezier(.36,.07,.19,.97) both}
  .a-star-burst{animation:star-burst .5s cubic-bezier(.36,.07,.19,.97) both}
  .a-rock-shimmer{animation:rock-shimmer 3s ease-in-out infinite}

  .scroll-hide::-webkit-scrollbar{display:none}
  .scroll-hide{scrollbar-width:none;-ms-overflow-style:none}

  .rarity-legendary{border:1.5px solid #D4AF37;box-shadow:0 0 14px rgba(212,175,55,.4),inset 0 0 20px rgba(212,175,55,.07)}
  .rarity-epic{border:1.5px solid #9B59B6;box-shadow:0 0 10px rgba(155,89,182,.35)}
  .rarity-rare{border:1.5px solid #00C2FF;box-shadow:0 0 10px rgba(0,194,255,.3)}
  .rarity-common{border:1.5px solid rgba(255,255,255,.15)}

  .gold-text{background:linear-gradient(135deg,#B8963E 0%,#FFD700 45%,#D4AF37 55%,#FFD700 100%);
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .neon-blue{color:#00C2FF;text-shadow:0 0 10px rgba(0,194,255,.6)}

  .glass{background:rgba(21,27,47,.85);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(12px)}
  .glass-dark{background:rgba(11,16,32,.9);border:1px solid rgba(255,255,255,.08);backdrop-filter:blur(16px)}

  .pressable{transition:transform .12s ease,opacity .12s ease;cursor:pointer}
  .pressable:active{transform:scale(.95);opacity:.85}

  .scan-overlay{pointer-events:none;position:absolute;left:0;right:0;height:3px;
    background:linear-gradient(90deg,transparent,rgba(0,194,255,.4),transparent);animation:scan-line 3s linear infinite}

  .grid-bg{
    background-image:linear-gradient(rgba(0,194,255,.04) 1px,transparent 1px),
      linear-gradient(90deg,rgba(0,194,255,.04) 1px,transparent 1px);
    background-size:28px 28px}

  .building-glow-blue{filter:drop-shadow(0 0 6px rgba(0,194,255,.5))}
  .building-glow-red{filter:drop-shadow(0 0 6px rgba(255,82,82,.5))}
  .building-glow-green{filter:drop-shadow(0 0 6px rgba(76,175,80,.5))}
  .building-glow-purple{filter:drop-shadow(0 0 6px rgba(155,89,182,.5))}
  .building-glow-gold{filter:drop-shadow(0 0 6px rgba(212,175,55,.5))}

  .nadra-app{font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased}
`;

// ─── TYPES ───────────────────────────────────────────────────────────────────

type AppState = "loading" | "login" | "game";
type Tab = "colony" | "map" | "heroes" | "story" | "profile";
type ModalT = null | "building" | "hero" | "expedition" | "gacha" | "daily" | "shop";

interface Hero {
  id: number; name: string; profession: string; rarity: "legendary"|"epic"|"rare"|"common";
  level: number; power: number; color: string; bg: string; element: string;
  hp: number; atk: number; def: number; spd: number;
  bio: string; skill: string;
}
interface Building {
  id: number; name: string; level: number; icon: React.ReactNode;
  production: string; glowClass: string; color: string; upgradeGold: number; upgradeCarb: number;
  desc: string;
}
interface Region {
  id: number; name: string; completion: number; locked: boolean; color: string;
  cx: number; cy: number; rx: number; ry: number; riskLevel: string; duration: string; reward: string;
}

// ─── DATA ────────────────────────────────────────────────────────────────────

const HEROES: Hero[] = [
  { id:1, name:"Zara Voss", profession:"Scout", rarity:"legendary", level:45, power:8840,
    color:"#00C2FF", bg:"linear-gradient(145deg,#0A1F3A,#0D2A4A)", element:"Ice",
    hp:9200, atk:1840, def:720, spd:98,
    bio:"Former deep-earth surveyor turned colony champion. Survived the Great Cave-In of Year 3.",
    skill:"Cryo Sweep — Freezes all enemies in a 3-tile radius for 2 turns." },
  { id:2, name:"Kiran Ash", profession:"Miner", rarity:"epic", level:38, power:6420,
    color:"#FF6B35", bg:"linear-gradient(145deg,#2A0F0A,#3A1A10)", element:"Fire",
    hp:8100, atk:1620, def:940, spd:72,
    bio:"Third-generation coal miner whose family built the first Barracks. Wields a plasma drill.",
    skill:"Magma Strike — Single target attack dealing 320% fire damage." },
  { id:3, name:"Dr. Mira Ko", profession:"Scientist", rarity:"epic", level:32, power:5900,
    color:"#9B59B6", bg:"linear-gradient(145deg,#1A0A2A,#220F35)", element:"Arcane",
    hp:6400, atk:1900, def:580, spd:85,
    bio:"Quantum physicist recruited from the Surface Academy. Designed the Laboratory's reactor core.",
    skill:"Void Pulse — Deals 280% AoE arcane damage and reduces enemy DEF by 30%." },
  { id:4, name:"Rex Doran", profession:"Engineer", rarity:"rare", level:28, power:4200,
    color:"#4CAF50", bg:"linear-gradient(145deg,#0A1A0A,#112211)", element:"Earth",
    hp:10800, atk:980, def:1380, spd:58,
    bio:"Workshop supervisor and master blueprint creator. Built the colony's first elevator shaft.",
    skill:"Fortify — Grants entire party a 25% DEF shield for 3 turns." },
  { id:5, name:"Lyra Sen", profession:"Archaeologist", rarity:"rare", level:25, power:3800,
    color:"#00E5FF", bg:"linear-gradient(145deg,#0A1A1A,#0D2222)", element:"Wind",
    hp:7200, atk:1240, def:780, spd:92,
    bio:"Relic hunter who discovered the Ancient Ruins. Her maps revealed the Crystal Forest.",
    skill:"Gale Rush — Strikes 3 random enemies for 180% wind damage each." },
  { id:6, name:"Brock Tan", profession:"Miner", rarity:"common", level:18, power:2100,
    color:"#8D9DB0", bg:"linear-gradient(145deg,#121820,#181F2C)", element:"Earth",
    hp:6200, atk:820, def:640, spd:55,
    bio:"Young recruit from Sector 7. Enthusiastic and reliable, learning the ropes underground.",
    skill:"Power Drill — Single target physical attack for 220% damage." },
];

const BUILDINGS: Building[] = [
  { id:1, name:"Headquarters", level:7, icon:<Layers size={22}/>, production:"Command +18%",
    glowClass:"building-glow-blue", color:"#1A2F4A", upgradeGold:3200, upgradeCarb:1800,
    desc:"The nerve center of NADRA Colony. Governs all operations and unlocks new departments." },
  { id:2, name:"Barracks", level:5, icon:<Shield size={22}/>, production:"Soldiers +4/hr",
    glowClass:"building-glow-red", color:"#3A1A1A", upgradeGold:2100, upgradeCarb:1200,
    desc:"Training facility for combat heroes. Higher levels unlock advanced soldier classes." },
  { id:3, name:"Workshop", level:4, icon:<Pickaxe size={22}/>, production:"Gear +10/hr",
    glowClass:"building-glow-green", color:"#122215", upgradeGold:1800, upgradeCarb:900,
    desc:"Crafts equipment and colony tools. Produces enhanced mining rigs at higher levels." },
  { id:4, name:"Laboratory", level:3, icon:<FlaskConical size={22}/>, production:"Research +6/hr",
    glowClass:"building-glow-purple", color:"#1A1028", upgradeGold:2400, upgradeCarb:1500,
    desc:"Accelerates all research timers and unlocks experimental hero augmentations." },
  { id:5, name:"Warehouse", level:6, icon:<Package size={22}/>, production:"Storage +600",
    glowClass:"building-glow-gold", color:"#2A1F0A", upgradeGold:1500, upgradeCarb:800,
    desc:"Expands resource storage capacity. Required before colony can advance to the next age." },
];

const REGIONS: Region[] = [
  { id:1, name:"Abandoned Shafts", completion:78, locked:false, color:"#7C6A40",
    cx:90, cy:130, rx:70, ry:55, riskLevel:"Low", duration:"2h", reward:"500 Carbonance" },
  { id:2, name:"Crystal Caverns", completion:45, locked:false, color:"#1B5E7A",
    cx:280, cy:110, rx:75, ry:60, riskLevel:"Medium", duration:"4h", reward:"3× Crystals" },
  { id:3, name:"Lava Tunnels", completion:22, locked:false, color:"#8B2500",
    cx:95, cy:270, rx:65, ry:50, riskLevel:"High", duration:"6h", reward:"Rare Hero Shard" },
  { id:4, name:"Ancient Ruins", completion:0, locked:true, color:"#5A4A20",
    cx:280, cy:255, rx:70, ry:55, riskLevel:"High", duration:"8h", reward:"Epic Equipment" },
  { id:5, name:"Underground City", completion:0, locked:true, color:"#2D1B5A",
    cx:190, cy:195, rx:60, ry:50, riskLevel:"Very High", duration:"12h", reward:"Legendary Hero" },
  { id:6, name:"Crystal Forest", completion:0, locked:true, color:"#0A4A2A",
    cx:90, cy:390, rx:68, ry:52, riskLevel:"Extreme", duration:"16h", reward:"5000 Crystals" },
  { id:7, name:"Earth Core", completion:0, locked:true, color:"#4A0A0A",
    cx:280, cy:380, rx:72, ry:56, riskLevel:"Extreme", duration:"24h", reward:"Mythic Relic" },
];

const DAILY_REWARDS = [
  { day:1, reward:"200 Carbonance", icon:"⚫", claimed:true },
  { day:2, reward:"50 Energy", icon:"⚡", claimed:true },
  { day:3, reward:"Hero Shard ×3", icon:"💠", claimed:true },
  { day:4, reward:"500 Crystals", icon:"💎", claimed:false, today:true },
  { day:5, reward:"Rare Chest", icon:"📦", claimed:false },
  { day:6, reward:"1000 Carbonance", icon:"⚫", claimed:false },
  { day:7, reward:"Epic Hero Contract", icon:"🌟", claimed:false },
];

// ─── SMALL COMPONENTS ────────────────────────────────────────────────────────

const G = { bg:"#0B1020", bg2:"#151B2F", card:"rgba(21,27,47,.9)", border:"rgba(255,255,255,.1)",
  gold:"#D4AF37", goldHi:"#FFD700", success:"#4CAF50", danger:"#FF5252", info:"#00C2FF",
  purple:"#9B59B6", text:"#E8ECF4", muted:"#7A8299" };

function GoldBtn({ children, onClick, size="md", variant="gold", disabled=false }:
  { children:React.ReactNode; onClick?:()=>void; size?:"sm"|"md"|"lg"; variant?:"gold"|"outline"|"danger"|"ghost"; disabled?:boolean }) {
  const sz = size==="sm" ? "px-3 py-1.5 text-xs" : size==="lg" ? "px-6 py-3.5 text-base" : "px-4 py-2.5 text-sm";
  const v = variant==="gold"
    ? `background:linear-gradient(135deg,#B8963E,#FFD700,#B8963E);color:#0B1020;box-shadow:0 4px 15px rgba(212,175,55,.35)`
    : variant==="outline"
    ? `background:transparent;border:1.5px solid ${G.gold};color:${G.gold}`
    : variant==="danger"
    ? `background:linear-gradient(135deg,#C0392B,#FF5252);color:#fff;box-shadow:0 4px 15px rgba(255,82,82,.3)`
    : `background:rgba(255,255,255,.06);color:${G.text};border:1px solid rgba(255,255,255,.1)`;
  return (
    <button onClick={onClick} disabled={disabled} className={`${sz} rounded-xl font-semibold pressable select-none transition-all`}
      style={{ ...parseStyle(v), opacity: disabled ? .45 : 1 }}>
      {children}
    </button>
  );
}

function parseStyle(s: string): React.CSSProperties {
  const obj: Record<string,string> = {};
  s.split(";").forEach(p => { const [k,v] = p.split(":"); if(k&&v) obj[k.trim()] = v.trim(); });
  return obj as React.CSSProperties;
}

function ProgressBar({ value, max, color=G.gold, height=6, glow=true }:
  { value:number; max:number; color?:string; height?:number; glow?:boolean }) {
  const pct = Math.min(100, (value/max)*100);
  return (
    <div style={{ height, background:"rgba(255,255,255,.08)", borderRadius:height, overflow:"hidden" }}>
      <div style={{ width:`${pct}%`, height:"100%", background:color, borderRadius:height,
        boxShadow: glow ? `0 0 8px ${color}88` : "none", transition:"width .6s ease" }} />
    </div>
  );
}

function RarityBadge({ rarity }: { rarity: string }) {
  const map: Record<string, [string,string]> = {
    legendary: [G.gold, "LEGENDARY"], epic: [G.purple, "EPIC"],
    rare: [G.info, "RARE"], common: [G.muted, "COMMON"]
  };
  const [color, label] = map[rarity] || [G.muted, rarity.toUpperCase()];
  return (
    <span className="a-badge-pop" style={{ fontSize:9, fontWeight:700, letterSpacing:".06em",
      color, background:`${color}22`, border:`1px solid ${color}55`,
      borderRadius:4, padding:"1px 5px" }}>
      {label}
    </span>
  );
}

function ResourcePill({ icon, value, color }: { icon:React.ReactNode; value:string; color:string }) {
  return (
    <div className="flex items-center gap-1.5 pressable" style={{
      background:"rgba(11,16,32,.8)", border:`1px solid ${color}44`,
      borderRadius:20, padding:"4px 10px", boxShadow:`0 0 8px ${color}22`
    }}>
      <span style={{ color }}>{icon}</span>
      <span style={{ color:G.text, fontSize:12, fontWeight:700 }}>{value}</span>
    </div>
  );
}

function SectionHeader({ title, action, onAction }:
  { title:string; action?:string; onAction?:()=>void }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 style={{ color:G.text, fontWeight:700, fontSize:15 }}>{title}</h3>
      {action && <button onClick={onAction} style={{ color:G.gold, fontSize:12, fontWeight:600 }}
        className="pressable flex items-center gap-1">{action}<ChevronRight size={12}/></button>}
    </div>
  );
}

function StatRow({ label, value, icon, color=G.muted }: { label:string; value:string; icon?:React.ReactNode; color?:string }) {
  return (
    <div className="flex items-center justify-between py-2" style={{ borderBottom:"1px solid rgba(255,255,255,.06)" }}>
      <span style={{ color:G.muted, fontSize:12, fontWeight:500 }} className="flex items-center gap-1.5">
        {icon}<span>{label}</span>
      </span>
      <span style={{ color, fontWeight:700, fontSize:13 }}>{value}</span>
    </div>
  );
}

// ─── BOTTOM NAV ──────────────────────────────────────────────────────────────

function BottomNav({ active, onChange }: { active:Tab; onChange:(t:Tab)=>void }) {
  const tabs: { id:Tab; icon:React.ReactNode; label:string }[] = [
    { id:"colony", icon:<Home size={20}/>, label:"Colony" },
    { id:"map", icon:<Compass size={20}/>, label:"Map" },
    { id:"heroes", icon:<Users size={20}/>, label:"Heroes" },
    { id:"story", icon:<BookOpen size={20}/>, label:"Story" },
    { id:"profile", icon:<User size={20}/>, label:"Profile" },
  ];
  return (
    <div style={{ position:"absolute", bottom:0, left:0, right:0, height:68,
      background:"rgba(11,16,32,.97)", borderTop:`1px solid ${G.border}`,
      backdropFilter:"blur(20px)", zIndex:50 }} className="flex items-center justify-around px-1">
      {tabs.map(t => {
        const isActive = t.id === active;
        return (
          <button key={t.id} onClick={() => onChange(t.id)}
            style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center",
              gap:3, padding:"8px 4px", position:"relative",
              color: isActive ? G.gold : G.muted, transition:"all .2s ease" }}
            className="pressable">
            {isActive && (
              <motion.div layoutId="nav-indicator"
                style={{ position:"absolute", top:0, left:"25%", right:"25%", height:2,
                  background:`linear-gradient(90deg,transparent,${G.gold},transparent)`,
                  borderRadius:2 }} />
            )}
            <span style={{ filter: isActive ? `drop-shadow(0 0 5px ${G.gold}88)` : "none",
              transform: isActive ? "scale(1.1)" : "scale(1)", transition:"all .2s ease" }}>
              {t.icon}
            </span>
            <span style={{ fontSize:9, fontWeight:600, letterSpacing:".03em" }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── TOP HUD ─────────────────────────────────────────────────────────────────

function TopHUD({ onShop, onGacha, onDaily }:
  { onShop:()=>void; onGacha:()=>void; onDaily:()=>void }) {
  return (
    <div style={{ position:"absolute", top:0, left:0, right:0, height:52, zIndex:40,
      background:"linear-gradient(180deg,rgba(11,16,32,.98),rgba(11,16,32,.7))",
      borderBottom:`1px solid ${G.border}` }}
      className="flex items-center justify-between px-3 gap-2">
      <div className="flex items-center gap-1.5">
        <ResourcePill icon={<Zap size={11}/>} value="48,200" color={G.gold} />
        <ResourcePill icon={<Flame size={11}/>} value="3,840" color="#FF6B35" />
        <ResourcePill icon={<Gem size={11}/>} value="920" color={G.info} />
      </div>
      <div className="flex items-center gap-1.5">
        <button onClick={onDaily} className="pressable"
          style={{ background:`${G.gold}22`, border:`1px solid ${G.gold}55`,
            borderRadius:8, padding:"4px 8px", color:G.gold, fontSize:10, fontWeight:700 }}>
          <Gift size={13} className="inline mr-1"/>DAILY
        </button>
        <button onClick={onShop} className="pressable"
          style={{ background:rgba(0,194,255,.12), border:`1px solid ${G.info}44`,
            borderRadius:8, padding:"4px 8px", color:G.info, fontSize:10, fontWeight:700 }}>
          <ShoppingBag size={13} className="inline mr-1"/>SHOP
        </button>
      </div>
    </div>
  );
}

function rgba(r:number,g:number,b:number,a:number){ return `rgba(${r},${g},${b},${a})`; }

// ─── COLONY SVG ──────────────────────────────────────────────────────────────

function ColonySVG({ onBuildingClick }: { onBuildingClick:(b:Building)=>void }) {
  return (
    <svg viewBox="0 0 358 420" style={{ width:"100%", height:"100%", display:"block" }}>
      <defs>
        <radialGradient id="hq-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00C2FF" stopOpacity=".25"/>
          <stop offset="100%" stopColor="#00C2FF" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="bar-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF5252" stopOpacity=".2"/>
          <stop offset="100%" stopColor="#FF5252" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="ws-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4CAF50" stopOpacity=".2"/>
          <stop offset="100%" stopColor="#4CAF50" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="lab-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#9B59B6" stopOpacity=".2"/>
          <stop offset="100%" stopColor="#9B59B6" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="wh-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity=".22"/>
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0"/>
        </radialGradient>
        <filter id="blur-soft">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
        <pattern id="rock-pattern" patternUnits="userSpaceOnUse" width="20" height="20">
          <rect width="20" height="20" fill="#0D1424"/>
          <circle cx="5" cy="7" r="1.5" fill="#141C30" className="a-rock-shimmer"/>
          <circle cx="15" cy="3" r="1" fill="#0F1828"/>
          <circle cx="10" cy="15" r="2" fill="#131A2E"/>
          <circle cx="2" cy="17" r="1.2" fill="#141C30"/>
          <circle cx="18" cy="12" r="1.5" fill="#0F1828" className="a-rock-shimmer"/>
        </pattern>
        <linearGradient id="surface-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A0E1A"/>
          <stop offset="100%" stopColor="#0D1424"/>
        </linearGradient>
        <linearGradient id="shaft-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0A1020"/>
          <stop offset="50%" stopColor="#1A2A3A"/>
          <stop offset="100%" stopColor="#0A1020"/>
        </linearGradient>
        <linearGradient id="floor-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#151B2F"/>
          <stop offset="100%" stopColor="#0F1525"/>
        </linearGradient>
      </defs>

      {/* Background rock */}
      <rect x="0" y="0" width="358" height="420" fill="url(#rock-pattern)"/>

      {/* Surface */}
      <rect x="0" y="0" width="358" height="40" fill="url(#surface-grad)"/>
      <path d="M0 40 Q89 28 179 38 Q269 48 358 35 L358 40 L0 40Z" fill="#0D1424"/>
      <ellipse cx="179" cy="40" rx="30" ry="6" fill="#0A1020"/>

      {/* Floor separators */}
      <rect x="0" y="148" width="358" height="8" fill="#090E1C"/>
      <rect x="0" y="258" width="358" height="8" fill="#090E1C"/>
      <rect x="0" y="360" width="358" height="8" fill="#090E1C"/>

      {/* Elevator shaft */}
      <rect x="162" y="34" width="34" height="394" fill="url(#shaft-grad)"/>
      <rect x="162" y="34" width="34" height="394" fill="rgba(0,194,255,.05)" className="a-glow"/>
      {/* Shaft rails */}
      <rect x="165" y="34" width="2" height="394" fill="rgba(0,194,255,.3)"/>
      <rect x="191" y="34" width="2" height="394" fill="rgba(0,194,255,.3)"/>
      {/* Elevator car */}
      <rect x="167" y="80" width="24" height="18" rx="2" fill="#1A2A3A" stroke="rgba(0,194,255,.5)" strokeWidth="1"
        className="a-glow">
        <animateTransform attributeName="transform" type="translate" values="0,0;0,110;0,220;0,110;0,0"
          dur="8s" repeatCount="indefinite"/>
      </rect>

      {/* ── LEVEL 1 ── */}
      <rect x="0" y="40" width="358" height="108" fill="url(#floor-grad)" opacity=".5"/>
      <text x="8" y="54" style={{ fill:"rgba(0,194,255,.35)", fontSize:8, fontWeight:700, letterSpacing:".1em" }}>LEVEL 1</text>

      {/* HQ room */}
      <rect x="6" y="50" width="142" height="86" rx="4" fill="url(#hq-glow)" className="a-glow"/>
      <rect x="8" y="52" width="138" height="82" rx="3" fill="#0D1E33" stroke="#00C2FF" strokeWidth="1.2" strokeOpacity=".6"
        className="pressable" onClick={() => onBuildingClick(BUILDINGS[0])} style={{ cursor:"pointer" }}/>
      {/* HQ windows */}
      {[20,40,60,80,100,120].map((x,i) => (
        <rect key={i} x={x} y="58" width="14" height="10" rx="2" fill="#00C2FF"
          style={{ opacity: .3 + (i%2)*.4, filter:"blur(.5px)" }} className={i%2?"a-flicker":""} />
      ))}
      <rect x="30" y="74" width="80" height="16" rx="2" fill="rgba(0,194,255,.08)"/>
      <text x="79" y="84" textAnchor="middle" style={{ fill:G.info, fontSize:9, fontWeight:700 }}>HEADQUARTERS</text>
      <text x="79" y="95" textAnchor="middle" style={{ fill:"rgba(0,194,255,.7)", fontSize:8 }}>LVL 7</text>
      {/* HQ floor line */}
      <rect x="8" y="130" width="138" height="2" fill="rgba(0,194,255,.2)"/>

      {/* Barracks room */}
      <rect x="210" y="50" width="142" height="86" rx="4" fill="url(#bar-glow)" className="a-glow"/>
      <rect x="212" y="52" width="138" height="82" rx="3" fill="#1E0D0D" stroke="#FF5252" strokeWidth="1.2" strokeOpacity=".6"
        className="pressable" onClick={() => onBuildingClick(BUILDINGS[1])} style={{ cursor:"pointer" }}/>
      {[220,242,264,286,308,330].map((x,i) => (
        <rect key={i} x={x} y="58" width="14" height="10" rx="2" fill="#FF5252"
          style={{ opacity: .25 + (i%3)*.3 }} className={i%3===0?"a-flicker":""} />
      ))}
      <text x="281" y="84" textAnchor="middle" style={{ fill:"#FF5252", fontSize:9, fontWeight:700 }}>BARRACKS</text>
      <text x="281" y="95" textAnchor="middle" style={{ fill:"rgba(255,82,82,.7)", fontSize:8 }}>LVL 5</text>
      <rect x="212" y="130" width="138" height="2" fill="rgba(255,82,82,.2)"/>

      {/* ── LEVEL 2 ── */}
      <rect x="0" y="156" width="358" height="102" fill="url(#floor-grad)" opacity=".5"/>
      <text x="8" y="170" style={{ fill:"rgba(76,175,80,.35)", fontSize:8, fontWeight:700, letterSpacing:".1em" }}>LEVEL 2</text>

      {/* Workshop */}
      <rect x="6" y="160" width="140" height="86" rx="4" fill="url(#ws-glow)" className="a-glow"/>
      <rect x="8" y="162" width="136" height="82" rx="3" fill="#0A1A0D" stroke="#4CAF50" strokeWidth="1.2" strokeOpacity=".55"
        className="pressable" onClick={() => onBuildingClick(BUILDINGS[2])} style={{ cursor:"pointer" }}/>
      {[18,36,54,72,90,110].map((x,i) => (
        <rect key={i} x={x} y="168" width="12" height="9" rx="2" fill="#4CAF50"
          style={{ opacity: .2 + (i%2)*.35 }} className={i%2?"a-flicker":""} />
      ))}
      {/* Spinning gear icon */}
      <circle cx="76" cy="200" r="12" fill="none" stroke="#4CAF50" strokeWidth="1.5" strokeOpacity=".4"
        style={{ transformOrigin:"76px 200px" }} className="a-spin-slow"/>
      <circle cx="76" cy="200" r="4" fill="rgba(76,175,80,.3)"/>
      <text x="76" y="226" textAnchor="middle" style={{ fill:"#4CAF50", fontSize:9, fontWeight:700 }}>WORKSHOP</text>
      <text x="76" y="237" textAnchor="middle" style={{ fill:"rgba(76,175,80,.7)", fontSize:8 }}>LVL 4</text>
      <rect x="8" y="240" width="136" height="2" fill="rgba(76,175,80,.2)"/>

      {/* Laboratory */}
      <rect x="210" y="160" width="142" height="86" rx="4" fill="url(#lab-glow)" className="a-glow"/>
      <rect x="212" y="162" width="138" height="82" rx="3" fill="#120A1E" stroke="#9B59B6" strokeWidth="1.2" strokeOpacity=".55"
        className="pressable" onClick={() => onBuildingClick(BUILDINGS[3])} style={{ cursor:"pointer" }}/>
      {[220,244,268,292,316,338].map((x,i) => (
        <rect key={i} x={x} y="168" width="14" height="9" rx="2" fill="#9B59B6"
          style={{ opacity: .2 + (i%3)*.25 }} className={i%3===1?"a-flicker":""} />
      ))}
      <circle cx="281" cy="197" r="10" fill="none" stroke="#9B59B6" strokeWidth="1" strokeOpacity=".4"
        strokeDasharray="4 3" style={{ transformOrigin:"281px 197px" }} className="a-counter-spin"/>
      <circle cx="281" cy="197" r="4" fill="rgba(155,89,182,.3)" className="a-glow"/>
      <text x="281" y="224" textAnchor="middle" style={{ fill:"#9B59B6", fontSize:9, fontWeight:700 }}>LABORATORY</text>
      <text x="281" y="235" textAnchor="middle" style={{ fill:"rgba(155,89,182,.7)", fontSize:8 }}>LVL 3</text>
      <rect x="212" y="240" width="138" height="2" fill="rgba(155,89,182,.2)"/>

      {/* ── LEVEL 3 ── */}
      <rect x="0" y="266" width="358" height="94" fill="url(#floor-grad)" opacity=".5"/>
      <text x="8" y="280" style={{ fill:"rgba(212,175,55,.35)", fontSize:8, fontWeight:700, letterSpacing:".1em" }}>LEVEL 3</text>

      {/* Warehouse (centered) */}
      <rect x="55" y="270" width="248" height="80" rx="4" fill="url(#wh-glow)" className="a-glow"/>
      <rect x="57" y="272" width="244" height="76" rx="3" fill="#1A1408" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity=".55"
        className="pressable" onClick={() => onBuildingClick(BUILDINGS[4])} style={{ cursor:"pointer" }}/>
      {[68,92,116,140,164,188,212,236,262,284].map((x,i) => (
        <rect key={i} x={x} y="278" width="16" height="10" rx="2"
          fill={i%2 ? "#D4AF37" : "#FFD700"} style={{ opacity: .2 + (i%3)*.22 }}
          className={i%4===0?"a-flicker":""} />
      ))}
      <text x="179" y="305" textAnchor="middle" style={{ fill:G.gold, fontSize:10, fontWeight:700 }}>WAREHOUSE</text>
      <text x="179" y="317" textAnchor="middle" style={{ fill:"rgba(212,175,55,.7)", fontSize:8 }}>LVL 6  ·  STORAGE +600</text>
      <rect x="57" y="344" width="244" height="2" fill="rgba(212,175,55,.2)"/>

      {/* ── DEEP MINES ── */}
      <rect x="0" y="368" width="358" height="52" fill="#090D1A"/>
      <text x="179" y="388" textAnchor="middle" style={{ fill:"rgba(212,175,55,.4)", fontSize:8, fontWeight:700, letterSpacing:".12em" }}>
        DEEP MINES — CARBONANCE ↑ 48/HR
      </text>
      {/* Ore veins */}
      {[30,80,130,230,280,330].map((x,i) => (
        <ellipse key={i} cx={x} cy={400} rx="12" ry="6"
          fill={i%2 ? "#D4AF3733" : "#00C2FF22"} className="a-rock-shimmer"
          style={{ animationDelay:`${i*.4}s` }}/>
      ))}

      {/* Workers */}
      <g className="a-walk-r" style={{ transformOrigin:"50px 128px" }}>
        <circle cx="50" cy="122" r="4" fill="#00C2FF" opacity=".8"/>
        <circle cx="50" cy="128" r="2.5" fill="#1A2A3A"/>
        <rect x="46" y="128" width="8" height="8" rx="2" fill="#1A2A3A" stroke="rgba(0,194,255,.5)" strokeWidth=".8"/>
      </g>
      <g className="a-walk-l" style={{ transformOrigin:"300px 238px" }}>
        <circle cx="300" cy="232" r="4" fill="#FF5252" opacity=".8"/>
        <circle cx="300" cy="238" r="2.5" fill="#2A1A1A"/>
        <rect x="296" y="238" width="8" height="8" rx="2" fill="#2A1A1A" stroke="rgba(255,82,82,.5)" strokeWidth=".8"/>
      </g>
      <g className="a-walk-r" style={{ transformOrigin:"80px 238px", animationDelay:"1.5s" }}>
        <circle cx="80" cy="232" r="4" fill="#4CAF50" opacity=".8"/>
        <circle cx="80" cy="238" r="2.5" fill="#0A1A0D"/>
        <rect x="76" y="238" width="8" height="8" rx="2" fill="#0A1A0D" stroke="rgba(76,175,80,.5)" strokeWidth=".8"/>
      </g>

      {/* Scan line overlay */}
      <rect x="0" y="0" width="358" height="3" fill="rgba(0,194,255,.25)"
        className="scan-overlay" style={{ position:"initial" }}>
        <animateMotion dur="4s" repeatCount="indefinite" path="M0,0 L0,420"/>
      </rect>
    </svg>
  );
}

// ─── SCREEN 1: LOADING ───────────────────────────────────────────────────────

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);
  const phases = ["Initializing colony systems…", "Loading underground maps…", "Syncing hero data…", "Ready to descend."];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        const next = p + (Math.random() * 4 + 1.5);
        if (next >= 100) { clearInterval(interval); setTimeout(onComplete, 600); return 100; }
        return next;
      });
    }, 80);
    const phaseInterval = setInterval(() => setPhase(p => Math.min(p+1, 3)), 900);
    return () => { clearInterval(interval); clearInterval(phaseInterval); };
  }, [onComplete]);

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0, scale:.95 }}
      style={{ position:"absolute", inset:0, background:"#0B1020", overflow:"hidden" }}
      className="grid-bg flex flex-col items-center justify-center">

      {/* Stars */}
      {Array.from({length:40}).map((_,i) => (
        <div key={i} style={{
          position:"absolute",
          left:`${(i*37)%98}%`, top:`${(i*53)%95}%`,
          width: i%4===0 ? 3 : 1.5, height: i%4===0 ? 3 : 1.5,
          background: i%5===0 ? G.gold : "rgba(255,255,255,.4)",
          borderRadius:"50%", animation:`glow-pulse ${1.5+(i%3)*.8}s ease-in-out infinite`,
          animationDelay:`${(i*.2)%3}s`
        }}/>
      ))}

      {/* Particles */}
      {Array.from({length:8}).map((_,i) => (
        <div key={i} style={{
          position:"absolute",
          left:`${15 + (i*12)%70}%`, bottom:"30%",
          width:3, height:3, borderRadius:"50%",
          background: i%2 ? G.gold : G.info,
          animation:`particle-rise ${2+i*.3}s ease-out infinite`,
          animationDelay:`${i*.4}s`, opacity:.7
        }}/>
      ))}

      {/* Colony silhouette */}
      <div style={{ width:220, height:120, marginBottom:32, position:"relative" }} className="a-float">
        <svg viewBox="0 0 220 120" style={{ width:"100%", height:"100%" }}>
          <defs>
            <linearGradient id="colony-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A2540"/>
              <stop offset="100%" stopColor="#0B1020"/>
            </linearGradient>
          </defs>
          {/* Ground */}
          <rect x="0" y="60" width="220" height="60" fill="url(#colony-grad)"/>
          <ellipse cx="110" cy="60" rx="110" ry="8" fill="#151B2F"/>
          {/* Buildings silhouette */}
          <rect x="20" y="30" width="50" height="32" rx="3" fill="#1E2A40"/>
          <rect x="25" y="24" width="10" height="8" rx="1" fill="#1A2438"/>
          <rect x="80" y="40" width="35" height="22" rx="2" fill="#192035"/>
          <rect x="120" y="35" width="45" height="27" rx="3" fill="#1E2A40"/>
          <rect x="170" y="44" width="30" height="18" rx="2" fill="#192035"/>
          {/* Windows glow */}
          {[[28,38],[38,38],[55,44],[85,48],[128,43],[143,43],[158,43],[175,50]].map(([x,y],i) => (
            <rect key={i} x={x} y={y} width="7" height="5" rx="1"
              fill={i%3===0 ? G.gold : i%3===1 ? G.info : "#4CAF50"}
              opacity=".7" className="a-flicker" style={{ animationDelay:`${i*.3}s` }}/>
          ))}
          {/* Entrance tunnel */}
          <ellipse cx="110" cy="60" rx="18" ry="10" fill="#090D1A"/>
          <ellipse cx="110" cy="60" rx="14" ry="7" fill="#070B16"/>
          {/* Glow under */}
          <ellipse cx="110" cy="115" rx="80" ry="15" fill="rgba(0,194,255,.06)" className="a-glow"/>
        </svg>
      </div>

      {/* Logo */}
      <div style={{ marginBottom:8, textAlign:"center" }}>
        <h1 style={{ fontSize:48, fontWeight:900, letterSpacing:".08em", lineHeight:1 }}
          className="gold-text">NADRA</h1>
        <p style={{ color:"rgba(212,175,55,.5)", fontSize:11, fontWeight:600, letterSpacing:".25em", marginTop:4 }}>
          UNDERGROUND EMPIRE
        </p>
      </div>

      {/* Loading bar */}
      <div style={{ width:260, marginTop:40 }}>
        <div style={{ height:3, background:"rgba(255,255,255,.08)", borderRadius:4,
          overflow:"hidden", marginBottom:10 }}>
          <div style={{ height:"100%", width:`${progress}%`, borderRadius:4, transition:"width .1s ease",
            background:`linear-gradient(90deg,${G.gold},${G.goldHi},${G.gold})`,
            boxShadow:`0 0 10px ${G.gold}88` }}/>
        </div>
        <div className="flex items-center justify-between">
          <p style={{ color:G.muted, fontSize:11, fontWeight:500 }}>{phases[phase]}</p>
          <p style={{ color:G.gold, fontSize:11, fontWeight:700 }}>{Math.floor(progress)}%</p>
        </div>
      </div>

      {/* Version */}
      <p style={{ position:"absolute", bottom:24, color:"rgba(122,130,153,.35)", fontSize:9,
        letterSpacing:".08em" }}>NADRA v1.0.0 · TELEGRAM MINI APP</p>
    </motion.div>
  );
}

// ─── SCREEN 2: LOGIN ─────────────────────────────────────────────────────────

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [lang, setLang] = useState<"en"|"uk">("en");
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0, x:-30 }}
      style={{ position:"absolute", inset:0, background:"#0B1020", overflow:"hidden" }} className="grid-bg">

      {/* Background art */}
      <div style={{ position:"absolute", inset:0, overflow:"hidden" }}>
        <div style={{ position:"absolute", top:"-10%", left:"-20%", width:"80%", height:"80%",
          background:"radial-gradient(circle,rgba(0,194,255,.06) 0%,transparent 70%)" }}/>
        <div style={{ position:"absolute", bottom:"-5%", right:"-15%", width:"70%", height:"70%",
          background:"radial-gradient(circle,rgba(212,175,55,.08) 0%,transparent 70%)" }}/>
      </div>

      {/* Colony background art */}
      <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"55%", overflow:"hidden", opacity:.4 }}>
        <svg viewBox="0 0 390 460" style={{ width:"100%", height:"100%" }}>
          <rect x="0" y="0" width="390" height="460" fill="#090D1A"/>
          {/* Underground layers */}
          <path d="M0 100 Q130 80 195 110 Q260 140 390 95 L390 460 L0 460Z" fill="#0D1424"/>
          <path d="M0 180 Q100 160 195 185 Q290 210 390 170 L390 460 L0 460Z" fill="#111828"/>
          <path d="M0 280 Q95 260 195 275 Q295 290 390 265 L390 460 L0 460Z" fill="#131B2E"/>
          {/* Building silhouettes */}
          {[[20,80,60,95],[120,60,50,85],[230,55,70,90],[320,75,55,88]].map(([x,y,w,h],i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill="#1A2236"/>
          ))}
          {/* Lights */}
          {[[30,90],[45,90],[95,80],[130,68],[180,74],[240,63],[260,63],[280,80],[330,82]].map(([x,y],i) => (
            <rect key={i} x={x} y={y} width="8" height="6" rx="1"
              fill={i%3===0 ? G.gold : i%3===1 ? G.info : "#4CAF50"}
              opacity=".5" className="a-flicker" style={{ animationDelay:`${i*.25}s` }}/>
          ))}
        </svg>
      </div>

      {/* Content */}
      <div style={{ position:"relative", zIndex:10, height:"100%", display:"flex",
        flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"0 32px" }}>

        {/* Logo */}
        <div style={{ marginBottom:48, textAlign:"center" }} className="a-float">
          <div style={{ width:64, height:64, borderRadius:16, margin:"0 auto 12px",
            background:`linear-gradient(135deg,#1A2540,#0D1828)`,
            border:`2px solid ${G.gold}88`, display:"flex", alignItems:"center",
            justifyContent:"center", boxShadow:`0 0 20px ${G.gold}44` }}>
            <span style={{ fontSize:28 }}>⛏</span>
          </div>
          <h1 style={{ fontSize:36, fontWeight:900, letterSpacing:".1em" }} className="gold-text">NADRA</h1>
          <p style={{ color:G.muted, fontSize:11, letterSpacing:".2em", fontWeight:600, marginTop:2 }}>
            UNDERGROUND EMPIRE
          </p>
        </div>

        {/* Telegram Profile Card */}
        <div style={{ width:"100%", background:"rgba(21,27,47,.9)",
          border:`1px solid rgba(255,255,255,.12)`, borderRadius:20, padding:20, marginBottom:16,
          backdropFilter:"blur(20px)" }} className="a-slide-up">
          <p style={{ color:G.muted, fontSize:11, fontWeight:600, letterSpacing:".08em",
            marginBottom:14, textAlign:"center" }}>CONNECTED AS</p>
          <div className="flex items-center gap-3">
            <div style={{ width:52, height:52, borderRadius:"50%",
              background:`linear-gradient(135deg,#1B3A5F,#0D1F35)`,
              border:`2px solid ${G.info}55`, display:"flex", alignItems:"center",
              justifyContent:"center", flexShrink:0, fontSize:22 }}>
              👤
            </div>
            <div>
              <p style={{ color:G.text, fontWeight:700, fontSize:16 }}>Commander Alex</p>
              <p style={{ color:G.muted, fontSize:12, fontWeight:500 }}>@alex_commander · Telegram</p>
            </div>
            <div style={{ marginLeft:"auto", background:"rgba(76,175,80,.15)",
              border:"1px solid rgba(76,175,80,.4)", borderRadius:20, padding:"4px 10px" }}>
              <span style={{ color:G.success, fontSize:10, fontWeight:700 }}>✓ VERIFIED</span>
            </div>
          </div>
        </div>

        {/* Language selector */}
        <div className="flex gap-3 mb-6">
          {[{ code:"en", flag:"🇬🇧", label:"English" }, { code:"uk", flag:"🇺🇦", label:"Українська" }].map(l => (
            <button key={l.code} onClick={() => setLang(l.code as "en"|"uk")}
              style={{ flex:1, padding:"10px 16px", borderRadius:12,
                background: lang===l.code ? `${G.gold}22` : "rgba(255,255,255,.04)",
                border: lang===l.code ? `1.5px solid ${G.gold}88` : "1px solid rgba(255,255,255,.1)",
                color: lang===l.code ? G.gold : G.muted, fontWeight:600, fontSize:13,
                transition:"all .2s" }} className="pressable">
              {l.flag} {l.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <button onClick={onLogin} style={{ width:"100%", padding:"16px", borderRadius:16,
          background:`linear-gradient(135deg,#B8963E,#FFD700 45%,#B8963E)`,
          color:"#0B1020", fontWeight:800, fontSize:16, letterSpacing:".04em",
          boxShadow:`0 6px 24px rgba(212,175,55,.4), 0 2px 8px rgba(0,0,0,.4)`,
          position:"relative", overflow:"hidden" }} className="pressable">
          <div className="a-shimmer" style={{ position:"absolute", inset:0 }}/>
          <span style={{ position:"relative" }}>⚔ BEGIN EXPEDITION</span>
        </button>

        <p style={{ color:"rgba(122,130,153,.4)", fontSize:10, marginTop:16, textAlign:"center",
          lineHeight:1.6 }}>
          By continuing, you agree to NADRA's Terms of Service.<br/>Your Telegram data is used only for authentication.
        </p>
      </div>
    </motion.div>
  );
}

// ─── SCREEN 3: COLONY ────────────────────────────────────────────────────────

function ColonyScreen({ onBuildingClick, onGacha }:
  { onBuildingClick:(b:Building)=>void; onGacha:()=>void }) {
  const [showTip, setShowTip] = useState(true);
  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", overflow:"hidden" }}>
      {/* Colony SVG */}
      <div style={{ flex:1, overflow:"hidden", position:"relative" }}>
        <ColonySVG onBuildingClick={onBuildingClick}/>
        {/* Tip banner */}
        <AnimatePresence>
          {showTip && (
            <motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-20 }}
              style={{ position:"absolute", top:8, left:12, right:12,
                background:"rgba(0,194,255,.12)", border:"1px solid rgba(0,194,255,.3)",
                borderRadius:10, padding:"8px 12px", display:"flex", alignItems:"center",
                justifyContent:"space-between" }}>
              <span style={{ color:G.info, fontSize:11, fontWeight:500 }}>
                <Info size={12} className="inline mr-1"/>Tap a building to upgrade or manage
              </span>
              <button onClick={() => setShowTip(false)}>
                <X size={14} style={{ color:G.muted }}/>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom action bar */}
      <div style={{ background:G.bg2, borderTop:`1px solid ${G.border}`,
        padding:"10px 12px", paddingBottom:76 }}>
        <div className="flex gap-2 mb-3">
          <div style={{ flex:1, background:"rgba(255,255,255,.04)", borderRadius:12,
            padding:"8px 12px", border:`1px solid rgba(212,175,55,.2)` }}>
            <p style={{ color:G.muted, fontSize:9, fontWeight:600, letterSpacing:".08em" }}>CARBONANCE</p>
            <p style={{ color:G.gold, fontWeight:800, fontSize:15 }}>48,200 <span style={{ fontSize:9, color:G.muted }}>+48/hr</span></p>
            <ProgressBar value={48200} max={80000} color={G.gold} height={3}/>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,.04)", borderRadius:12,
            padding:"8px 12px", border:"1px solid rgba(255,107,53,.2)" }}>
            <p style={{ color:G.muted, fontSize:9, fontWeight:600, letterSpacing:".08em" }}>ENERGY</p>
            <p style={{ color:"#FF6B35", fontWeight:800, fontSize:15 }}>3,840 <span style={{ fontSize:9, color:G.muted }}>+12/hr</span></p>
            <ProgressBar value={3840} max={10000} color="#FF6B35" height={3}/>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,.04)", borderRadius:12,
            padding:"8px 12px", border:`1px solid ${G.info}22` }}>
            <p style={{ color:G.muted, fontSize:9, fontWeight:600, letterSpacing:".08em" }}>CRYSTALS</p>
            <p style={{ color:G.info, fontWeight:800, fontSize:15 }}>920 <span style={{ fontSize:9, color:G.muted }}>+5/hr</span></p>
            <ProgressBar value={920} max={2000} color={G.info} height={3}/>
          </div>
        </div>
        <button onClick={onGacha} style={{ width:"100%", padding:"11px",
          background:`linear-gradient(135deg,#1A0A3A,#2A1050)`,
          border:`1px solid ${G.purple}66`, borderRadius:12, color:G.text,
          fontWeight:700, fontSize:13, display:"flex", alignItems:"center",
          justifyContent:"center", gap:8 }} className="pressable">
          <Star size={16} style={{ color:G.gold }} className="a-glow"/>
          SUMMON HEROES — 10× for 980 ⚡
          <ChevronRight size={14} style={{ color:G.muted }}/>
        </button>
      </div>
    </div>
  );
}

// ─── SCREEN 4: BUILDING MODAL ────────────────────────────────────────────────

function BuildingModal({ building, onClose }: { building:Building; onClose:()=>void }) {
  const glowColors: Record<string, string> = {
    "building-glow-blue": G.info,
    "building-glow-red": G.danger,
    "building-glow-green": G.success,
    "building-glow-purple": G.purple,
    "building-glow-gold": G.gold,
  };
  const gc = glowColors[building.glowClass] || G.gold;
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      style={{ position:"absolute", inset:0, background:"rgba(0,0,0,.75)",
        backdropFilter:"blur(8px)", zIndex:100, display:"flex", flexDirection:"column",
        justifyContent:"flex-end" }}>
      <motion.div initial={{ y:300 }} animate={{ y:0 }} exit={{ y:300 }}
        transition={{ type:"spring", damping:28, stiffness:300 }}
        style={{ background:G.bg2, borderRadius:"24px 24px 0 0",
          border:`1px solid rgba(255,255,255,.1)`, maxHeight:"85%", overflow:"auto" }}
        className="scroll-hide">

        {/* Handle */}
        <div style={{ width:40, height:4, background:"rgba(255,255,255,.2)",
          borderRadius:2, margin:"12px auto" }}/>

        {/* Header art */}
        <div style={{ height:140, margin:"0 16px 16px",
          background:`linear-gradient(135deg,${building.color},rgba(11,16,32,.8))`,
          borderRadius:16, border:`1.5px solid ${gc}44`, position:"relative",
          overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ position:"absolute", inset:0,
            background:`radial-gradient(circle at 50% 50%,${gc}22,transparent 70%)` }}
            className="a-glow"/>
          <div style={{ fontSize:56, filter:`drop-shadow(0 0 12px ${gc}88)` }} className="a-float">
            {building.id===1?"🏛":building.id===2?"⚔":building.id===3?"⚙":building.id===4?"🧪":"📦"}
          </div>
          <div style={{ position:"absolute", bottom:12, right:12 }}>
            <span style={{ background:`${gc}22`, border:`1px solid ${gc}55`,
              borderRadius:8, padding:"4px 10px", color:gc,
              fontSize:11, fontWeight:700 }}>LVL {building.level}</span>
          </div>
          <button onClick={onClose} style={{ position:"absolute", top:10, right:10,
            background:"rgba(0,0,0,.5)", borderRadius:20, padding:6 }} className="pressable">
            <X size={16} style={{ color:G.muted }}/>
          </button>
        </div>

        <div style={{ padding:"0 16px 28px" }}>
          <div className="flex items-start justify-between mb-2">
            <div>
              <h2 style={{ color:G.text, fontWeight:800, fontSize:20 }}>{building.name}</h2>
              <p style={{ color:G.muted, fontSize:12, marginTop:2 }}>{building.desc}</p>
            </div>
          </div>

          {/* Stats */}
          <div style={{ background:"rgba(255,255,255,.04)", borderRadius:14,
            padding:14, marginBottom:14, border:`1px solid rgba(255,255,255,.08)` }}>
            <StatRow label="Current Production" value={building.production} color={gc}
              icon={<TrendingUp size={12} style={{ color:gc }}/>}/>
            <StatRow label="Current Level" value={`Level ${building.level}`} color={G.text}/>
            <StatRow label="Next Level Production" value={building.production.replace(/\d+/, n => String(Math.floor(Number(n)*1.3)))} color={G.success}
              icon={<ChevronUp size={12} style={{ color:G.success }}/>}/>
          </div>

          {/* Progress */}
          <div style={{ marginBottom:14 }}>
            <div className="flex justify-between mb-1.5">
              <span style={{ color:G.muted, fontSize:11, fontWeight:600 }}>UPGRADE PROGRESS</span>
              <span style={{ color:G.gold, fontSize:11, fontWeight:700 }}>68%</span>
            </div>
            <ProgressBar value={68} max={100} color={gc} height={8}/>
          </div>

          {/* Cost */}
          <div style={{ background:"rgba(212,175,55,.06)", border:`1px solid ${G.gold}33`,
            borderRadius:12, padding:12, marginBottom:16 }}>
            <p style={{ color:G.muted, fontSize:10, fontWeight:700, letterSpacing:".08em",
              marginBottom:8 }}>UPGRADE COST — LEVEL {building.level+1}</p>
            <div className="flex gap-4">
              <span style={{ color:G.gold, fontWeight:700, fontSize:14 }}>
                ⚫ {building.upgradeCarb.toLocaleString()} Carb
              </span>
              <span style={{ color:G.gold, fontWeight:700, fontSize:14 }}>
                ⚡ {building.upgradeGold.toLocaleString()} Energy
              </span>
            </div>
          </div>

          <GoldBtn size="lg" onClick={onClose}>
            ⬆ UPGRADE TO LEVEL {building.level + 1}
          </GoldBtn>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── SCREEN 5: HEROES ────────────────────────────────────────────────────────

function HeroesScreen({ onHeroClick }: { onHeroClick:(h:Hero)=>void }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All","Miner","Engineer","Scout","Scientist","Archaeologist"];
  const filtered = filter==="All" ? HEROES : HEROES.filter(h => h.profession===filter);

  return (
    <div style={{ height:"100%", overflow:"auto", paddingBottom:76 }} className="scroll-hide">
      <div style={{ padding:"12px 14px 0" }}>
        <SectionHeader title="Hero Collection" action="Summon" />
        <p style={{ color:G.muted, fontSize:12, marginBottom:12 }}>
          {HEROES.length} heroes · Power {HEROES.reduce((a,h) => a+h.power,0).toLocaleString()} total
        </p>

        {/* Filters */}
        <div style={{ display:"flex", gap:6, overflowX:"auto", paddingBottom:10, marginBottom:4 }}
          className="scroll-hide">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ flexShrink:0, padding:"6px 14px", borderRadius:20,
                background: filter===f ? `linear-gradient(135deg,#B8963E,#FFD700)` : "rgba(255,255,255,.06)",
                border: filter===f ? "none" : "1px solid rgba(255,255,255,.1)",
                color: filter===f ? "#0B1020" : G.muted,
                fontWeight:700, fontSize:11, letterSpacing:".04em", transition:"all .2s" }}
              className="pressable">
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr",
        gap:10, padding:"8px 14px" }}>
        {filtered.map(hero => (
          <motion.div key={hero.id} layout onClick={() => onHeroClick(hero)}
            whileTap={{ scale:.94 }}
            style={{ borderRadius:16, overflow:"hidden", cursor:"pointer",
              background:"rgba(255,255,255,.03)" }}
            className={`rarity-${hero.rarity}`}>
            {/* Portrait */}
            <div style={{ height:130, background:hero.bg, position:"relative",
              display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ position:"absolute", inset:0,
                background:`radial-gradient(circle at 50% 60%,${hero.color}18,transparent 70%)` }}
                className="a-glow"/>
              {/* Hero silhouette */}
              <div style={{ fontSize:56, filter:`drop-shadow(0 0 12px ${hero.color}88)` }} className="a-float">
                {hero.profession==="Scout"?"🗡":hero.profession==="Miner"?"⛏":
                  hero.profession==="Scientist"?"🧪":hero.profession==="Engineer"?"⚙":
                  hero.profession==="Archaeologist"?"🏺":"👤"}
              </div>
              {/* Power badge */}
              <div style={{ position:"absolute", top:8, right:8,
                background:"rgba(0,0,0,.6)", borderRadius:8, padding:"3px 7px",
                border:"1px solid rgba(255,255,255,.15)" }}>
                <span style={{ color:G.gold, fontSize:10, fontWeight:800 }}>
                  ⚡{hero.power.toLocaleString()}
                </span>
              </div>
              {/* Element badge */}
              <div style={{ position:"absolute", top:8, left:8,
                background:`${hero.color}22`, borderRadius:8, padding:"3px 7px",
                border:`1px solid ${hero.color}44` }}>
                <span style={{ color:hero.color, fontSize:9, fontWeight:700 }}>{hero.element}</span>
              </div>
            </div>

            {/* Info */}
            <div style={{ padding:"10px 12px 12px", background:G.bg2 }}>
              <div className="flex items-start justify-between mb-1">
                <p style={{ color:G.text, fontWeight:700, fontSize:13, lineHeight:1.2 }}>{hero.name}</p>
                <span style={{ color:G.muted, fontSize:10, fontWeight:600 }}>Lv.{hero.level}</span>
              </div>
              <p style={{ color:hero.color, fontSize:10, fontWeight:600, marginBottom:6 }}>{hero.profession}</p>
              <RarityBadge rarity={hero.rarity}/>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── SCREEN 6: HERO DETAIL ───────────────────────────────────────────────────

function HeroModal({ hero, onClose }: { hero:Hero; onClose:()=>void }) {
  const [tab, setTab] = useState<"stats"|"skills"|"bio">("stats");
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      style={{ position:"absolute", inset:0, background:G.bg, zIndex:100, overflow:"auto" }}
      className="scroll-hide">

      {/* Portrait header */}
      <div style={{ height:280, position:"relative", background:hero.bg, overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0,
          background:`radial-gradient(circle at 50% 80%,${hero.color}25,transparent 65%)` }}
          className="a-glow"/>
        {/* Decorative rings */}
        <div style={{ position:"absolute", bottom:40, left:"50%", transform:"translateX(-50%)",
          width:200, height:200, borderRadius:"50%",
          border:`1px solid ${hero.color}22` }} className="a-spin-slow"/>
        <div style={{ position:"absolute", bottom:60, left:"50%", transform:"translateX(-50%)",
          width:140, height:140, borderRadius:"50%",
          border:`1px solid ${hero.color}33` }} className="a-counter-spin"/>
        {/* Hero icon */}
        <div style={{ position:"absolute", bottom:30, left:"50%", transform:"translateX(-50%)",
          fontSize:100, filter:`drop-shadow(0 0 20px ${hero.color}99)` }} className="a-float">
          {hero.profession==="Scout"?"🗡":hero.profession==="Miner"?"⛏":
            hero.profession==="Scientist"?"🧪":hero.profession==="Engineer"?"⚙":
            hero.profession==="Archaeologist"?"🏺":"👤"}
        </div>
        {/* Back */}
        <button onClick={onClose} style={{ position:"absolute", top:16, left:16,
          background:"rgba(0,0,0,.5)", borderRadius:20, padding:8, zIndex:10 }} className="pressable">
          <ArrowLeft size={18} style={{ color:G.text }}/>
        </button>
        {/* Rarity + name overlay */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0,
          background:"linear-gradient(transparent,rgba(11,16,32,.95))", padding:"24px 20px 16px" }}>
          <div className="flex items-end justify-between">
            <div>
              <RarityBadge rarity={hero.rarity}/>
              <h2 style={{ color:G.text, fontWeight:800, fontSize:22, marginTop:4 }}>{hero.name}</h2>
              <p style={{ color:hero.color, fontWeight:600, fontSize:13 }}>{hero.profession} · {hero.element}</p>
            </div>
            <div style={{ textAlign:"right" }}>
              <p style={{ color:G.muted, fontSize:10, fontWeight:600 }}>POWER</p>
              <p style={{ fontWeight:900, fontSize:22 }} className="gold-text">{hero.power.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", borderBottom:`1px solid ${G.border}`,
        background:G.bg2, position:"sticky", top:0, zIndex:5 }}>
        {(["stats","skills","bio"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ flex:1, padding:"12px",
            color: tab===t ? G.gold : G.muted, fontWeight:700, fontSize:12,
            letterSpacing:".06em", textTransform:"uppercase",
            borderBottom: tab===t ? `2px solid ${G.gold}` : "2px solid transparent",
            transition:"all .2s" }}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ padding:"16px 16px 100px" }}>
        {tab==="stats" && (
          <>
            {/* Level */}
            <div style={{ background:"rgba(255,255,255,.04)", borderRadius:14,
              padding:14, marginBottom:14, border:"1px solid rgba(255,255,255,.08)" }}>
              <div className="flex justify-between items-center mb-8px">
                <span style={{ color:G.muted, fontSize:11, fontWeight:700 }}>LEVEL {hero.level} / 60</span>
                <span style={{ color:G.gold, fontSize:11, fontWeight:700 }}>
                  {Math.floor(hero.power * 0.68).toLocaleString()} / {Math.floor(hero.power * 0.8).toLocaleString()} XP
                </span>
              </div>
              <ProgressBar value={hero.power * 0.68} max={hero.power * 0.8} color={hero.color} height={6}/>
            </div>

            {/* Core stats */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:14 }}>
              {[
                { label:"HP", value:hero.hp.toLocaleString(), color:G.success, icon:"❤" },
                { label:"ATK", value:hero.atk.toLocaleString(), color:G.danger, icon:"⚔" },
                { label:"DEF", value:hero.def.toLocaleString(), color:G.info, icon:"🛡" },
                { label:"SPD", value:hero.spd, color:G.purple, icon:"💨" },
              ].map(s => (
                <div key={s.label} style={{ background:"rgba(255,255,255,.04)",
                  borderRadius:12, padding:"12px 14px", border:"1px solid rgba(255,255,255,.06)" }}>
                  <p style={{ color:G.muted, fontSize:10, fontWeight:600, marginBottom:4 }}>
                    {s.icon} {s.label}
                  </p>
                  <p style={{ color:s.color, fontWeight:800, fontSize:20 }}>{s.value}</p>
                  <ProgressBar value={Number(String(s.value).replace(/,/g,""))} max={12000} color={s.color} height={3}/>
                </div>
              ))}
            </div>

            {/* Equipment */}
            <p style={{ color:G.muted, fontSize:11, fontWeight:700, letterSpacing:".08em", marginBottom:10 }}>
              EQUIPMENT SLOTS
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8 }}>
              {["Weapon","Armor","Accessory","Relic"].map((s,i) => (
                <div key={s} style={{ aspectRatio:"1", borderRadius:12,
                  background: i < 2 ? `${hero.color}15` : "rgba(255,255,255,.03)",
                  border: i < 2 ? `1.5px solid ${hero.color}44` : "1px dashed rgba(255,255,255,.15)",
                  display:"flex", flexDirection:"column", alignItems:"center",
                  justifyContent:"center", gap:4 }}>
                  <span style={{ fontSize:20 }}>
                    {i===0?"⚔":i===1?"🛡":i===2?"💍":"🔮"}
                  </span>
                  <span style={{ fontSize:8, color: i<2 ? hero.color : G.muted, fontWeight:600 }}>
                    {i<2 ? (i===0?"Plasma Drill":"Alloy Vest") : s}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {tab==="skills" && (
          <div>
            <div style={{ background:`${hero.color}12`, border:`1.5px solid ${hero.color}44`,
              borderRadius:16, padding:16, marginBottom:12 }}>
              <div className="flex items-center gap-3 mb-8px">
                <div style={{ width:36, height:36, borderRadius:10, background:`${hero.color}22`,
                  border:`1px solid ${hero.color}55`, display:"flex", alignItems:"center",
                  justifyContent:"center", fontSize:18 }}>⚡</div>
                <div>
                  <p style={{ color:G.text, fontWeight:700, fontSize:14 }}>
                    {hero.skill.split("—")[0].trim()}
                  </p>
                  <span style={{ background:`${hero.color}22`, border:`1px solid ${hero.color}44`,
                    borderRadius:6, padding:"2px 8px", color:hero.color,
                    fontSize:10, fontWeight:700 }}>ACTIVE</span>
                </div>
              </div>
              <p style={{ color:G.muted, fontSize:13, lineHeight:1.6 }}>
                {hero.skill.split("—")[1]?.trim()}
              </p>
            </div>
            <div style={{ background:"rgba(255,255,255,.04)", border:"1px dashed rgba(255,255,255,.1)",
              borderRadius:16, padding:16, textAlign:"center" }}>
              <Lock size={24} style={{ color:G.muted, margin:"0 auto 8px" }}/>
              <p style={{ color:G.muted, fontSize:12 }}>Unlock Passive Skill at Level 50</p>
            </div>
          </div>
        )}

        {tab==="bio" && (
          <div style={{ color:G.text, fontSize:13, lineHeight:1.8,
            background:"rgba(255,255,255,.04)", borderRadius:14, padding:16,
            border:"1px solid rgba(255,255,255,.08)" }}>
            <p style={{ color:hero.color, fontWeight:700, fontSize:11,
              letterSpacing:".1em", marginBottom:10 }}>FIELD REPORT · BIOGRAPHY</p>
            <p>{hero.bio}</p>
          </div>
        )}
      </div>

      {/* Sticky upgrade button */}
      <div style={{ position:"sticky", bottom:0, padding:"12px 16px 24px",
        background:`linear-gradient(transparent,${G.bg} 30%)` }}>
        <GoldBtn size="lg">⬆ UPGRADE — 480 Energy</GoldBtn>
      </div>
    </motion.div>
  );
}

// ─── SCREEN 7: MAP ───────────────────────────────────────────────────────────

function MapScreen({ onExpeditionClick }: { onExpeditionClick:(r:Region)=>void }) {
  const [selected, setSelected] = useState<Region|null>(null);

  return (
    <div style={{ height:"100%", overflow:"auto", paddingBottom:76 }} className="scroll-hide">
      <div style={{ padding:"12px 14px 0" }}>
        <SectionHeader title="Underground World" action="Legend"/>
        <p style={{ color:G.muted, fontSize:12, marginBottom:10 }}>Explore regions · Send expeditions</p>
      </div>

      {/* Map SVG */}
      <div style={{ margin:"0 14px", borderRadius:16, overflow:"hidden",
        border:`1px solid rgba(255,255,255,.1)`, background:"#080C18", position:"relative" }}>
        <svg viewBox="0 0 358 460" style={{ width:"100%", display:"block" }}>
          <defs>
            <filter id="region-glow">
              <feGaussianBlur stdDeviation="6" result="blur"/>
              <feComposite in="SourceGraphic" in2="blur" operator="over"/>
            </filter>
            <pattern id="map-grid" patternUnits="userSpaceOnUse" width="24" height="24">
              <path d="M24 0L0 0 0 24" fill="none" stroke="rgba(255,255,255,.04)" strokeWidth="1"/>
            </pattern>
          </defs>

          <rect width="358" height="460" fill="#080C18"/>
          <rect width="358" height="460" fill="url(#map-grid)"/>

          {/* Connection paths */}
          <path d="M90 130 Q140 160 190 195" stroke="rgba(255,255,255,.1)" strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>
          <path d="M280 110 Q240 150 190 195" stroke="rgba(255,255,255,.1)" strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>
          <path d="M90 270 Q140 232 190 195" stroke="rgba(255,255,255,.1)" strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>
          <path d="M90 270 Q90 330 90 390" stroke="rgba(255,255,255,.06)" strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>
          <path d="M280 255 Q280 318 280 380" stroke="rgba(255,255,255,.06)" strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>

          {REGIONS.map(r => {
            const isSelected = selected?.id === r.id;
            const alpha = r.locked ? ".25" : ".7";
            return (
              <g key={r.id} onClick={() => !r.locked && setSelected(isSelected ? null : r)}
                style={{ cursor: r.locked ? "default" : "pointer" }}>
                {/* Glow behind region */}
                {!r.locked && (
                  <ellipse cx={r.cx} cy={r.cy} rx={r.rx+8} ry={r.ry+8}
                    fill={r.color} opacity=".15" className="a-glow"/>
                )}
                {/* Region blob */}
                <ellipse cx={r.cx} cy={r.cy} rx={r.rx} ry={r.ry}
                  fill={r.color} opacity={r.locked ? ".15" : isSelected ? ".55" : ".35"}
                  stroke={isSelected ? r.color : r.locked ? "rgba(255,255,255,.08)" : `${r.color}88`}
                  strokeWidth={isSelected ? "2" : "1"}/>

                {/* Fog overlay for locked */}
                {r.locked && (
                  <ellipse cx={r.cx} cy={r.cy} rx={r.rx} ry={r.ry}
                    fill="url(#rock-pattern)" opacity=".4"/>
                )}

                {/* Lock icon */}
                {r.locked && (
                  <text x={r.cx} y={r.cy+2} textAnchor="middle" dominantBaseline="middle"
                    style={{ fontSize:18, fill:"rgba(255,255,255,.25)" }}>🔒</text>
                )}

                {/* Completion arc */}
                {!r.locked && r.completion > 0 && (
                  <text x={r.cx} y={r.cy-r.ry-10} textAnchor="middle"
                    style={{ fill:r.color, fontSize:9, fontWeight:700 }}>
                    {r.completion}%
                  </text>
                )}

                {/* Region name */}
                <text x={r.cx} y={r.cy + r.ry + 14} textAnchor="middle"
                  style={{ fill: r.locked ? "rgba(255,255,255,.25)" : G.text,
                    fontSize:9, fontWeight:700, letterSpacing:".04em" }}>
                  {r.name.toUpperCase()}
                </text>

                {/* Expedition marker */}
                {!r.locked && (
                  <circle cx={r.cx+r.rx-8} cy={r.cy-r.ry+8} r="5"
                    fill={G.gold} opacity=".85" className="a-glow">
                    <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values=".85;.4;.85" dur="2s" repeatCount="indefinite"/>
                  </circle>
                )}
              </g>
            );
          })}

          {/* Center marker */}
          <circle cx="190" cy="195" r="8" fill={G.gold} opacity=".9" className="a-glow"/>
          <text x="190" y="215" textAnchor="middle" style={{ fill:G.gold, fontSize:8, fontWeight:700 }}>BASE</text>
        </svg>

        {/* Scan overlay */}
        <div className="scan-overlay" style={{ top:0 }}/>
      </div>

      {/* Selected region info */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:10 }}
            style={{ margin:"10px 14px 0", background:`${selected.color}18`,
              border:`1.5px solid ${selected.color}55`, borderRadius:16, padding:14 }}>
            <div className="flex items-center justify-between mb-10px">
              <h3 style={{ color:G.text, fontWeight:700, fontSize:15 }}>{selected.name}</h3>
              <span style={{ color:selected.color, fontSize:11, fontWeight:700,
                background:`${selected.color}22`, borderRadius:8, padding:"3px 8px" }}>
                {selected.completion}% Explored
              </span>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:12 }}>
              {[
                { label:"RISK", value:selected.riskLevel, color:selected.riskLevel==="Low"?G.success:selected.riskLevel==="Medium"?G.gold:G.danger },
                { label:"DURATION", value:selected.duration, color:G.info },
                { label:"REWARD", value:selected.reward.split(" ").slice(0,2).join(" "), color:G.gold },
              ].map(s => (
                <div key={s.label} style={{ background:"rgba(255,255,255,.04)", borderRadius:10, padding:10, textAlign:"center" }}>
                  <p style={{ color:G.muted, fontSize:8, fontWeight:700, letterSpacing:".06em" }}>{s.label}</p>
                  <p style={{ color:s.color, fontWeight:700, fontSize:11, marginTop:3 }}>{s.value}</p>
                </div>
              ))}
            </div>
            <GoldBtn size="sm" onClick={() => onExpeditionClick(selected)}>
              <Play size={12} className="inline mr-1"/>Send Expedition
            </GoldBtn>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Region list */}
      <div style={{ padding:"14px" }}>
        <SectionHeader title="All Regions"/>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {REGIONS.map(r => (
            <div key={r.id} onClick={() => !r.locked && setSelected(r)}
              style={{ background: r.locked ? "rgba(255,255,255,.02)" : `${r.color}10`,
                border:`1px solid ${r.locked ? "rgba(255,255,255,.06)" : r.color+"33"}`,
                borderRadius:12, padding:"10px 14px", display:"flex",
                alignItems:"center", gap:12, cursor: r.locked ? "default" : "pointer",
                opacity: r.locked ? .5 : 1 }} className={r.locked ? "" : "pressable"}>
              <div style={{ width:36, height:36, borderRadius:10, background:`${r.color}22`,
                border:`1px solid ${r.color}44`, display:"flex", alignItems:"center",
                justifyContent:"center", fontSize:18, flexShrink:0 }}>
                {r.locked ? "🔒" : r.id===1?"⛏":r.id===2?"💎":r.id===3?"🌋":r.id===4?"🏛":"🌿"}
              </div>
              <div style={{ flex:1 }}>
                <p style={{ color:G.text, fontWeight:700, fontSize:13 }}>{r.name}</p>
                <p style={{ color:G.muted, fontSize:11 }}>
                  {r.locked ? "Locked · Higher HQ level required" : `${r.completion}% complete · ${r.duration} expedition`}
                </p>
              </div>
              {!r.locked && <ChevronRight size={16} style={{ color:G.muted }}/>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN 8: EXPEDITION ────────────────────────────────────────────────────

function ExpeditionModal({ region, onClose }: { region:Region; onClose:()=>void }) {
  const [slots, setSlots] = useState<(Hero|null)[]>([HEROES[0], HEROES[1], null, null]);
  const teamPower = slots.reduce((a,h) => a + (h?.power||0), 0);

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      style={{ position:"absolute", inset:0, background:"rgba(0,0,0,.8)",
        backdropFilter:"blur(10px)", zIndex:100, display:"flex", flexDirection:"column",
        justifyContent:"flex-end" }}>
      <motion.div initial={{ y:400 }} animate={{ y:0 }} exit={{ y:400 }}
        transition={{ type:"spring", damping:26, stiffness:280 }}
        style={{ background:G.bg2, borderRadius:"24px 24px 0 0",
          border:`1px solid ${G.border}`, maxHeight:"82%", overflow:"auto" }}
        className="scroll-hide">
        <div style={{ width:40, height:4, background:"rgba(255,255,255,.2)",
          borderRadius:2, margin:"12px auto" }}/>

        <div style={{ padding:"0 16px 32px" }}>
          {/* Mission header */}
          <div style={{ background:`${region.color}18`, border:`1.5px solid ${region.color}44`,
            borderRadius:16, padding:14, marginBottom:16, position:"relative" }}>
            <button onClick={onClose} style={{ position:"absolute", top:12, right:12,
              background:"rgba(0,0,0,.4)", borderRadius:20, padding:5 }} className="pressable">
              <X size={14} style={{ color:G.muted }}/>
            </button>
            <h2 style={{ color:G.text, fontWeight:800, fontSize:18, marginBottom:2 }}>
              Expedition: {region.name}
            </h2>
            <div className="flex gap-4 mt-2">
              {[
                { l:"Risk", v:region.riskLevel, c:region.riskLevel==="Low"?G.success:G.danger },
                { l:"Duration", v:region.duration, c:G.info },
                { l:"Reward", v:region.reward, c:G.gold },
              ].map(s => (
                <div key={s.l}>
                  <p style={{ color:G.muted, fontSize:9, fontWeight:700 }}>{s.l.toUpperCase()}</p>
                  <p style={{ color:s.c, fontWeight:700, fontSize:12 }}>{s.v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team slots */}
          <p style={{ color:G.muted, fontSize:11, fontWeight:700, letterSpacing:".08em",
            marginBottom:10 }}>EXPEDITION TEAM ({slots.filter(Boolean).length}/4)</p>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:8, marginBottom:14 }}>
            {slots.map((h, i) => (
              <div key={i} style={{ aspectRatio:"1", borderRadius:14,
                background: h ? h.bg : "rgba(255,255,255,.03)",
                border: h ? `1.5px solid ${h.color}55` : "1.5px dashed rgba(255,255,255,.12)",
                display:"flex", flexDirection:"column", alignItems:"center",
                justifyContent:"center", gap:4, position:"relative", overflow:"hidden" }}>
                {h ? (
                  <>
                    <div style={{ position:"absolute", inset:0,
                      background:`radial-gradient(circle,${h.color}15,transparent 70%)` }}/>
                    <span style={{ fontSize:28, position:"relative" }}>
                      {h.profession==="Scout"?"🗡":h.profession==="Miner"?"⛏":
                        h.profession==="Scientist"?"🧪":h.profession==="Engineer"?"⚙":"🏺"}
                    </span>
                    <span style={{ color:h.color, fontSize:8, fontWeight:700,
                      position:"relative", textAlign:"center", paddingHorizontal:2 }}>
                      {h.name.split(" ")[0]}
                    </span>
                    <button onClick={() => setSlots(s => { const n=[...s]; n[i]=null; return n; })}
                      style={{ position:"absolute", top:4, right:4,
                        background:"rgba(0,0,0,.5)", borderRadius:"50%", width:16, height:16,
                        display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <X size={8} style={{ color:G.muted }}/>
                    </button>
                  </>
                ) : (
                  <>
                    <Plus size={20} style={{ color:"rgba(255,255,255,.2)" }}/>
                    <span style={{ color:"rgba(255,255,255,.2)", fontSize:8 }}>Add Hero</span>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Available heroes */}
          <p style={{ color:G.muted, fontSize:11, fontWeight:700, marginBottom:8 }}>AVAILABLE HEROES</p>
          <div style={{ display:"flex", gap:8, overflowX:"auto", paddingBottom:8 }} className="scroll-hide">
            {HEROES.map(h => (
              <div key={h.id} onClick={() => {
                const empty = slots.findIndex(s => !s);
                if (empty >= 0 && !slots.includes(h)) {
                  setSlots(s => { const n=[...s]; n[empty]=h; return n; });
                }
              }} style={{ flexShrink:0, width:64, height:80, borderRadius:12,
                background: slots.includes(h) ? `${h.color}25` : h.bg,
                border:`1.5px solid ${slots.includes(h) ? h.color : h.color+"44"}`,
                display:"flex", flexDirection:"column", alignItems:"center",
                justifyContent:"center", gap:3, opacity: slots.includes(h) ? .4 : 1,
                cursor: slots.includes(h) ? "default" : "pointer" }}
                className={slots.includes(h) ? "" : "pressable"}>
                <span style={{ fontSize:24 }}>
                  {h.profession==="Scout"?"🗡":h.profession==="Miner"?"⛏":
                    h.profession==="Scientist"?"🧪":h.profession==="Engineer"?"⚙":"🏺"}
                </span>
                <span style={{ color:h.color, fontSize:8, fontWeight:700, textAlign:"center" }}>
                  Lv.{h.level}
                </span>
                {slots.includes(h) && <Check size={12} style={{ color:h.color }}/>}
              </div>
            ))}
          </div>

          {/* Team power + start */}
          <div style={{ background:"rgba(212,175,55,.08)", border:`1px solid ${G.gold}33`,
            borderRadius:12, padding:"10px 14px", marginTop:14, marginBottom:14,
            display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <span style={{ color:G.muted, fontSize:12 }}>Team Power</span>
            <span style={{ color:G.gold, fontWeight:800, fontSize:18 }}>⚡ {teamPower.toLocaleString()}</span>
          </div>

          <GoldBtn size="lg" disabled={slots.filter(Boolean).length === 0} onClick={onClose}>
            <Play size={14} className="inline mr-2"/>LAUNCH EXPEDITION — {region.duration}
          </GoldBtn>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── SCREEN 9: STORY ─────────────────────────────────────────────────────────

function StoryScreen() {
  const [act, setAct] = useState(1);
  const [choice, setChoice] = useState<string|null>(null);
  const acts = [
    { n:1, title:"The Descent", status:"active", progress:60 },
    { n:2, title:"First Contact", status:"locked", progress:0 },
    { n:3, title:"The Deep Signal", status:"locked", progress:0 },
  ];
  const dialogue = [
    { speaker:"Dr. Mira Ko", text:"Commander, our seismic sensors detected something. A pattern in the rock. It's not natural.", side:"left" },
    { speaker:"Commander Alex", text:"Define 'not natural', Doctor. We're 800 meters underground.", side:"right" },
    { speaker:"Dr. Mira Ko", text:"The vibrations are rhythmic. 7.3 seconds apart. Something down there is... counting.", side:"left" },
  ];

  return (
    <div style={{ height:"100%", overflow:"auto", paddingBottom:76 }} className="scroll-hide">
      {/* Acts */}
      <div style={{ padding:"12px 14px 0" }}>
        <SectionHeader title="Story Journal" action="Lore Entries"/>
        <div style={{ display:"flex", gap:8, marginBottom:14 }}>
          {acts.map(a => (
            <button key={a.n} onClick={() => a.status==="active" && setAct(a.n)}
              style={{ flex:1, padding:"10px 8px", borderRadius:12, textAlign:"left",
                background: act===a.n ? `${G.gold}15` : "rgba(255,255,255,.04)",
                border: act===a.n ? `1.5px solid ${G.gold}66` : "1px solid rgba(255,255,255,.08)",
                opacity: a.status==="locked" ? .4 : 1,
                cursor: a.status==="locked" ? "default" : "pointer" }}>
              <p style={{ color:a.status==="locked"?G.muted:G.text, fontSize:10, fontWeight:700,
                letterSpacing:".04em" }}>ACT {a.n}</p>
              <p style={{ color:act===a.n?G.gold:G.muted, fontSize:11, fontWeight:600,
                marginTop:2, lineHeight:1.3 }}>{a.title}</p>
              {a.status==="active" && (
                <div style={{ marginTop:6 }}>
                  <ProgressBar value={a.progress} max={100} color={G.gold} height={3}/>
                </div>
              )}
              {a.status==="locked" && <Lock size={12} style={{ color:G.muted, marginTop:4 }}/>}
            </button>
          ))}
        </div>
      </div>

      {/* Chapter marker */}
      <div style={{ margin:"0 14px 14px", background:`${G.gold}12`,
        border:`1px solid ${G.gold}33`, borderRadius:12, padding:"8px 14px",
        display:"flex", alignItems:"center", gap:10 }}>
        <BookOpen size={16} style={{ color:G.gold }}/>
        <div>
          <p style={{ color:G.gold, fontWeight:700, fontSize:12 }}>Chapter 3: Strange Signals</p>
          <p style={{ color:G.muted, fontSize:11 }}>Day 47 of the Descent · Crystal Caverns perimeter</p>
        </div>
      </div>

      {/* Dialogue */}
      <div style={{ padding:"0 14px", display:"flex", flexDirection:"column", gap:10 }}>
        {dialogue.map((d, i) => (
          <motion.div key={i} initial={{ opacity:0, x: d.side==="left"?-20:20 }}
            animate={{ opacity:1, x:0 }} transition={{ delay:i*.15 }}
            style={{ display:"flex", flexDirection: d.side==="right" ? "row-reverse" : "row",
              gap:10, alignItems:"flex-end" }}>
            <div style={{ width:32, height:32, borderRadius:"50%", flexShrink:0,
              background: d.side==="left" ? G.purple+"22" : G.info+"22",
              border:`1.5px solid ${d.side==="left"?G.purple:G.info}55`,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>
              {d.side==="left" ? "🧪" : "👤"}
            </div>
            <div style={{ maxWidth:"72%" }}>
              <p style={{ color:G.muted, fontSize:9, fontWeight:700, marginBottom:4,
                textAlign: d.side==="right" ? "right" : "left" }}>{d.speaker}</p>
              <div style={{ background: d.side==="left" ? "rgba(155,89,182,.12)" : "rgba(0,194,255,.1)",
                border:`1px solid ${d.side==="left" ? G.purple+"33" : G.info+"33"}`,
                borderRadius: d.side==="left" ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
                padding:"10px 12px" }}>
                <p style={{ color:G.text, fontSize:13, lineHeight:1.6 }}>{d.text}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Choice cards */}
      {!choice && (
        <div style={{ padding:"16px 14px" }}>
          <p style={{ color:G.gold, fontSize:11, fontWeight:700, letterSpacing:".08em",
            marginBottom:10 }}>COMMANDER DECISION</p>
          {[
            { id:"investigate", text:"\"Dispatch a scout team immediately. We need to know what that signal is.\"", icon:"🗡" },
            { id:"wait", text:"\"Hold position. We secure the current level before going deeper.\"", icon:"🛡" },
            { id:"ignore", text:"\"Natural interference. Log it and continue standard operations.\"", icon:"📋" },
          ].map(c => (
            <button key={c.id} onClick={() => setChoice(c.id)}
              style={{ width:"100%", padding:"12px 14px", borderRadius:14, marginBottom:8,
                background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.1)",
                textAlign:"left", display:"flex", alignItems:"center", gap:10, color:G.text,
                fontSize:13, lineHeight:1.5, transition:"all .2s" }} className="pressable">
              <span style={{ fontSize:20 }}>{c.icon}</span>
              <span>{c.text}</span>
            </button>
          ))}
        </div>
      )}

      {choice && (
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          style={{ margin:"16px 14px", background:"rgba(76,175,80,.1)",
            border:"1px solid rgba(76,175,80,.3)", borderRadius:14, padding:14 }}>
          <p style={{ color:G.success, fontWeight:700, fontSize:13, marginBottom:4 }}>
            ✓ Decision Recorded
          </p>
          <p style={{ color:G.muted, fontSize:12 }}>
            Your choice will affect story progression in Chapter 4.
          </p>
          <button onClick={() => setChoice(null)} style={{ marginTop:10, color:G.gold,
            fontSize:12, fontWeight:600 }} className="pressable">Continue reading →</button>
        </motion.div>
      )}
    </div>
  );
}

// ─── SCREEN 10: GACHA ────────────────────────────────────────────────────────

function GachaScreen({ onClose }: { onClose: () => void }) {
  const [pulling, setPulling] = useState(false);
  const [result, setResult] = useState<Hero[]|null>(null);
  const [pity, setPity] = useState(67);

  const doPull = (count: 1|10) => {
    setPulling(true);
    setTimeout(() => {
      const pulled = Array.from({ length: count }, (_, i) => HEROES[i % HEROES.length]);
      setResult(pulled);
      setPulling(false);
      setPity(p => (p + count) % 90);
    }, 1800);
  };

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      style={{ position:"absolute", inset:0, background:"#07091A", zIndex:200, overflow:"auto" }}
      className="scroll-hide">

      {/* Portal background */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:380,
        overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
        {/* Outer rings */}
        <div style={{ position:"absolute", width:340, height:340, borderRadius:"50%",
          border:"1px solid rgba(155,89,182,.2)", top:"50%", left:"50%",
          transform:"translate(-50%,-50%)" }} className="a-spin-slow"/>
        <div style={{ position:"absolute", width:280, height:280, borderRadius:"50%",
          border:"1px solid rgba(212,175,55,.15)", top:"50%", left:"50%",
          transform:"translate(-50%,-50%)" }} className="a-counter-spin"/>
        <div style={{ position:"absolute", width:220, height:220, borderRadius:"50%",
          border:"2px solid rgba(0,194,255,.2)", top:"50%", left:"50%",
          transform:"translate(-50%,-50%)" }} className="a-spin-slow"/>

        {/* Glow orbs */}
        <div style={{ position:"absolute", width:160, height:160, borderRadius:"50%",
          background:"radial-gradient(circle,rgba(155,89,182,.35) 0%,rgba(0,194,255,.12) 50%,transparent 70%)",
          top:"50%", left:"50%", transform:"translate(-50%,-50%)" }} className="a-portal-pulse"/>

        {/* Particles */}
        {Array.from({length:12}).map((_,i) => (
          <div key={i} style={{ position:"absolute",
            left:`${50 + Math.cos(i/12*Math.PI*2)*35}%`,
            top:`${35 + Math.sin(i/12*Math.PI*2)*30}%`,
            width:3, height:3, borderRadius:"50%",
            background: i%3===0 ? G.gold : i%3===1 ? G.info : G.purple,
            animation:`particle-rise ${1.5+i*.2}s ease-out infinite`,
            animationDelay:`${i*.15}s` }}/>
        ))}

        {/* Center portal */}
        <div style={{ position:"absolute", width:90, height:90, borderRadius:"50%",
          background:`radial-gradient(circle,${G.purple}55 0%,${G.info}22 50%,transparent 70%)`,
          boxShadow:`0 0 30px ${G.purple}66, 0 0 60px ${G.info}33`,
          top:"50%", left:"50%", transform:"translate(-50%,-50%)" }}
          className="a-portal-pulse">
          <div style={{ width:"100%", height:"100%", display:"flex",
            alignItems:"center", justifyContent:"center", fontSize:36 }}>
            {pulling ? "✨" : "🌌"}
          </div>
        </div>
      </div>

      {/* Back button */}
      <button onClick={onClose} style={{ position:"absolute", top:16, left:16, zIndex:10,
        background:"rgba(0,0,0,.5)", borderRadius:20, padding:8 }} className="pressable">
        <ArrowLeft size={18} style={{ color:G.text }}/>
      </button>

      <div style={{ paddingTop:340, padding:"340px 16px 32px", position:"relative", zIndex:5 }}>
        {/* Title */}
        <div style={{ textAlign:"center", marginBottom:16 }}>
          <h2 style={{ fontWeight:900, fontSize:24, letterSpacing:".06em" }} className="gold-text">
            HERO SUMMON
          </h2>
          <p style={{ color:G.muted, fontSize:12, marginTop:2 }}>
            Descend into the portal to recruit legendary heroes
          </p>
        </div>

        {/* Pity counter */}
        <div style={{ background:"rgba(155,89,182,.1)", border:"1px solid rgba(155,89,182,.3)",
          borderRadius:12, padding:"10px 14px", marginBottom:16,
          display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <p style={{ color:G.muted, fontSize:10, fontWeight:700 }}>GUARANTEED LEGENDARY</p>
            <p style={{ color:G.purple, fontWeight:800, fontSize:16 }}>{90 - pity} pulls away</p>
          </div>
          <div style={{ width:60 }}>
            <ProgressBar value={pity} max={90} color={G.purple} height={6}/>
            <p style={{ color:G.muted, fontSize:9, marginTop:3, textAlign:"right" }}>{pity}/90</p>
          </div>
        </div>

        {/* Rarity chances */}
        <div style={{ background:"rgba(255,255,255,.04)", borderRadius:12,
          padding:"10px 14px", marginBottom:16, border:"1px solid rgba(255,255,255,.08)" }}>
          <p style={{ color:G.muted, fontSize:10, fontWeight:700, marginBottom:8 }}>SUMMON RATES</p>
          <div className="flex gap-3">
            {[
              { rarity:"Legendary", rate:"1.5%", color:G.gold },
              { rarity:"Epic", rate:"8%", color:G.purple },
              { rarity:"Rare", rate:"25%", color:G.info },
              { rarity:"Common", rate:"65.5%", color:G.muted },
            ].map(r => (
              <div key={r.rarity} style={{ flex:1, textAlign:"center" }}>
                <p style={{ color:r.color, fontWeight:800, fontSize:13 }}>{r.rate}</p>
                <p style={{ color:G.muted, fontSize:9 }}>{r.rarity}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pull result */}
        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity:0, scale:.8 }} animate={{ opacity:1, scale:1 }}
              exit={{ opacity:0 }} style={{ marginBottom:16 }}>
              <p style={{ color:G.gold, fontWeight:700, fontSize:11, letterSpacing:".08em",
                marginBottom:10, textAlign:"center" }}>OBTAINED HEROES</p>
              <div style={{ display:"flex", gap:8, overflowX:"auto" }} className="scroll-hide">
                {result.map((h, i) => (
                  <motion.div key={i} initial={{ opacity:0, y:20 }}
                    animate={{ opacity:1, y:0 }} transition={{ delay:i*.1 }}
                    style={{ flexShrink:0, width:72, borderRadius:14, overflow:"hidden",
                      background:h.bg }} className={`rarity-${h.rarity}`}>
                    <div style={{ height:72, display:"flex", alignItems:"center",
                      justifyContent:"center", fontSize:32,
                      background:`radial-gradient(circle,${h.color}22,transparent)` }}>
                      {h.profession==="Scout"?"🗡":h.profession==="Miner"?"⛏":
                        h.profession==="Scientist"?"🧪":h.profession==="Engineer"?"⚙":"🏺"}
                    </div>
                    <div style={{ padding:"6px 6px 8px", background:G.bg2 }}>
                      <p style={{ color:G.text, fontSize:9, fontWeight:700,
                        textAlign:"center", lineHeight:1.2 }}>
                        {h.name.split(" ")[0]}
                      </p>
                      <p style={{ color:h.color, fontSize:8, textAlign:"center" }}>
                        {h.rarity.toUpperCase().slice(0,3)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Summon buttons */}
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <button onClick={() => doPull(10)} disabled={pulling}
            style={{ width:"100%", padding:"16px",
              background: pulling ? "rgba(155,89,182,.2)" : `linear-gradient(135deg,#1A0A3A,#3A1068)`,
              border:`1.5px solid ${G.purple}88`, borderRadius:16,
              color:G.text, fontWeight:800, fontSize:15,
              boxShadow:`0 4px 20px rgba(155,89,182,.3)`,
              opacity: pulling ? .7 : 1, display:"flex", alignItems:"center",
              justifyContent:"center", gap:10, position:"relative", overflow:"hidden" }}
            className="pressable">
            {pulling && <div className="a-shimmer" style={{ position:"absolute", inset:0 }}/>}
            <span style={{ fontSize:18 }}>✨</span>
            <span style={{ position:"relative" }}>
              {pulling ? "Opening portal…" : "SUMMON × 10 — 980 ⚡"}
            </span>
          </button>

          <button onClick={() => doPull(1)} disabled={pulling}
            style={{ width:"100%", padding:"13px",
              background:"rgba(255,255,255,.04)",
              border:"1px solid rgba(255,255,255,.15)",
              borderRadius:16, color:G.muted, fontWeight:700, fontSize:13,
              opacity: pulling ? .5 : 1 }} className="pressable">
            SUMMON × 1 — 120 ⚡
          </button>
        </div>

        {/* Collection progress */}
        <div style={{ marginTop:20, background:"rgba(255,255,255,.04)",
          borderRadius:12, padding:"10px 14px", border:"1px solid rgba(255,255,255,.08)" }}>
          <div className="flex justify-between mb-6px">
            <p style={{ color:G.muted, fontSize:11, fontWeight:600 }}>COLLECTION {HEROES.length}/48</p>
            <p style={{ color:G.gold, fontSize:11, fontWeight:700 }}>
              {Math.floor(HEROES.length/48*100)}%
            </p>
          </div>
          <ProgressBar value={HEROES.length} max={48} color={G.gold} height={5}/>
        </div>
      </div>
    </motion.div>
  );
}

// ─── SCREEN 11: PROFILE ──────────────────────────────────────────────────────

function ProfileScreen({ onShop }: { onShop: () => void }) {
  const [notifs, setNotifs] = useState(true);
  return (
    <div style={{ height:"100%", overflow:"auto", paddingBottom:80 }} className="scroll-hide">
      <div style={{ padding:"12px 14px 0" }}>
        {/* Profile header */}
        <div style={{ background:G.bg2, borderRadius:20, padding:16,
          border:`1px solid rgba(255,255,255,.1)`, marginBottom:14, position:"relative",
          overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, right:0, width:150, height:150,
            background:`radial-gradient(circle,${G.gold}08,transparent 70%)` }}/>
          <div className="flex items-center gap-4 mb-12px">
            <div style={{ width:64, height:64, borderRadius:20,
              background:"linear-gradient(135deg,#1B3A5F,#0D1F35)",
              border:`2.5px solid ${G.gold}66`, display:"flex", alignItems:"center",
              justifyContent:"center", fontSize:28, flexShrink:0,
              boxShadow:`0 0 16px ${G.gold}33` }}>
              👤
            </div>
            <div style={{ flex:1 }}>
              <h2 style={{ color:G.text, fontWeight:800, fontSize:18 }}>Commander Alex</h2>
              <p style={{ color:G.muted, fontSize:12 }}>@alex_commander</p>
              <div className="flex items-center gap-2 mt-1">
                <span style={{ background:`${G.gold}22`, border:`1px solid ${G.gold}55`,
                  borderRadius:8, padding:"2px 8px", color:G.gold,
                  fontSize:10, fontWeight:700 }}>⚔ VETERAN</span>
                <span style={{ color:G.muted, fontSize:11 }}>Colony Age: 47 Days</span>
              </div>
            </div>
          </div>

          {/* Level / XP */}
          <div>
            <div className="flex justify-between mb-1.5">
              <span style={{ color:G.muted, fontSize:11, fontWeight:600 }}>
                COMMANDER LVL <span style={{ color:G.gold, fontSize:15, fontWeight:900 }}>23</span>
              </span>
              <span style={{ color:G.muted, fontSize:11 }}>8,420 / 12,000 XP</span>
            </div>
            <ProgressBar value={8420} max={12000} color={G.gold} height={8}/>
          </div>
        </div>

        {/* Stats grid */}
        <SectionHeader title="Colony Statistics"/>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:16 }}>
          {[
            { label:"Total Heroes", value:"6", icon:"👥", color:G.info },
            { label:"Expeditions", value:"24", icon:"🧭", color:G.success },
            { label:"Buildings", value:"5 / 12", icon:"🏗", color:G.gold },
            { label:"Total Power", value:"31,260", icon:"⚡", color:G.danger },
            { label:"Regions Found", value:"3 / 7", icon:"🗺", color:G.purple },
            { label:"Days Active", value:"47", icon:"📅", color:G.gold },
          ].map(s => (
            <div key={s.label} style={{ background:"rgba(255,255,255,.04)", borderRadius:12,
              padding:"12px 14px", border:"1px solid rgba(255,255,255,.06)",
              display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:22 }}>{s.icon}</span>
              <div>
                <p style={{ color:s.color, fontWeight:800, fontSize:16 }}>{s.value}</p>
                <p style={{ color:G.muted, fontSize:10 }}>{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <SectionHeader title="Achievements" action="See All"/>
        <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
          {[
            { title:"First Descent", desc:"Completed your first expedition", icon:"🎖", done:true },
            { title:"Builder", desc:"Upgraded 3 buildings to level 5+", icon:"🏗", done:true },
            { title:"Hero Collector", desc:"Recruit 10 unique heroes", icon:"⭐", done:false, progress:6, max:10 },
            { title:"Deep Diver", desc:"Reach Level 3 underground", icon:"⛏", done:false, progress:1, max:3 },
          ].map(a => (
            <div key={a.title} style={{ background: a.done ? "rgba(76,175,80,.08)" : "rgba(255,255,255,.04)",
              border:`1px solid ${a.done ? "rgba(76,175,80,.3)" : "rgba(255,255,255,.08)"}`,
              borderRadius:12, padding:"10px 14px", display:"flex", alignItems:"center", gap:12 }}>
              <span style={{ fontSize:24, flexShrink:0 }}>{a.icon}</span>
              <div style={{ flex:1 }}>
                <div className="flex items-center gap-2 mb-1">
                  <p style={{ color:G.text, fontWeight:700, fontSize:13 }}>{a.title}</p>
                  {a.done && <Check size={12} style={{ color:G.success }}/>}
                </div>
                <p style={{ color:G.muted, fontSize:11 }}>{a.desc}</p>
                {!a.done && a.progress !== undefined && (
                  <div style={{ marginTop:6 }}>
                    <ProgressBar value={a.progress} max={a.max!} color={G.gold} height={4}/>
                  </div>
                )}
              </div>
              {a.done && (
                <span style={{ color:G.gold, fontSize:11, fontWeight:700,
                  background:`${G.gold}22`, border:`1px solid ${G.gold}44`,
                  borderRadius:8, padding:"3px 8px", flexShrink:0 }}>+150 XP</span>
              )}
            </div>
          ))}
        </div>

        {/* Referral */}
        <div style={{ background:`${G.gold}10`, border:`1px solid ${G.gold}33`,
          borderRadius:16, padding:14, marginBottom:16 }}>
          <div className="flex items-center gap-2 mb-8px">
            <Award size={16} style={{ color:G.gold }}/>
            <h3 style={{ color:G.gold, fontWeight:700, fontSize:14 }}>Referral Program</h3>
          </div>
          <p style={{ color:G.muted, fontSize:12, marginBottom:10, lineHeight:1.5 }}>
            Invite friends to NADRA and earn 500 ⚡ for each recruit who reaches Colony Level 5.
          </p>
          <div style={{ background:"rgba(0,0,0,.3)", borderRadius:10, padding:"8px 12px",
            display:"flex", alignItems:"center", justifyContent:"space-between",
            marginBottom:10, border:`1px solid rgba(255,255,255,.1)` }}>
            <span style={{ color:G.text, fontSize:12, fontWeight:600 }}>t.me/nadra_bot?ref=alex47</span>
            <button style={{ color:G.gold, fontSize:11, fontWeight:700 }} className="pressable">
              COPY
            </button>
          </div>
          <div className="flex gap-3">
            <div style={{ flex:1, textAlign:"center" }}>
              <p style={{ color:G.gold, fontWeight:800, fontSize:18 }}>3</p>
              <p style={{ color:G.muted, fontSize:10 }}>Invited</p>
            </div>
            <div style={{ flex:1, textAlign:"center" }}>
              <p style={{ color:G.gold, fontWeight:800, fontSize:18 }}>1,500</p>
              <p style={{ color:G.muted, fontSize:10 }}>⚡ Earned</p>
            </div>
          </div>
        </div>

        {/* Settings */}
        <SectionHeader title="Settings"/>
        <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
          {[
            { label:"Notifications", sublabel:"Get alerts for expedition returns", toggle:true, state:notifs, action:()=>setNotifs(n=>!n) },
            { label:"Language", sublabel:"English", icon:<Globe size={14}/>, action:()=>{} },
            { label:"Shop", sublabel:"Buy resources & hero contracts", icon:<ShoppingBag size={14}/>, action:onShop },
            { label:"Terms & Privacy", sublabel:"Legal documents", icon:<Info size={14}/>, action:()=>{} },
          ].map(s => (
            <div key={s.label} onClick={s.action}
              style={{ background:"rgba(255,255,255,.04)", borderRadius:12, padding:"12px 14px",
                display:"flex", alignItems:"center", gap:12, cursor:"pointer",
                border:"1px solid rgba(255,255,255,.06)" }} className="pressable">
              <div style={{ width:36, height:36, borderRadius:10, background:"rgba(255,255,255,.06)",
                display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontSize:18 }}>
                  {s.label==="Notifications"?"🔔":s.label==="Language"?"🌐":
                    s.label==="Shop"?"🛒":"📄"}
                </span>
              </div>
              <div style={{ flex:1 }}>
                <p style={{ color:G.text, fontWeight:600, fontSize:13 }}>{s.label}</p>
                <p style={{ color:G.muted, fontSize:11 }}>{s.sublabel}</p>
              </div>
              {"toggle" in s ? (
                <div onClick={e => { e.stopPropagation(); s.action(); }}
                  style={{ width:44, height:24, borderRadius:12,
                    background: s.state ? G.gold : "rgba(255,255,255,.15)",
                    position:"relative", transition:"background .2s", cursor:"pointer" }}>
                  <div style={{ position:"absolute", top:3, width:18, height:18, borderRadius:"50%",
                    background:"white", transition:"left .2s",
                    left: s.state ? 23 : 3,
                    boxShadow:"0 1px 4px rgba(0,0,0,.4)" }}/>
                </div>
              ) : (
                <ChevronRight size={16} style={{ color:G.muted }}/>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN 12: DAILY REWARDS ────────────────────────────────────────────────

function DailyRewardModal({ onClose }: { onClose: () => void }) {
  const [claimed, setClaimed] = useState(false);
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      style={{ position:"absolute", inset:0, background:"rgba(0,0,0,.8)",
        backdropFilter:"blur(10px)", zIndex:100, display:"flex", flexDirection:"column",
        justifyContent:"flex-end" }}>
      <motion.div initial={{ y:350 }} animate={{ y:0 }} exit={{ y:350 }}
        transition={{ type:"spring", damping:26, stiffness:280 }}
        style={{ background:G.bg2, borderRadius:"24px 24px 0 0",
          border:`1px solid rgba(255,255,255,.1)`, padding:"0 16px 36px" }}>
        <div style={{ width:40, height:4, background:"rgba(255,255,255,.2)",
          borderRadius:2, margin:"12px auto 16px" }}/>

        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
          marginBottom:20 }}>
          <div>
            <h2 style={{ color:G.text, fontWeight:800, fontSize:20 }}>Daily Rewards</h2>
            <p style={{ color:G.muted, fontSize:12, marginTop:2 }}>
              Day 4 of 7 · Streak active 🔥
            </p>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,.06)",
            borderRadius:20, padding:8 }} className="pressable">
            <X size={18} style={{ color:G.muted }}/>
          </button>
        </div>

        {/* 7-day grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:5, marginBottom:20 }}>
          {DAILY_REWARDS.map(r => (
            <div key={r.day} style={{ borderRadius:10, overflow:"hidden",
              border: r.today ? `2px solid ${G.gold}` :
                r.claimed ? "1px solid rgba(76,175,80,.3)" : "1px solid rgba(255,255,255,.1)",
              boxShadow: r.today ? `0 0 12px ${G.gold}44` : "none",
              position:"relative" }}>
              {/* Day number */}
              <div style={{ background: r.today ? `${G.gold}22` : r.claimed ? "rgba(76,175,80,.1)" : "rgba(255,255,255,.04)",
                padding:"6px 4px", textAlign:"center" }}>
                <p style={{ color: r.today ? G.gold : r.claimed ? G.success : G.muted,
                  fontSize:9, fontWeight:700 }}>DAY {r.day}</p>
              </div>
              <div style={{ background:"rgba(255,255,255,.03)", padding:"8px 4px",
                textAlign:"center", display:"flex", flexDirection:"column",
                alignItems:"center", gap:2 }}>
                <span style={{ fontSize:18 }}>{r.icon}</span>
                <span style={{ color: r.today ? G.gold : r.claimed ? G.success : G.muted,
                  fontSize:7, fontWeight:600, lineHeight:1.2, textAlign:"center" }}>
                  {r.reward.split(" ").slice(0,2).join(" ")}
                </span>
              </div>
              {r.claimed && (
                <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,.4)",
                  display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Check size={16} style={{ color:G.success }}/>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Today's reward detail */}
        <div style={{ background:`${G.gold}12`, border:`1.5px solid ${G.gold}44`,
          borderRadius:16, padding:"14px 16px", marginBottom:16,
          display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ fontSize:36 }}>💎</div>
          <div style={{ flex:1 }}>
            <p style={{ color:G.gold, fontWeight:800, fontSize:16 }}>500 Crystals</p>
            <p style={{ color:G.muted, fontSize:12 }}>Today&apos;s reward · Day 4</p>
          </div>
          {!claimed && <div style={{ width:8, height:8, borderRadius:"50%",
            background:G.gold }} className="a-glow"/>}
        </div>

        {/* Claim button */}
        <motion.button onClick={() => { if(!claimed) setClaimed(true); onClose(); }}
          whileTap={{ scale:.94 }}
          style={{ width:"100%", padding:"16px",
            background: claimed ? "rgba(76,175,80,.2)" :
              `linear-gradient(135deg,#B8963E,#FFD700 45%,#B8963E)`,
            border: claimed ? "1px solid rgba(76,175,80,.5)" : "none",
            borderRadius:16, color: claimed ? G.success : "#0B1020",
            fontWeight:800, fontSize:16, display:"flex", alignItems:"center",
            justifyContent:"center", gap:8, position:"relative", overflow:"hidden" }}>
          {!claimed && <div className="a-shimmer" style={{ position:"absolute", inset:0 }}/>}
          <span style={{ position:"relative" }}>
            {claimed ? "✓ Reward Claimed!" : "✨ CLAIM REWARD"}
          </span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// ─── SCREEN 13: SHOP ─────────────────────────────────────────────────────────

function ShopScreen({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<"resources"|"heroes"|"boosters">("resources");

  const items = {
    resources: [
      { id:1, name:"Starter Pack", desc:"5,000 Carbonance + 2,000 Energy", price:"49 ⭐", tag:"BEST VALUE", icon:"📦", color:G.gold, hot:true },
      { id:2, name:"Crystal Bundle", desc:"500 Crystals + 1× Hero Shard", price:"99 ⭐", tag:"POPULAR", icon:"💎", color:G.info, hot:true },
      { id:3, name:"Energy Refill", desc:"Refill all Energy to maximum", price:"29 ⭐", icon:"⚡", color:"#FF6B35" },
      { id:4, name:"Carbonance Mine", desc:"12,000 Carbonance instantly", price:"79 ⭐", icon:"⛏", color:G.gold },
      { id:5, name:"Resource Chest", desc:"Random resource pack ×5", price:"19 ⭐", icon:"🎁", color:G.success },
    ],
    heroes: [
      { id:6, name:"Hero Contract ×1", desc:"1 guaranteed Rare or higher hero", price:"120 ⭐", icon:"📜", color:G.info },
      { id:7, name:"Hero Contract ×10", desc:"10 pulls + 1 Epic guaranteed", price:"980 ⭐", tag:"10+1", icon:"📋", color:G.purple, hot:true },
      { id:8, name:"Legendary Shards ×5", desc:"Exchange for any Legendary hero", price:"450 ⭐", icon:"🌟", color:G.gold, tag:"LIMITED" },
    ],
    boosters: [
      { id:9, name:"XP Boost ×24h", desc:"All heroes gain +100% XP for 24 hours", price:"39 ⭐", icon:"🚀", color:G.success },
      { id:10, name:"Production Boost", desc:"All buildings produce 2× for 12 hours", price:"59 ⭐", icon:"⚙", color:G.info },
      { id:11, name:"Speed Up ×6h", desc:"Reduces all timers by 6 hours", price:"29 ⭐", icon:"⏩", color:G.purple },
    ],
  };

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      style={{ position:"absolute", inset:0, background:G.bg, zIndex:200, overflow:"auto" }}
      className="scroll-hide">

      {/* Header */}
      <div style={{ background:G.bg2, borderBottom:`1px solid ${G.border}`,
        padding:"16px 16px 0", position:"sticky", top:0, zIndex:5 }}>
        <div className="flex items-center justify-between mb-12px">
          <h2 style={{ color:G.text, fontWeight:800, fontSize:20 }}>Colony Store</h2>
          <div className="flex items-center gap-8px">
            <div style={{ background:`${G.gold}15`, border:`1px solid ${G.gold}44`,
              borderRadius:20, padding:"4px 12px", display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ fontSize:13 }}>⭐</span>
              <span style={{ color:G.gold, fontWeight:800, fontSize:13 }}>2,840 Stars</span>
            </div>
            <button onClick={onClose} className="pressable"
              style={{ background:"rgba(255,255,255,.06)", borderRadius:20, padding:8 }}>
              <X size={18} style={{ color:G.muted }}/>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1">
          {(["resources","heroes","boosters"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{ flex:1, padding:"10px 8px",
                color: tab===t ? G.gold : G.muted,
                fontWeight:700, fontSize:11, letterSpacing:".05em",
                textTransform:"uppercase",
                borderBottom: tab===t ? `2px solid ${G.gold}` : "2px solid transparent",
                transition:"all .2s" }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Banner */}
      <div style={{ margin:"14px 14px 0", background:"linear-gradient(135deg,#1A0A3A,#2A1050)",
        border:`1px solid ${G.purple}44`, borderRadius:16, padding:"14px 16px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        overflow:"hidden", position:"relative" }}>
        <div style={{ position:"absolute", right:-20, top:-20, width:100, height:100,
          borderRadius:"50%", background:`${G.purple}22` }}/>
        <div style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)",
          fontSize:40 }} className="a-float">🌌</div>
        <div>
          <p style={{ color:G.gold, fontWeight:800, fontSize:14 }}>Welcome Offer — 80% OFF</p>
          <p style={{ color:G.muted, fontSize:12, marginTop:2 }}>First-time purchase bonus ends in 2d 14h</p>
          <div style={{ marginTop:8 }}>
            <GoldBtn size="sm">Claim Offer</GoldBtn>
          </div>
        </div>
      </div>

      {/* Items */}
      <div style={{ padding:"14px", display:"flex", flexDirection:"column", gap:10, paddingBottom:32 }}>
        {items[tab].map(item => (
          <div key={item.id} style={{ background:`${item.color}08`,
            border:`1px solid ${item.color}33`, borderRadius:16, padding:"14px",
            display:"flex", alignItems:"center", gap:12, position:"relative",
            overflow:"hidden" }}>
            {("hot" in item) && item.hot && (
              <div style={{ position:"absolute", top:0, right:0,
                background:`linear-gradient(135deg,${item.color},${item.color}88)`,
                borderRadius:"0 16px 0 10px", padding:"4px 10px" }}>
                <span style={{ color:"#0B1020", fontSize:9, fontWeight:800 }}>
                  {"tag" in item ? item.tag : "HOT"}
                </span>
              </div>
            )}
            <div style={{ width:52, height:52, borderRadius:14, flexShrink:0,
              background:`${item.color}18`, border:`1.5px solid ${item.color}44`,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>
              {item.icon}
            </div>
            <div style={{ flex:1 }}>
              <p style={{ color:G.text, fontWeight:700, fontSize:14 }}>{item.name}</p>
              <p style={{ color:G.muted, fontSize:12, lineHeight:1.4 }}>{item.desc}</p>
            </div>
            <button style={{ flexShrink:0, padding:"8px 14px", borderRadius:12,
              background:`linear-gradient(135deg,${item.color}33,${item.color}55)`,
              border:`1.5px solid ${item.color}66`, color:item.color,
              fontWeight:800, fontSize:13, whiteSpace:"nowrap" }} className="pressable">
              {item.price}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── GAME LAYOUT ─────────────────────────────────────────────────────────────

function GameLayout() {
  const [tab, setTab] = useState<Tab>("colony");
  const [modal, setModal] = useState<ModalT>(null);
  const [selBuilding, setSelBuilding] = useState<Building|null>(null);
  const [selHero, setSelHero] = useState<Hero|null>(null);
  const [selRegion, setSelRegion] = useState<Region|null>(null);
  const [showDaily, setShowDaily] = useState(true);

  const openBuilding = (b: Building) => { setSelBuilding(b); setModal("building"); };
  const openHero = (h: Hero) => { setSelHero(h); setModal("hero"); };
  const openExpedition = (r: Region) => { setSelRegion(r); setModal("expedition"); };
  const closeModal = () => { setModal(null); setSelBuilding(null); setSelHero(null); setSelRegion(null); };

  return (
    <div style={{ position:"absolute", inset:0, background:G.bg, overflow:"hidden" }}>
      {/* Top HUD */}
      <TopHUD
        onShop={() => setModal("shop")}
        onGacha={() => setModal("gacha")}
        onDaily={() => setModal("daily")}/>

      {/* Main content */}
      <div style={{ position:"absolute", top:52, bottom:68, left:0, right:0, overflow:"hidden" }}>
        <AnimatePresence mode="wait">
          {tab==="colony" && (
            <motion.div key="colony" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-10 }} transition={{ duration:.25 }} style={{ height:"100%" }}>
              <ColonyScreen onBuildingClick={openBuilding} onGacha={() => setModal("gacha")}/>
            </motion.div>
          )}
          {tab==="map" && (
            <motion.div key="map" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-10 }} transition={{ duration:.25 }} style={{ height:"100%" }}>
              <MapScreen onExpeditionClick={openExpedition}/>
            </motion.div>
          )}
          {tab==="heroes" && (
            <motion.div key="heroes" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-10 }} transition={{ duration:.25 }} style={{ height:"100%" }}>
              <HeroesScreen onHeroClick={openHero}/>
            </motion.div>
          )}
          {tab==="story" && (
            <motion.div key="story" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-10 }} transition={{ duration:.25 }} style={{ height:"100%" }}>
              <StoryScreen/>
            </motion.div>
          )}
          {tab==="profile" && (
            <motion.div key="profile" initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-10 }} transition={{ duration:.25 }} style={{ height:"100%" }}>
              <ProfileScreen onShop={() => setModal("shop")}/>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom nav */}
      <BottomNav active={tab} onChange={setTab}/>

      {/* Modals & overlays */}
      <AnimatePresence>
        {modal==="building" && selBuilding && (
          <BuildingModal key="bmodal" building={selBuilding} onClose={closeModal}/>
        )}
        {modal==="hero" && selHero && (
          <HeroModal key="hmodal" hero={selHero} onClose={closeModal}/>
        )}
        {modal==="expedition" && selRegion && (
          <ExpeditionModal key="emodal" region={selRegion} onClose={closeModal}/>
        )}
        {modal==="gacha" && (
          <GachaScreen key="gacha" onClose={closeModal}/>
        )}
        {modal==="daily" && (
          <DailyRewardModal key="daily" onClose={closeModal}/>
        )}
        {modal==="shop" && (
          <ShopScreen key="shop" onClose={closeModal}/>
        )}
        {/* Auto-show daily on first load */}
        {showDaily && modal===null && (
          <DailyRewardModal key="auto-daily" onClose={() => setShowDaily(false)}/>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [appState, setAppState] = useState<AppState>("loading");

  return (
    <div style={{ minHeight:"100vh", background:"#000", display:"flex",
      alignItems:"center", justifyContent:"center" }}>
      <style>{GAME_CSS}</style>

      <div className="nadra-app" style={{ width:390, height:844, position:"relative",
        overflow:"hidden", boxShadow:"0 25px 80px rgba(0,0,0,.8)",
        borderRadius:40, border:"1px solid rgba(255,255,255,.08)" }}>

        <AnimatePresence mode="wait">
          {appState==="loading" && (
            <LoadingScreen key="loading" onComplete={() => setAppState("login")}/>
          )}
          {appState==="login" && (
            <LoginScreen key="login" onLogin={() => setAppState("game")}/>
          )}
          {appState==="game" && (
            <motion.div key="game" initial={{ opacity:0 }} animate={{ opacity:1 }}
              style={{ position:"absolute", inset:0 }}>
              <GameLayout/>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
