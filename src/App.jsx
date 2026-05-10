import { useState } from "react";
import { HERO_SVGS } from "./heroes.jsx";

const ALL_QUESTIONS = {
  white: [
    { q: "What do we call the place where we train?", a: "Dojang", options: ["Dojang", "Dobok", "Sogi", "Ti"], emoji: "🏠" },
    { q: "What is the Korean word for KICK?", a: "Chagi", options: ["Makgi", "Chagi", "Sogi", "Ti"], emoji: "🦵" },
    { q: "What is the Korean word for PUNCH?", a: "Jirugi", options: ["Chagi", "Jirugi", "Makgi", "Sogi"], emoji: "👊" },
    { q: "What is the Korean word for BLOCK?", a: "Makgi", options: ["Jirugi", "Chagi", "Makgi", "Sogi"], emoji: "🛡️" },
    { q: "What do you wear to training?", a: "Dobok", options: ["Ti", "Dobok", "Dojang", "Sogi"], emoji: "👘" },
    { q: "What country does Taekwondo come from?", a: "Korea", options: ["Japan", "China", "Korea", "Thailand"], emoji: "🌏" },
    { q: "White belt means you are...", a: "A brand new beginner!", options: ["The best fighter", "A brand new beginner!", "Ready to grade", "A black belt"], emoji: "⬜" },
    { q: "How many tenets of TaeKwon-Do are there?", a: "5", options: ["3", "4", "5", "7"], emoji: "✋" },
    { q: "What is the Korean for the number 1?", a: "Hanna", options: ["Hanna", "Dool", "Set", "Net"], emoji: "1️⃣" },
    { q: "What is the Korean for the number 2?", a: "Dool", options: ["Hanna", "Dool", "Set", "Net"], emoji: "2️⃣" },
    { q: "What is the Korean for the number 3?", a: "Set", options: ["Dool", "Set", "Net", "Hanna"], emoji: "3️⃣" },
    { q: "Which of these is a tenet of TaeKwon-Do?", a: "Courtesy", options: ["Courage", "Courtesy", "Cleverness", "Calmness"], emoji: "🤝" },
    { q: "Which of these is a tenet of TaeKwon-Do?", a: "Perseverance", options: ["Patience", "Power", "Perseverance", "Practice"], emoji: "💪" },
    { q: "What is the Korean word for BELT?", a: "Ti", options: ["Ti", "Tul", "Sogi", "Dobok"], emoji: "🥋" },
  ],
  yellowStripe: [
    { q: "What is the Korean word for PATTERN?", a: "Tul", options: ["Tul", "Sogi", "Makgi", "Matsoki"], emoji: "⭐" },
    { q: "What is the Korean for SITTING STANCE?", a: "Annun Sogi", options: ["Niunja Sogi", "Annun Sogi", "Junbi Sogi", "Gunnan Sogi"], emoji: "🧘" },
    { q: "What is the sitting stance weight split?", a: "50/50 same on both legs", options: ["70/30", "60/40", "50/50 same on both legs", "80/20"], emoji: "⚖️" },
    { q: "What is the Korean for WALKING STANCE?", a: "Gunnan Sogi", options: ["Niunja Sogi", "Annun Sogi", "Gunnan Sogi", "Junbi Sogi"], emoji: "🚶" },
    { q: "What is the Korean for READY STANCE?", a: "Junbi Sogi", options: ["Annun Sogi", "Niunja Sogi", "Junbi Sogi", "Gunnan Sogi"], emoji: "🟢" },
    { q: "What is the Korean for L-STANCE?", a: "Niunja Sogi", options: ["Annun Sogi", "Gunnan Sogi", "Niunja Sogi", "Junbi Sogi"], emoji: "🔤" },
    { q: "What does CHON-JI mean?", a: "Heaven and Earth", options: ["Fire and Water", "Heaven and Earth", "Light and Shadow", "Mountain and River"], emoji: "🌍" },
    { q: "How many moves in Chon-Ji?", a: "19", options: ["16", "19", "21", "24"], emoji: "🔢" },
    { q: "What is the Korean for FRONT RISING KICK?", a: "Ap Cha Olligi", options: ["Ap Chagi", "Ap Cha Olligi", "Bandae Jirugi", "Baro Jirugi"], emoji: "🦵" },
    { q: "What does Tae Kwon Do mean?", a: "Foot Fist Art", options: ["Way of the warrior", "Foot Fist Art", "Art of peace", "Hand and mind"], emoji: "🤜" },
  ],
  yellow: [
    { q: "What is the Korean for TWIN FOREARM BLOCK?", a: "Sang Palmok Makgi", options: ["Daebi Makgi", "An Palmok Makgi", "Sang Palmok Makgi", "Ap Joomuk"], emoji: "🛡️" },
    { q: "What is the L-Stance weight split?", a: "70/30 more on the back leg", options: ["50/50", "60/40 front", "70/30 more on the back leg", "80/20 back"], emoji: "⚖️" },
    { q: "What does YELLOW BELT mean?", a: "Like a plant growing from the earth", options: ["You are the best", "Like a plant growing from the earth", "You are brand new", "Ready for black belt"], emoji: "🌱" },
    { q: "What is the Korean for STRIKE?", a: "Taerigi", options: ["Jirugi", "Chagi", "Makgi", "Taerigi"], emoji: "👊" },
    { q: "What is the Korean for 3-STEP SPARRING?", a: "Sambo Matsoki", options: ["Sambo Matsoki", "Ilbo Matsoki", "Ibo Matsoki", "Tul Matsoki"], emoji: "👥" },
    { q: "How many moves in Dan-Gun?", a: "21", options: ["18", "19", "21", "24"], emoji: "🔢" },
    { q: "What is the Korean for REVERSE PUNCH?", a: "Bandae Jirugi", options: ["Baro Jirugi", "Bandae Jirugi", "Ap Joomuk", "Jirugi"], emoji: "👊" },
    { q: "What is the Korean for FRONT KICK?", a: "Ap Chagi", options: ["Ap Cha Olligi", "Ap Chagi", "Chagi", "Dollyo Chagi"], emoji: "🦵" },
    { q: "What is the Korean for GUARDING BLOCK?", a: "Daebi Makgi", options: ["An Palmok Makgi", "Sang Palmok Makgi", "Daebi Makgi", "Makgi"], emoji: "🛡️" },
    { q: "What is the Korean for FOREFIST?", a: "Ap Joomuk", options: ["Ap Chagi", "Ap Joomuk", "Baro Jirugi", "Jirugi"], emoji: "✊" },
  ],
};

// direction: North=0, East=90, South=180, West=270
// movement: "forward","left","right","turn-back","none"
const PATTERNS = {
  chonji: {
    name:"Chon-Ji", meaning:"Heaven and Earth", moves:19,
    belt:"Yellow Stripe", color:"#48cae4", icon:"🌍",
    steps:[
      {num:1,  action:"Low block",              stance:"Left walking stance",  dir:270, move:"forward",   emoji:"🛡️"},
      {num:2,  action:"Punch",                  stance:"Right walking stance", dir:270, move:"forward",   emoji:"👊"},
      {num:3,  action:"Low block",              stance:"Right walking stance", dir:90,  move:"turn-back", emoji:"🛡️"},
      {num:4,  action:"Punch",                  stance:"Left walking stance",  dir:90,  move:"forward",   emoji:"👊"},
      {num:5,  action:"Low block",              stance:"Left walking stance",  dir:0,   move:"turn-left", emoji:"🛡️"},
      {num:6,  action:"Punch",                  stance:"Right walking stance", dir:0,   move:"forward",   emoji:"👊"},
      {num:7,  action:"Punch",                  stance:"Right walking stance", dir:0,   move:"forward",   emoji:"👊"},
      {num:8,  action:"Low block",              stance:"Left walking stance",  dir:180, move:"turn-back", emoji:"🛡️"},
      {num:9,  action:"Punch",                  stance:"Right walking stance", dir:180, move:"forward",   emoji:"👊"},
      {num:10, action:"Punch",                  stance:"Right walking stance", dir:180, move:"forward",   emoji:"👊"},
      {num:11, action:"Middle inner block",     stance:"Left walking stance",  dir:270, move:"turn-right",emoji:"🛡️"},
      {num:12, action:"Punch",                  stance:"Right walking stance", dir:270, move:"forward",   emoji:"👊"},
      {num:13, action:"Middle inner block",     stance:"Right walking stance", dir:90,  move:"turn-back", emoji:"🛡️"},
      {num:14, action:"Punch",                  stance:"Left walking stance",  dir:90,  move:"forward",   emoji:"👊"},
      {num:15, action:"Middle inner block",     stance:"Left walking stance",  dir:0,   move:"turn-left", emoji:"🛡️"},
      {num:16, action:"Punch",                  stance:"Right walking stance", dir:0,   move:"forward",   emoji:"👊"},
      {num:17, action:"Punch",                  stance:"Right walking stance", dir:0,   move:"forward",   emoji:"👊"},
      {num:18, action:"Middle inner block",     stance:"Left walking stance",  dir:180, move:"turn-back", emoji:"🛡️"},
      {num:19, action:"Punch — KIHAP!",         stance:"Right walking stance", dir:180, move:"forward",   emoji:"💥"},
    ],
  },
  dangun: {
    name:"Dan-Gun", meaning:"Founder of Korea", moves:21,
    belt:"Yellow Belt", color:"#f5c800", icon:"⚔️",
    steps:[
      {num:1,  action:"High block",             stance:"Left walking stance",  dir:270, move:"forward",   emoji:"🛡️"},
      {num:2,  action:"High punch",             stance:"Right walking stance", dir:270, move:"forward",   emoji:"👊"},
      {num:3,  action:"High block",             stance:"Right walking stance", dir:90,  move:"turn-back", emoji:"🛡️"},
      {num:4,  action:"High punch",             stance:"Left walking stance",  dir:90,  move:"forward",   emoji:"👊"},
      {num:5,  action:"High block",             stance:"Left walking stance",  dir:0,   move:"turn-left", emoji:"🛡️"},
      {num:6,  action:"High punch",             stance:"Right walking stance", dir:0,   move:"forward",   emoji:"👊"},
      {num:7,  action:"High punch",             stance:"Right walking stance", dir:0,   move:"forward",   emoji:"👊"},
      {num:8,  action:"High punch",             stance:"Left walking stance",  dir:0,   move:"forward",   emoji:"👊"},
      {num:9,  action:"Knife-hand guard block", stance:"Right L-stance",       dir:270, move:"turn-right",emoji:"🤚"},
      {num:10, action:"Spear finger thrust",    stance:"Right walking stance", dir:270, move:"forward",   emoji:"☝️"},
      {num:11, action:"Knife-hand guard block", stance:"Left L-stance",        dir:90,  move:"turn-back", emoji:"🤚"},
      {num:12, action:"Spear finger thrust",    stance:"Left walking stance",  dir:90,  move:"forward",   emoji:"☝️"},
      {num:13, action:"High block",             stance:"Left walking stance",  dir:0,   move:"turn-left", emoji:"🛡️"},
      {num:14, action:"High punch",             stance:"Right walking stance", dir:0,   move:"forward",   emoji:"👊"},
      {num:15, action:"High punch",             stance:"Right walking stance", dir:0,   move:"forward",   emoji:"👊"},
      {num:16, action:"High punch",             stance:"Left walking stance",  dir:0,   move:"forward",   emoji:"👊"},
      {num:17, action:"Knife-hand guard block", stance:"Right L-stance",       dir:270, move:"turn-right",emoji:"🤚"},
      {num:18, action:"Spear finger thrust",    stance:"Right walking stance", dir:270, move:"forward",   emoji:"☝️"},
      {num:19, action:"Knife-hand guard block", stance:"Left L-stance",        dir:90,  move:"turn-back", emoji:"🤚"},
      {num:20, action:"Spear finger thrust",    stance:"Left walking stance",  dir:90,  move:"forward",   emoji:"☝️"},
      {num:21, action:"High punch — KIHAP!",    stance:"Right walking stance", dir:0,   move:"turn-left", emoji:"💥"},
    ],
  },
};

const MOVE_LABELS = {
  "forward":    { label:"STEP FORWARD",  arrow:"⬆️", arrowDir:"up" },
  "left":       { label:"STEP LEFT",     arrow:"⬅️", arrowDir:"left" },
  "right":      { label:"STEP RIGHT",    arrow:"➡️", arrowDir:"right" },
  "turn-left":  { label:"TURN LEFT",     arrow:"↰",  arrowDir:"turn-left" },
  "turn-right": { label:"TURN RIGHT",    arrow:"↱",  arrowDir:"turn-right" },
  "turn-back":  { label:"TURN AROUND",   arrow:"🔄", arrowDir:"back" },
  "none":       { label:"HOLD POSITION", arrow:"⏹️", arrowDir:"none" },
};

const HEROES = [
  { name:"SPIDER-KID",   icon:"🕷️", color:"#e63946", bg:"#1a0a0a", accent:"#ff4757" },
  { name:"THUNDER FIST", icon:"⚡",  color:"#ffd60a", bg:"#0a0a1a", accent:"#ffe566" },
  { name:"IRON GUARD",   icon:"🦾", color:"#48cae4", bg:"#0a1a1a", accent:"#90e0ef" },
  { name:"SHADOW KICK",  icon:"🌑", color:"#9b5de5", bg:"#0d0a1a", accent:"#c77dff" },
];

const BELTS = [
  { key:"white",        label:"White Belt",    color:"#f0f0ea", textColor:"#111", desc:"Begin your hero origin story",   icon:"🤍" },
  { key:"yellowStripe", label:"Yellow Stripe", color:"#fde74c", textColor:"#111", desc:"Your powers are growing!",        icon:"⚡" },
  { key:"yellow",       label:"Yellow Belt",   color:"#f5c800", textColor:"#111", desc:"A true hero in training",         icon:"🌟" },
];

const RIGHT_SFX = ["KAPOW!","WHAM!","ZAP!","BOOM!","POW!","BAM!","SMASH!"];
const WRONG_SFX = ["OOPS!","DOH!","WHOOPS!","UH-OH!"];
const RIGHT_MSG = ["Superhero move! 🦸","You're UNSTOPPABLE!","Hero brain activated! 🧠","LEGENDARY answer!","Your powers grow! ⚡"];
const WRONG_MSG = ["Even heroes miss sometimes!","Training makes perfect! 💪","You'll get it next time!","Heroes never give up! 🛡️"];

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }
function pick(arr)    { return arr[Math.floor(Math.random() * arr.length)]; }

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Nunito:wght@700;800;900&display=swap');
  * { box-sizing:border-box; margin:0; padding:0; }
  @keyframes heroFloat  { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-10px) rotate(2deg)} }
  @keyframes heroAction { 0%{transform:scale(1) rotate(0deg)} 30%{transform:scale(1.15) rotate(-8deg)} 60%{transform:scale(1.1) rotate(6deg)} 100%{transform:scale(1) rotate(0deg)} }
  @keyframes popUp    { 0%{transform:scale(0) translateY(20px);opacity:0} 70%{transform:scale(1.1) translateY(-4px);opacity:1} 100%{transform:scale(1) translateY(0);opacity:1} }
  @keyframes slideIn  { 0%{transform:translateX(40px);opacity:0} 100%{transform:translateX(0);opacity:1} }
  @keyframes fadeIn   { 0%{opacity:0;transform:translateY(8px)} 100%{opacity:1;transform:translateY(0)} }
  @keyframes shake    { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-10px) rotate(-2deg)} 75%{transform:translateX(10px) rotate(2deg)} }
  @keyframes shimmer  { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }
  @keyframes starSpin { 0%{transform:scale(0) rotate(0deg);opacity:0} 60%{transform:scale(1.3) rotate(200deg);opacity:1} 100%{transform:scale(1) rotate(360deg);opacity:1} }
  @keyframes powerUp  { 0%{transform:scale(1)} 50%{transform:scale(1.08);filter:brightness(1.3)} 100%{transform:scale(1)} }
  @keyframes arrowPulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.2);opacity:0.8} }
  @keyframes explode0 { to{transform:translate(80px,-60px) scale(0);opacity:0} }
  @keyframes explode1 { to{transform:translate(-80px,-60px) scale(0);opacity:0} }
  @keyframes explode2 { to{transform:translate(40px,90px) scale(0);opacity:0} }
  @keyframes explode3 { to{transform:translate(-40px,90px) scale(0);opacity:0} }
  .opt-btn:hover:not(:disabled){transform:scale(1.04) translateY(-2px)!important}
  .opt-btn:active:not(:disabled){transform:scale(0.96)!important}
  .cta-btn:hover{transform:scale(1.04) translateY(-2px)!important;filter:brightness(1.1)}
  .cta-btn:active{transform:scale(0.97)!important}
  .belt-btn:hover{transform:translateY(-4px) scale(1.02)!important}
  .arrow-btn:hover{transform:scale(1.12)!important;filter:brightness(1.2)}
  .arrow-btn:active{transform:scale(0.92)!important}
`;

function Bg() {
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
      <svg width="100%" height="100%" style={{opacity:0.04}}>
        <defs><pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="2" fill="white"/></pattern></defs>
        <rect width="100%" height="100%" fill="url(#dots)"/>
      </svg>
    </div>
  );
}

function Bar({ val, max, color }) {
  return (
    <div style={{width:"100%",height:"12px",background:"rgba(0,0,0,0.4)",borderRadius:"6px",border:"2px solid rgba(255,255,255,0.2)",overflow:"hidden"}}>
      <div style={{height:"100%",width:`${(val/max)*100}%`,background:color,borderRadius:"4px",transition:"width 0.5s",position:"relative",overflow:"hidden",boxShadow:`0 0 8px ${color}`}}>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)",animation:"shimmer 1.5s infinite"}}/>
      </div>
    </div>
  );
}

function Boom({ active, color }) {
  if (!active) return null;
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center"}}>
      {Array.from({length:16},(_,i)=>(
        <div key={i} style={{position:"absolute",width:"12px",height:"12px",borderRadius:i%3===0?"50%":"2px",background:[color,"#fff","#ffd60a"][i%3],animation:`explode${i%4} 0.6s ease-out forwards`}}/>
      ))}
    </div>
  );
}

// ── COMPASS ──────────────────────────────────────────────────────────────────
function Compass({ facing, color }) {
  const dirs = ["N","E","S","W"];
  const degMap = { N:0, E:90, S:180, W:270 };
  const facingDir = Object.entries(degMap).find(([,d])=>d===facing)?.[0] || "N";
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
      <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"10px",color:"#555",letterSpacing:"2px"}}>FACING</div>
      <div style={{position:"relative",width:"64px",height:"64px"}}>
        <div style={{position:"absolute",inset:0,borderRadius:"50%",background:"rgba(0,0,0,0.5)",border:`2px solid ${color}44`}}/>
        {dirs.map(d=>{
          const angle = degMap[d];
          const rad = (angle - 90) * Math.PI / 180;
          const x = 32 + 22 * Math.cos(rad);
          const y = 32 + 22 * Math.sin(rad);
          const active = d === facingDir;
          return (
            <div key={d} style={{
              position:"absolute",
              left:x-10, top:y-10,
              width:20, height:20,
              display:"flex",alignItems:"center",justifyContent:"center",
              fontFamily:"'Bangers',Impact,cursive",
              fontSize:active?"13px":"11px",
              color: active ? color : "#444",
              fontWeight:active?"900":"700",
              background: active ? `${color}33` : "transparent",
              borderRadius:"50%",
              border: active ? `2px solid ${color}` : "none",
              boxShadow: active ? `0 0 8px ${color}66` : "none",
              transition:"all 0.3s",
            }}>{d}</div>
          );
        })}
        {/* Needle */}
        <div style={{
          position:"absolute",
          left:"50%", top:"50%",
          width:"2px", height:"20px",
          marginLeft:"-1px",
          marginTop:"-18px",
          background:color,
          borderRadius:"2px",
          transformOrigin:"bottom center",
          transform:`rotate(${facing}deg)`,
          transition:"transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
          boxShadow:`0 0 6px ${color}`,
        }}/>
        <div style={{position:"absolute",left:"50%",top:"50%",width:"8px",height:"8px",borderRadius:"50%",background:color,marginLeft:"-4px",marginTop:"-4px",boxShadow:`0 0 8px ${color}`}}/>
      </div>
    </div>
  );
}

// ── DIRECTION ARROW DISPLAY ───────────────────────────────────────────────────
function MoveArrow({ move, color }) {
  const info = MOVE_LABELS[move] || MOVE_LABELS["none"];
  const arrowStyle = {
    fontSize:"clamp(28px,8vw,42px)",
    filter:`drop-shadow(0 0 8px ${color})`,
    animation: move !== "none" ? "arrowPulse 1s ease-in-out infinite" : "none",
  };
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"6px"}}>
      <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"10px",color:"#555",letterSpacing:"2px"}}>MOVEMENT</div>
      <div style={{
        background:`${color}15`,
        border:`2px solid ${color}44`,
        borderRadius:"14px",
        padding:"10px 14px",
        display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",
        minWidth:"90px",
      }}>
        <div style={arrowStyle}>{info.arrow}</div>
        <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"12px",color,letterSpacing:"1px",textAlign:"center"}}>{info.label}</div>
      </div>
    </div>
  );
}

// ── PATTERN LEARN ────────────────────────────────────────────────────────────
function PatternLearn({ pattern, hero, heroIdx, onQuiz, onBack }) {
  const [step, setStep] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [heroAnim, setHeroAnim] = useState(false);
  const HeroSvg = HERO_SVGS[heroIdx];
  const s = pattern.steps[step];
  const total = pattern.steps.length;

  function goStep(n) {
    setStep(n);
    setHeroAnim(true);
    setTimeout(() => setHeroAnim(false), 600);
  }

  if (showAll) return (
    <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px",fontFamily:"'Nunito',sans-serif",position:"relative",overflow:"hidden"}}>
      <Bg/>
      <div style={{width:"100%",maxWidth:"480px",position:"relative",zIndex:2}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"16px"}}>
          <button onClick={()=>setShowAll(false)} style={{background:"transparent",border:`2px solid ${hero.color}44`,borderRadius:"10px",padding:"8px 16px",color:hero.color,fontFamily:"'Bangers',Impact,cursive",fontSize:"14px",letterSpacing:"2px",cursor:"pointer"}}>← BACK</button>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",color:pattern.color,textShadow:"2px 2px 0 #000",letterSpacing:"1px"}}>{pattern.name} — {total} MOVES</div>
        </div>
        <div style={{display:"grid",gap:"6px",marginBottom:"20px"}}>
          {pattern.steps.map((s,i)=>(
            <div key={i} onClick={()=>{setShowAll(false);goStep(i);}} style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"10px",padding:"10px 14px",display:"flex",gap:"10px",alignItems:"center",animation:`fadeIn 0.3s ease ${i*0.02}s both`,cursor:"pointer",transition:"background 0.2s"}} onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.1)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.05)"}>
              <div style={{width:"26px",height:"26px",borderRadius:"50%",background:pattern.color,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"13px",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{s.num}</div>
              <div style={{flex:1}}>
                <div style={{color:"#fff",fontSize:"13px",fontWeight:800}}>{s.action}</div>
                <div style={{color:"#888",fontSize:"11px",marginTop:"1px"}}>{s.stance} · {["N","E","S","W"][s.dir/90]}</div>
              </div>
              <div style={{fontSize:"16px"}}>{s.emoji}</div>
              <div style={{fontSize:"14px",color:pattern.color}}>{MOVE_LABELS[s.move]?.arrow}</div>
            </div>
          ))}
        </div>
        <button className="cta-btn" onClick={onQuiz} style={{width:"100%",background:`linear-gradient(135deg,${pattern.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"16px",fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",letterSpacing:"3px",color:"#000",cursor:"pointer",boxShadow:"4px 4px 0 #000",transition:"all 0.2s"}}>⚔️ TEST ME!</button>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",padding:"16px",fontFamily:"'Nunito',sans-serif",position:"relative",overflow:"hidden"}}>
      <Bg/>
      <div style={{width:"100%",maxWidth:"480px",position:"relative",zIndex:2}}>

        {/* Top bar */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px"}}>
          <button onClick={onBack} style={{background:"transparent",border:`2px solid ${hero.color}44`,borderRadius:"10px",padding:"6px 12px",color:hero.color,fontFamily:"'Bangers',Impact,cursive",fontSize:"13px",letterSpacing:"2px",cursor:"pointer"}}>← BACK</button>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"11px",color:"#555",letterSpacing:"2px"}}>MOVE {step+1} OF {total}</div>
          <button onClick={()=>setShowAll(true)} style={{background:"transparent",border:`2px solid ${pattern.color}44`,borderRadius:"10px",padding:"6px 12px",color:pattern.color,fontFamily:"'Bangers',Impact,cursive",fontSize:"13px",letterSpacing:"2px",cursor:"pointer"}}>ALL MOVES →</button>
        </div>

        <Bar val={step+1} max={total} color={pattern.color}/>
        <div style={{marginBottom:"12px"}}/>

        {/* Hero + Move info side by side */}
        <div style={{display:"grid",gridTemplateColumns:"auto 1fr",gap:"12px",marginBottom:"12px",alignItems:"start"}}>
          {/* Hero illustration */}
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"6px"}}>
            <div style={{animation: heroAnim ? "heroAction 0.6s ease" : "heroFloat 3s ease-in-out infinite", filter:`drop-shadow(0 4px 12px ${hero.color}66)`}}>
              <HeroSvg size={100}/>
            </div>
            <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"10px",color:hero.color,letterSpacing:"1px",textAlign:"center"}}>{hero.name}</div>
          </div>

          {/* Move card */}
          <div key={step} style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${pattern.color}55`,borderRadius:"18px",padding:"14px 16px",animation:"slideIn 0.3s ease",boxShadow:`0 0 20px ${pattern.color}22`}}>
            {/* Move number */}
            <div style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"36px",height:"36px",borderRadius:"50%",background:pattern.color,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",border:"2px solid #000",boxShadow:"2px 2px 0 #000",marginBottom:"8px"}}>{s.num}</div>

            <div style={{fontSize:"32px",marginBottom:"6px"}}>{s.emoji}</div>
            <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(16px,5vw,22px)",color:"#fff",letterSpacing:"1px",marginBottom:"6px",lineHeight:1.2}}>{s.action}</div>
            <div style={{background:"rgba(0,0,0,0.35)",borderRadius:"8px",padding:"6px 10px"}}>
              <div style={{color:"#aaa",fontSize:"12px",fontWeight:800}}>{s.stance}</div>
            </div>
          </div>
        </div>

        {/* Compass + Movement arrow */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",marginBottom:"14px"}}>
          <Compass facing={s.dir} color={pattern.color}/>
          <MoveArrow move={s.move} color={pattern.color}/>
        </div>

        {/* Big navigation arrows */}
        <div style={{background:"rgba(0,0,0,0.3)",border:`2px solid ${pattern.color}33`,borderRadius:"16px",padding:"14px",marginBottom:"12px"}}>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"10px",color:"#555",letterSpacing:"3px",textAlign:"center",marginBottom:"10px"}}>NAVIGATE PATTERN</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"8px",alignItems:"center",justifyItems:"center"}}>
            {/* Row 1: just forward in centre */}
            <div/>
            <button className="arrow-btn" onClick={()=>step<total-1&&goStep(step+1)} disabled={step>=total-1}
              style={{width:"60px",height:"60px",borderRadius:"50%",background:step<total-1?`${pattern.color}22`:"rgba(255,255,255,0.03)",border:`3px solid ${step<total-1?pattern.color:"rgba(255,255,255,0.08)"}`,cursor:step<total-1?"pointer":"default",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"2px",transition:"all 0.15s",boxShadow:step<total-1?`0 0 12px ${pattern.color}44`:"none"}}>
              <div style={{fontSize:"22px",lineHeight:1}}>⬆️</div>
              <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"8px",color:step<total-1?pattern.color:"#444",letterSpacing:"1px"}}>NEXT</div>
            </button>
            <div/>
            {/* Row 2: back, step indicator, skip */}
            <button className="arrow-btn" onClick={()=>step>0&&goStep(step-1)} disabled={step<=0}
              style={{width:"60px",height:"60px",borderRadius:"50%",background:step>0?`${pattern.color}22`:"rgba(255,255,255,0.03)",border:`3px solid ${step>0?pattern.color:"rgba(255,255,255,0.08)"}`,cursor:step>0?"pointer":"default",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"2px",transition:"all 0.15s",boxShadow:step>0?`0 0 12px ${pattern.color}44`:"none"}}>
              <div style={{fontSize:"22px",lineHeight:1}}>⬇️</div>
              <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"8px",color:step>0?pattern.color:"#444",letterSpacing:"1px"}}>BACK</div>
            </button>
            <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",color:pattern.color,textShadow:`0 0 8px ${pattern.color}`,textAlign:"center"}}>{step+1}<div style={{fontSize:"10px",color:"#555",letterSpacing:"2px"}}>OF {total}</div></div>
            <button className="arrow-btn" onClick={()=>step<total-1&&goStep(total-1)} disabled={step>=total-1}
              style={{width:"60px",height:"60px",borderRadius:"50%",background:step<total-1?"rgba(255,255,255,0.06)":"rgba(255,255,255,0.03)",border:`2px solid ${step<total-1?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.05)"}`,cursor:step<total-1?"pointer":"default",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"2px",transition:"all 0.15s"}}>
              <div style={{fontSize:"18px",lineHeight:1}}>⏭️</div>
              <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"8px",color:step<total-1?"#888":"#333",letterSpacing:"1px"}}>END</div>
            </button>
          </div>
        </div>

        {/* Dot scrubber */}
        <div style={{display:"flex",gap:"4px",justifyContent:"center",flexWrap:"wrap",marginBottom:"12px"}}>
          {pattern.steps.map((_,i)=>(
            <div key={i} onClick={()=>goStep(i)} style={{width:i===step?"18px":"7px",height:"7px",borderRadius:"4px",background:i<step?pattern.color:i===step?"#fff":"rgba(255,255,255,0.15)",transition:"all 0.3s",cursor:"pointer"}}/>
          ))}
        </div>

        {/* Test me button at the end */}
        {step === total-1 && (
          <button className="cta-btn" onClick={onQuiz} style={{width:"100%",background:`linear-gradient(135deg,${pattern.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"16px",fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",letterSpacing:"3px",color:"#000",cursor:"pointer",boxShadow:"4px 4px 0 #000",transition:"all 0.2s",animation:"popUp 0.4s ease"}}>⚔️ TEST ME NOW!</button>
        )}
      </div>
    </div>
  );
}

// ── PATTERN QUIZ ─────────────────────────────────────────────────────────────
function buildPatternQuiz(pattern) {
  const qs = [];
  const steps = pattern.steps;
  steps.forEach((s,i) => {
    if (i%3===0) {
      const wrongs = shuffle(steps.filter((_,j)=>j!==i).map(x=>x.action));
      qs.push({q:`Move ${s.num}: what do you do?`, a:s.action, options:shuffle([s.action,...wrongs.slice(0,3)]), emoji:"🔢"});
    }
  });
  steps.slice(0,-1).forEach((s,i) => {
    if (i%4===1) {
      const next = steps[i+1].action;
      const wrongs = shuffle(steps.filter((_,j)=>j!==i+1).map(x=>x.action));
      qs.push({q:`After "${s.action}", what comes next?`, a:next, options:shuffle([next,...wrongs.slice(0,3)]), emoji:"➡️"});
    }
  });
  // Direction questions
  steps.forEach((s,i) => {
    if (i%5===2) {
      const dirName = ["North","East","South","West"][s.dir/90];
      const opts = shuffle([dirName,"North","East","South","West"].filter((v,i,a)=>a.indexOf(v)===i).slice(0,4));
      qs.push({q:`Move ${s.num} — which direction are you facing?`, a:dirName, options:opts.length>=4?opts:[dirName,...["North","East","South","West"].filter(x=>x!==dirName).slice(0,3)], emoji:"🧭"});
    }
  });
  return shuffle(qs).slice(0,8);
}

function PatternQuiz({ pattern, hero, heroIdx, onDone, onRelearn }) {
  const [questions] = useState(() => buildPatternQuiz(pattern));
  const [cur, setCur]         = useState(0);
  const [sel, setSel]         = useState(null);
  const [rev, setRev]         = useState(false);
  const [score, setScore]     = useState(0);
  const [answers, setAnswers] = useState([]);
  const [zap, setZap]         = useState("");
  const [zapColor, setZapColor] = useState("#fff");
  const [msg, setMsg]         = useState("");
  const [boom, setBoom]       = useState(false);
  const [shake, setShake]     = useState(false);
  const [done, setDone]       = useState(false);
  const HeroSvg = HERO_SVGS[heroIdx];
  const q = questions[cur];

  function answer(opt) {
    if (rev) return;
    setSel(opt); setRev(true);
    const ok = opt === q.a;
    if (ok) { setScore(s=>s+1); setZap(pick(RIGHT_SFX)); setZapColor(pattern.color); setMsg(pick(RIGHT_MSG)); setBoom(true); setTimeout(()=>setBoom(false),700); }
    else    { setZap(pick(WRONG_SFX)); setZapColor("#ff6b6b"); setMsg(pick(WRONG_MSG)); setShake(true); setTimeout(()=>setShake(false),500); }
    setAnswers(a=>[...a,{isCorrect:ok}]);
  }

  function next() {
    if (cur+1>=questions.length) { setDone(true); return; }
    setCur(c=>c+1); setSel(null); setRev(false); setZap(""); setMsg("");
  }

  if (done) {
    const pct = Math.round((score/questions.length)*100);
    const stars = pct===100?3:pct>=70?2:pct>=40?1:0;
    return (
      <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px",fontFamily:"'Nunito',sans-serif",position:"relative",overflow:"hidden"}}>
        <Bg/>
        <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"400px",textAlign:"center"}}>
          <div style={{animation:"heroFloat 2s ease-in-out infinite",marginBottom:"8px",filter:`drop-shadow(0 4px 16px ${hero.color}88)`}}><HeroSvg size={110}/></div>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(26px,8vw,40px)",color:pattern.color,textShadow:"2px 2px 0 #000",marginBottom:"4px"}}>{pct===100?"PATTERN MASTER!":pct>=70?"GREAT WORK!":"KEEP TRAINING!"}</div>
          <div style={{color:"#aaa",fontWeight:800,fontSize:"14px",marginBottom:"20px"}}>{pattern.name} quiz</div>
          <div style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${pattern.color}44`,borderRadius:"20px",padding:"20px",marginBottom:"20px"}}>
            <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"64px",color:pattern.color,lineHeight:1}}>{score}<span style={{fontSize:"32px",color:"#555"}}>/{questions.length}</span></div>
            <div style={{display:"flex",justifyContent:"center",gap:"8px",margin:"10px 0"}}>
              {[0,1,2].map(i=><div key={i} style={{fontSize:"30px",filter:i<stars?"none":"grayscale(1) opacity(0.2)",animation:i<stars?`starSpin 0.5s ease ${i*0.15}s both`:"none"}}>⭐</div>)}
            </div>
            <div style={{display:"flex",gap:"5px",justifyContent:"center",flexWrap:"wrap"}}>
              {answers.map((a,i)=><div key={i} style={{width:"28px",height:"28px",borderRadius:"50%",background:a.isCorrect?"rgba(106,176,76,0.3)":"rgba(235,77,75,0.3)",border:`2px solid ${a.isCorrect?"#6ab04c":"#eb4d4b"}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bangers'",color:a.isCorrect?"#6ab04c":"#eb4d4b",fontSize:"11px"}}>{i+1}</div>)}
            </div>
          </div>
          <div style={{display:"grid",gap:"10px"}}>
            <button className="cta-btn" onClick={()=>{setCur(0);setSel(null);setRev(false);setScore(0);setAnswers([]);setDone(false);setZap("");setMsg("");}} style={{background:`linear-gradient(135deg,${pattern.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"14px",fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",letterSpacing:"2px",color:"#000",cursor:"pointer",boxShadow:"3px 3px 0 #000",transition:"all 0.2s"}}>🔄 TRY AGAIN</button>
            <button className="cta-btn" onClick={onRelearn} style={{background:"rgba(255,255,255,0.08)",border:`2px solid ${pattern.color}44`,borderRadius:"14px",padding:"12px",fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",letterSpacing:"2px",color:pattern.color,cursor:"pointer",transition:"all 0.2s"}}>📖 LEARN AGAIN</button>
            <button className="cta-btn" onClick={onDone} style={{background:"transparent",border:"2px solid rgba(255,255,255,0.1)",borderRadius:"14px",padding:"12px",fontFamily:"'Bangers',Impact,cursive",fontSize:"16px",letterSpacing:"2px",color:"#666",cursor:"pointer",transition:"all 0.2s"}}>🏠 HOME</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",padding:"16px",fontFamily:"'Nunito',sans-serif",position:"relative",overflow:"hidden"}}>
      <Bg/><Boom active={boom} color={pattern.color}/>
      <div style={{width:"100%",maxWidth:"480px",position:"relative",zIndex:2}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px"}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
            <HeroSvg size={36}/>
            <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"15px",color:pattern.color,letterSpacing:"2px"}}>{pattern.name}</div>
          </div>
          <div style={{background:`${pattern.color}22`,border:`2px solid ${pattern.color}`,borderRadius:"10px",padding:"5px 12px",fontFamily:"'Bangers',Impact,cursive",fontSize:"17px",color:pattern.color}}>⚡ {score}</div>
        </div>
        <Bar val={cur+(rev?1:0)} max={questions.length} color={pattern.color}/>
        <div style={{marginBottom:"14px"}}/>
        <div style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${pattern.color}44`,borderRadius:"20px",padding:"20px",marginBottom:"14px",animation:"slideIn 0.3s ease"}}>
          <div style={{textAlign:"center",fontSize:"42px",marginBottom:"10px"}}>{q.emoji}</div>
          <p style={{color:"#fff",fontSize:"clamp(15px,4vw,19px)",fontWeight:800,textAlign:"center",lineHeight:1.3}}>{q.q}</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",animation:shake?"shake 0.4s ease":"none"}}>
          {q.options.map((opt,i)=>{
            const ok=opt===q.a, picked=opt===sel, labels=["A","B","C","D"];
            let bg="rgba(255,255,255,0.08)",border="2px solid rgba(255,255,255,0.15)",color="#fff",lbg=pattern.color,glow="none";
            if(rev){
              if(ok){bg="rgba(106,176,76,0.25)";border="3px solid #6ab04c";color="#a8e890";lbg="#6ab04c";glow="0 0 16px #6ab04c88";}
              else if(picked){bg="rgba(235,77,75,0.25)";border="3px solid #eb4d4b";color="#ffaaaa";lbg="#eb4d4b";glow="0 0 16px #eb4d4b88";}
              else{bg="rgba(255,255,255,0.03)";border="2px solid rgba(255,255,255,0.05)";color="rgba(255,255,255,0.25)";lbg="#444";}
            }
            return (
              <button key={opt} className="opt-btn" disabled={rev} onClick={()=>answer(opt)}
                style={{background:bg,border,borderRadius:"14px",padding:"14px 10px",cursor:rev?"default":"pointer",color,fontFamily:"'Nunito',sans-serif",fontSize:"clamp(12px,3vw,14px)",fontWeight:800,lineHeight:1.3,textAlign:"center",boxShadow:glow,display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",transition:"all 0.15s",animation:rev&&ok?"powerUp 0.5s ease":"none"}}>
                <div style={{width:"24px",height:"24px",borderRadius:"50%",background:lbg,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"13px",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(0,0,0,0.3)",flexShrink:0}}>{rev&&ok?"✓":rev&&picked&&!ok?"✗":labels[i]}</div>
                {opt}
              </button>
            );
          })}
        </div>
        {rev && (
          <div style={{marginTop:"14px",animation:"popUp 0.35s ease"}}>
            <div style={{textAlign:"center",fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(32px,9vw,50px)",color:zapColor,WebkitTextStroke:"2px #000",textShadow:"3px 3px 0 #000",letterSpacing:"4px",marginBottom:"4px"}}>{zap}</div>
            <div style={{textAlign:"center",fontFamily:"'Bangers',Impact,cursive",fontSize:"16px",color:"#ccc",letterSpacing:"1px",marginBottom:sel!==q.a?"8px":"12px"}}>{msg}</div>
            {sel!==q.a && <div style={{background:"rgba(106,176,76,0.12)",border:"2px solid rgba(106,176,76,0.4)",borderRadius:"12px",padding:"10px 16px",textAlign:"center",fontWeight:800,fontSize:"13px",color:"#a8e890",marginBottom:"12px"}}>✅ Right answer: <span style={{color:"#ffd60a"}}>{q.a}</span></div>}
            <button className="cta-btn" onClick={next} style={{width:"100%",background:`linear-gradient(135deg,${pattern.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"15px",fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",letterSpacing:"3px",color:"#000",cursor:"pointer",boxShadow:"4px 4px 0 #000",transition:"all 0.2s"}}>{cur+1>=questions.length?"🏆 SEE MY SCORE!":"NEXT →"}</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,      setScreen]      = useState("hero-select");
  const [heroIdx,     setHeroIdx]     = useState(null);
  const [patternKey,  setPatternKey]  = useState(null);

  const [belt,        setBelt]        = useState(null);
  const [questions,   setQuestions]   = useState([]);
  const [cur,         setCur]         = useState(0);
  const [sel,         setSel]         = useState(null);
  const [score,       setScore]       = useState(0);
  const [answers,     setAnswers]     = useState([]);
  const [rev,         setRev]         = useState(false);
  const [zap,         setZap]         = useState("");
  const [zapColor,    setZapColor]    = useState("#ffd60a");
  const [msg,         setMsg]         = useState("");
  const [boom,        setBoom]        = useState(false);
  const [shake,       setShake]       = useState(false);
  const [power,       setPower]       = useState(0);
  const [done,        setDone]        = useState(false);

  const hero    = heroIdx !== null ? HEROES[heroIdx] : HEROES[0];
  const HeroSvg = HERO_SVGS[heroIdx !== null ? heroIdx : 0];

  function startTheory(beltKey) {
    const pool = beltKey==="mixed"
      ? shuffle([...ALL_QUESTIONS.white,...ALL_QUESTIONS.yellowStripe,...ALL_QUESTIONS.yellow]).slice(0,10)
      : shuffle(ALL_QUESTIONS[beltKey]).slice(0,8);
    const q = pool.map(item=>({...item,options:shuffle([...new Set(item.options)].slice(0,4))}));
    setBelt(beltKey); setQuestions(q); setCur(0); setScore(0); setAnswers([]);
    setSel(null); setRev(false); setZap(""); setMsg(""); setPower(0); setDone(false);
    setScreen("theory");
  }

  function answer(opt) {
    if (rev) return;
    setSel(opt); setRev(true);
    const ok = opt===questions[cur].a;
    if(ok){ setScore(s=>s+1); setPower(p=>Math.min(100,p+Math.floor(100/questions.length))); setZap(pick(RIGHT_SFX)); setZapColor(hero.color); setMsg(pick(RIGHT_MSG)); setBoom(true); setTimeout(()=>setBoom(false),700); }
    else  { setZap(pick(WRONG_SFX)); setZapColor("#ff6b6b"); setMsg(pick(WRONG_MSG)); setShake(true); setTimeout(()=>setShake(false),500); }
    setAnswers(a=>[...a,{isCorrect:ok,correct:questions[cur].a}]);
  }

  function next() {
    if(cur+1>=questions.length){ setDone(true); return; }
    setCur(c=>c+1); setSel(null); setRev(false); setZap(""); setMsg("");
  }

  const q = questions[cur];
  const pct = questions.length ? Math.round((score/questions.length)*100) : 0;
  const heroStars = pct===100?3:pct>=70?2:pct>=40?1:0;

  // Pattern screens
  if (screen==="pattern-learn" && patternKey) return (<><style>{CSS}</style><PatternLearn pattern={PATTERNS[patternKey]} hero={hero} heroIdx={heroIdx||0} onQuiz={()=>setScreen("pattern-quiz")} onBack={()=>setScreen("mode-select")}/></>);
  if (screen==="pattern-quiz"  && patternKey) return (<><style>{CSS}</style><PatternQuiz  pattern={PATTERNS[patternKey]} hero={hero} heroIdx={heroIdx||0} onDone={()=>setScreen("mode-select")} onRelearn={()=>setScreen("pattern-learn")}/></>);

  const wrap = (content) => (<><style>{CSS}</style><div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px",position:"relative",overflow:"hidden"}}><Bg/>{content}</div></>);

  // Hero select
  if (screen==="hero-select") return wrap(
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"420px",textAlign:"center"}}>
      <div style={{fontSize:"12px",fontFamily:"'Bangers',Impact,cursive",color:"#666",letterSpacing:"4px",marginBottom:"6px"}}>ALFIE'S MARTIAL ARTS PRESENTS</div>
      <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(36px,10vw,54px)",color:"#ffd60a",WebkitTextStroke:"2px #000",textShadow:"4px 4px 0 #000",letterSpacing:"3px",lineHeight:1}}>HERO TRAINING</div>
      <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(22px,6vw,34px)",color:"#fff",textShadow:"3px 3px 0 #000",letterSpacing:"2px",marginBottom:"16px"}}>ACADEMY</div>
      <div style={{animation:"heroFloat 2.5s ease-in-out infinite",marginBottom:"16px",filter:"drop-shadow(0 4px 16px rgba(253,214,10,0.4))"}}>
        {heroIdx !== null ? <HeroSvg size={110}/> : <div style={{fontSize:"64px"}}>🦸</div>}
      </div>
      <div style={{background:"#1a1800",border:"3px solid #ffd60a",borderRadius:"14px",padding:"10px 16px",marginBottom:"20px",fontFamily:"'Bangers',Impact,cursive",fontSize:"16px",color:"#ffd60a",letterSpacing:"1px",position:"relative"}}>
        Choose your hero to begin!
        <div style={{position:"absolute",bottom:"-13px",left:"22px",width:0,height:0,borderLeft:"9px solid transparent",borderRight:"9px solid transparent",borderTop:"13px solid #ffd60a"}}/>
        <div style={{position:"absolute",bottom:"-9px",left:"24px",width:0,height:0,borderLeft:"7px solid transparent",borderRight:"7px solid transparent",borderTop:"11px solid #1a1800"}}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"20px"}}>
        {HEROES.map((h,i)=>{
          const HSvg = HERO_SVGS[i];
          return (
            <button key={i} onClick={()=>setHeroIdx(i)} style={{background:heroIdx===i?h.bg:"rgba(255,255,255,0.05)",border:`3px solid ${heroIdx===i?h.color:"rgba(255,255,255,0.1)"}`,borderRadius:"16px",padding:"12px 8px",cursor:"pointer",transition:"all 0.2s",transform:heroIdx===i?"scale(1.05)":"scale(1)",boxShadow:heroIdx===i?`0 0 20px ${h.color}66`:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px"}}>
              <HSvg size={70}/>
              <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"12px",color:heroIdx===i?h.color:"#888",letterSpacing:"1px"}}>{h.name}</div>
            </button>
          );
        })}
      </div>
      <button className="cta-btn" onClick={()=>heroIdx!==null&&setScreen("mode-select")} disabled={heroIdx===null}
        style={{width:"100%",background:heroIdx!==null?`linear-gradient(135deg,${hero.color},${hero.accent})`:"#333",border:"none",borderRadius:"14px",padding:"18px",fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",letterSpacing:"3px",color:heroIdx!==null?"#000":"#666",cursor:heroIdx!==null?"pointer":"not-allowed",transition:"all 0.2s",boxShadow:heroIdx!==null?`0 4px 24px ${hero.color}55`:"none"}}>
        {heroIdx!==null?`ACTIVATE ${hero.name} →`:"PICK YOUR HERO FIRST"}
      </button>
    </div>
  );

  // Mode select
  if (screen==="mode-select") return wrap(
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"420px"}}>
      <div style={{display:"flex",alignItems:"center",gap:"16px",marginBottom:"20px"}}>
        <div style={{filter:`drop-shadow(0 2px 8px ${hero.color}66)`}}><HeroSvg size={70}/></div>
        <div>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"11px",color:hero.color,letterSpacing:"3px"}}>HERO ACTIVATED</div>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"24px",color:"#fff",textShadow:"2px 2px 0 #000"}}>{hero.name}</div>
        </div>
      </div>
      <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"13px",color:"#666",letterSpacing:"3px",marginBottom:"14px"}}>CHOOSE YOUR MISSION</div>
      <div style={{display:"grid",gap:"12px",marginBottom:"16px"}}>
        <button className="belt-btn" onClick={()=>setScreen("belt-select")} style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${hero.color}66`,borderRadius:"16px",padding:"18px",cursor:"pointer",display:"flex",alignItems:"center",gap:"14px",transition:"all 0.2s",textAlign:"left",boxShadow:`0 0 20px ${hero.color}11`}}>
          <div style={{fontSize:"40px"}}>🧠</div>
          <div><div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",color:hero.color,letterSpacing:"1px"}}>THEORY QUIZ</div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:"12px",color:"#888",fontWeight:700,marginTop:"2px"}}>Korean words, stances, tenets and more</div></div>
          <div style={{marginLeft:"auto",fontFamily:"'Bangers',Impact,cursive",fontSize:"24px",color:hero.color}}>→</div>
        </button>
        <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"11px",color:"#555",letterSpacing:"3px",marginBottom:"4px"}}>PATTERNS (TUL)</div>
        {Object.entries(PATTERNS).map(([key,p])=>(
          <button key={key} className="belt-btn" onClick={()=>{setPatternKey(key);setScreen("pattern-learn");}} style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${p.color}66`,borderRadius:"16px",padding:"16px",cursor:"pointer",display:"flex",alignItems:"center",gap:"12px",transition:"all 0.2s",textAlign:"left"}}>
            <div style={{fontSize:"36px"}}>{p.icon}</div>
            <div><div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",color:p.color,letterSpacing:"1px"}}>{p.name}</div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:"12px",color:"#888",fontWeight:700,marginTop:"2px"}}>{p.moves} moves · {p.belt} · {p.meaning}</div></div>
            <div style={{marginLeft:"auto",fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",color:p.color}}>→</div>
          </button>
        ))}
      </div>
      <button onClick={()=>setScreen("hero-select")} style={{background:"transparent",border:"2px solid rgba(255,255,255,0.1)",borderRadius:"10px",padding:"10px 20px",color:"#555",fontFamily:"'Bangers',Impact,cursive",fontSize:"14px",letterSpacing:"2px",cursor:"pointer",width:"100%"}}>← CHANGE HERO</button>
    </div>
  );

  // Belt select
  if (screen==="belt-select") return wrap(
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"420px"}}>
      <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"20px"}}>
        <HeroSvg size={50}/>
        <div><div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"11px",color:hero.color,letterSpacing:"3px"}}>THEORY QUIZ</div><div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",color:"#fff",textShadow:"2px 2px 0 #000"}}>CHOOSE YOUR BELT</div></div>
      </div>
      <div style={{display:"grid",gap:"12px",marginBottom:"14px"}}>
        {BELTS.map(b=>(
          <button key={b.key} className="belt-btn" onClick={()=>startTheory(b.key)} style={{background:b.color,border:"3px solid #000",borderRadius:"14px",padding:"14px 18px",cursor:"pointer",display:"flex",alignItems:"center",gap:"14px",boxShadow:"4px 4px 0 #000",transition:"all 0.2s",textAlign:"left"}}>
            <div style={{fontSize:"28px"}}>{b.icon}</div>
            <div><div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",color:b.textColor,letterSpacing:"1px"}}>{b.label}</div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:"12px",color:b.textColor,opacity:0.6,fontWeight:700}}>{b.desc}</div></div>
            <div style={{marginLeft:"auto",fontFamily:"'Bangers',Impact,cursive",fontSize:"24px",color:b.textColor}}>→</div>
          </button>
        ))}
        <button className="belt-btn" onClick={()=>startTheory("mixed")} style={{background:"linear-gradient(135deg,#f0f0ea,#fde74c,#f5c800)",border:"3px solid #000",borderRadius:"14px",padding:"14px 18px",cursor:"pointer",display:"flex",alignItems:"center",gap:"14px",boxShadow:"4px 4px 0 #000",transition:"all 0.2s",textAlign:"left"}}>
          <div style={{fontSize:"28px"}}>🏆</div>
          <div><div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",color:"#111",letterSpacing:"1px"}}>ALL BELTS!</div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:"12px",color:"#111",opacity:0.6,fontWeight:700}}>Ultimate hero test</div></div>
          <div style={{marginLeft:"auto",fontFamily:"'Bangers',Impact,cursive",fontSize:"24px",color:"#111"}}>→</div>
        </button>
      </div>
      <button onClick={()=>setScreen("mode-select")} style={{background:"transparent",border:`2px solid ${hero.color}44`,borderRadius:"10px",padding:"10px 20px",color:hero.color,fontFamily:"'Bangers',Impact,cursive",fontSize:"15px",letterSpacing:"2px",cursor:"pointer",width:"100%"}}>← BACK</button>
    </div>
  );

  // Theory quiz
  if (screen==="theory" && !done && q) return (
    <><style>{CSS}</style>
    <Boom active={boom} color={hero.color}/>
    <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",padding:"16px",position:"relative",overflow:"hidden",fontFamily:"'Nunito',sans-serif"}}>
      <Bg/>
      <div style={{width:"100%",maxWidth:"480px",position:"relative",zIndex:2}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
            <HeroSvg size={36}/>
            <div style={{width:"110px"}}>
              <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"10px",color:hero.color,letterSpacing:"2px"}}>POWER LEVEL</div>
              <Bar val={power} max={100} color={hero.color}/>
            </div>
          </div>
          <div style={{background:`${hero.color}22`,border:`2px solid ${hero.color}`,borderRadius:"10px",padding:"5px 12px",fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",color:hero.color,letterSpacing:"2px"}}>⚡ {score}</div>
        </div>
        <div style={{display:"flex",gap:"5px",justifyContent:"center",marginBottom:"12px"}}>
          {Array.from({length:questions.length},(_,i)=>(
            <div key={i} style={{width:i===cur?"20px":"8px",height:"8px",borderRadius:"4px",background:i<answers.length?(answers[i].isCorrect?"#6ab04c":"#eb4d4b"):i===cur?hero.color:"rgba(255,255,255,0.15)",transition:"all 0.3s",boxShadow:i===cur?`0 0 8px ${hero.color}`:"none"}}/>
          ))}
        </div>
        <div style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${hero.color}44`,borderRadius:"20px",padding:"18px",marginBottom:"12px",position:"relative",animation:"slideIn 0.3s ease"}}>
          <div style={{position:"absolute",top:"-13px",left:"18px",background:hero.color,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"12px",letterSpacing:"2px",padding:"2px 12px",borderRadius:"6px",border:"2px solid #000",boxShadow:"2px 2px 0 #000"}}>Q{cur+1} OF {questions.length}</div>
          <div style={{textAlign:"center",fontSize:"44px",marginBottom:"8px",marginTop:"6px"}}>{q.emoji}</div>
          <p style={{color:"#fff",fontSize:"clamp(16px,4.5vw,20px)",fontWeight:800,textAlign:"center",lineHeight:1.3}}>{q.q}</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",animation:shake?"shake 0.4s ease":"none"}}>
          {q.options.map((opt,i)=>{
            const ok=opt===q.a, picked=opt===sel, labels=["A","B","C","D"];
            let bg="rgba(255,255,255,0.08)",border="2px solid rgba(255,255,255,0.15)",color="#fff",lbg=hero.color,glow="none";
            if(rev){
              if(ok){bg="rgba(106,176,76,0.25)";border="3px solid #6ab04c";color="#a8e890";lbg="#6ab04c";glow="0 0 16px #6ab04c88";}
              else if(picked){bg="rgba(235,77,75,0.25)";border="3px solid #eb4d4b";color="#ffaaaa";lbg="#eb4d4b";glow="0 0 16px #eb4d4b88";}
              else{bg="rgba(255,255,255,0.03)";border="2px solid rgba(255,255,255,0.05)";color="rgba(255,255,255,0.25)";lbg="#444";}
            }
            return (
              <button key={opt} className="opt-btn" disabled={rev} onClick={()=>answer(opt)}
                style={{background:bg,border,borderRadius:"14px",padding:"14px 10px",cursor:rev?"default":"pointer",color,fontFamily:"'Nunito',sans-serif",fontSize:"clamp(13px,3.2vw,15px)",fontWeight:800,lineHeight:1.3,textAlign:"center",boxShadow:glow,display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",transition:"all 0.15s",animation:rev&&ok?"powerUp 0.5s ease":"none"}}>
                <div style={{width:"26px",height:"26px",borderRadius:"50%",background:lbg,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"13px",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(0,0,0,0.3)",flexShrink:0}}>{rev&&ok?"✓":rev&&picked&&!ok?"✗":labels[i]}</div>
                {opt}
              </button>
            );
          })}
        </div>
        {rev && (
          <div style={{marginTop:"14px",animation:"popUp 0.35s ease"}}>
            <div style={{textAlign:"center",fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(32px,9vw,52px)",color:zapColor,WebkitTextStroke:"2px #000",textShadow:"3px 3px 0 #000",letterSpacing:"4px",marginBottom:"4px"}}>{zap}</div>
            <div style={{textAlign:"center",fontFamily:"'Bangers',Impact,cursive",fontSize:"16px",color:"#ccc",letterSpacing:"1px",marginBottom:sel!==q.a?"8px":"12px"}}>{msg}</div>
            {sel!==q.a && <div style={{background:"rgba(106,176,76,0.12)",border:"2px solid rgba(106,176,76,0.4)",borderRadius:"12px",padding:"10px 16px",textAlign:"center",fontWeight:800,fontSize:"13px",color:"#a8e890",marginBottom:"12px"}}>✅ Right answer: <span style={{color:"#ffd60a"}}>{q.a}</span></div>}
            <button className="cta-btn" onClick={next} style={{width:"100%",background:`linear-gradient(135deg,${hero.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"15px",fontFamily:"'Bangers',Impact,cursive",fontSize:"21px",letterSpacing:"3px",color:"#000",cursor:"pointer",boxShadow:"4px 4px 0 #000",transition:"all 0.2s"}}>{cur+1>=questions.length?"🏆 SEE MY SCORE!":"NEXT MISSION →"}</button>
          </div>
        )}
      </div>
    </div></>
  );

  // Theory result
  if (screen==="theory" && done) {
    const rank = pct===100?{title:"LEGENDARY HERO",icon:"🏆",desc:"Perfect! Unstoppable.",color:"#ffd60a"}
      :pct>=70?{title:"MIGHTY HERO",icon:"⚡",desc:"Brilliant! Keep training!",color:hero.color}
      :pct>=40?{title:"HERO IN TRAINING",icon:"💪",desc:"Good work. More practice!",color:"#48cae4"}
      :{title:"ROOKIE HERO",icon:"🌱",desc:"Every hero starts somewhere!",color:"#a8e890"};
    return wrap(
      <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"420px",textAlign:"center"}}>
        <div style={{animation:"heroFloat 2s ease-in-out infinite",marginBottom:"8px",filter:`drop-shadow(0 4px 20px ${hero.color}88)`}}><HeroSvg size={120}/></div>
        <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(26px,8vw,42px)",color:rank.color,textShadow:"3px 3px 0 #000",marginBottom:"4px"}}>{rank.title}</div>
        <div style={{color:"#aaa",fontWeight:800,fontSize:"14px",marginBottom:"20px"}}>{rank.desc}</div>
        <div style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${rank.color}44`,borderRadius:"20px",padding:"22px",marginBottom:"20px",boxShadow:`0 0 40px ${rank.color}22`}}>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(56px,14vw,76px)",color:rank.color,lineHeight:1,textShadow:"3px 3px 0 #000"}}>{score}<span style={{fontSize:"0.45em",color:"#555"}}>/{questions.length}</span></div>
          <div style={{display:"flex",justifyContent:"center",gap:"10px",margin:"10px 0"}}>
            {[0,1,2].map(i=><div key={i} style={{fontSize:"34px",filter:i<heroStars?"none":"grayscale(1) opacity(0.2)",animation:i<heroStars?`starSpin 0.5s ease ${i*0.15}s both`:"none"}}>⭐</div>)}
          </div>
          <div style={{display:"flex",gap:"5px",justifyContent:"center",flexWrap:"wrap"}}>
            {answers.map((a,i)=><div key={i} style={{width:"30px",height:"30px",borderRadius:"50%",background:a.isCorrect?"rgba(106,176,76,0.3)":"rgba(235,77,75,0.3)",border:`2px solid ${a.isCorrect?"#6ab04c":"#eb4d4b"}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bangers'",color:a.isCorrect?"#6ab04c":"#eb4d4b",fontSize:"12px"}}>{i+1}</div>)}
          </div>
        </div>
        <div style={{display:"grid",gap:"10px"}}>
          <button className="cta-btn" onClick={()=>startTheory(belt)} style={{background:`linear-gradient(135deg,${hero.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"15px",fontFamily:"'Bangers',Impact,cursive",fontSize:"21px",letterSpacing:"3px",color:"#000",cursor:"pointer",boxShadow:"4px 4px 0 #000",transition:"all 0.2s"}}>🔄 PLAY AGAIN!</button>
          <button className="cta-btn" onClick={()=>setScreen("mode-select")} style={{background:"rgba(255,255,255,0.08)",border:`2px solid ${hero.color}44`,borderRadius:"14px",padding:"13px",fontFamily:"'Bangers',Impact,cursive",fontSize:"17px",letterSpacing:"2px",color:hero.color,cursor:"pointer",transition:"all 0.2s"}}>⚔️ NEW MISSION</button>
          <button className="cta-btn" onClick={()=>setScreen("hero-select")} style={{background:"transparent",border:"2px solid rgba(255,255,255,0.1)",borderRadius:"14px",padding:"11px",fontFamily:"'Bangers',Impact,cursive",fontSize:"15px",letterSpacing:"2px",color:"#666",cursor:"pointer",transition:"all 0.2s"}}>🦸 CHANGE HERO</button>
        </div>
      </div>
    );
  }

  return null;
}
