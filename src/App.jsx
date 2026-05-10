import { useState } from "react";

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

const PATTERNS = {
  chonji: {
    name: "Chon-Ji", korean: "천지", meaning: "Heaven and Earth", moves: 19,
    belt: "Yellow Stripe", color: "#48cae4", icon: "🌍",
    desc: "The first pattern. Two parts: Heaven and Earth.",
    steps: [
      { num:1,  move:"Left walking stance",  action:"Low outer forearm block",       dir:"West",  emoji:"🛡️" },
      { num:2,  move:"Right walking stance", action:"Obverse punch",                 dir:"West",  emoji:"👊" },
      { num:3,  move:"Right walking stance", action:"Low outer forearm block",       dir:"East",  emoji:"🛡️" },
      { num:4,  move:"Left walking stance",  action:"Obverse punch",                 dir:"East",  emoji:"👊" },
      { num:5,  move:"Left walking stance",  action:"Low outer forearm block",       dir:"North", emoji:"🛡️" },
      { num:6,  move:"Right walking stance", action:"Obverse punch",                 dir:"North", emoji:"👊" },
      { num:7,  move:"Right walking stance", action:"Obverse punch",                 dir:"North", emoji:"👊" },
      { num:8,  move:"Left walking stance",  action:"Low outer forearm block",       dir:"South", emoji:"🛡️" },
      { num:9,  move:"Right walking stance", action:"Obverse punch",                 dir:"South", emoji:"👊" },
      { num:10, move:"Right walking stance", action:"Obverse punch",                 dir:"South", emoji:"👊" },
      { num:11, move:"Left walking stance",  action:"Middle inner forearm block",    dir:"West",  emoji:"🛡️" },
      { num:12, move:"Right walking stance", action:"Obverse punch",                 dir:"West",  emoji:"👊" },
      { num:13, move:"Right walking stance", action:"Middle inner forearm block",    dir:"East",  emoji:"🛡️" },
      { num:14, move:"Left walking stance",  action:"Obverse punch",                 dir:"East",  emoji:"👊" },
      { num:15, move:"Left walking stance",  action:"Middle inner forearm block",    dir:"North", emoji:"🛡️" },
      { num:16, move:"Right walking stance", action:"Obverse punch",                 dir:"North", emoji:"👊" },
      { num:17, move:"Right walking stance", action:"Obverse punch",                 dir:"North", emoji:"👊" },
      { num:18, move:"Left walking stance",  action:"Middle inner forearm block",    dir:"South", emoji:"🛡️" },
      { num:19, move:"Right walking stance", action:"Obverse punch - KIHAP!",        dir:"South", emoji:"💥" },
    ],
  },
  dangun: {
    name: "Dan-Gun", korean: "단군", meaning: "Legendary founder of Korea", moves: 21,
    belt: "Yellow Belt", color: "#f5c800", icon: "⚔️",
    desc: "Named after the Holy Dan-Gun who founded Korea in 2333 BC.",
    steps: [
      { num:1,  move:"Left walking stance",  action:"High outer forearm block",      dir:"West",  emoji:"🛡️" },
      { num:2,  move:"Right walking stance", action:"High punch",                    dir:"West",  emoji:"👊" },
      { num:3,  move:"Right walking stance", action:"High outer forearm block",      dir:"East",  emoji:"🛡️" },
      { num:4,  move:"Left walking stance",  action:"High punch",                    dir:"East",  emoji:"👊" },
      { num:5,  move:"Left walking stance",  action:"High outer forearm block",      dir:"North", emoji:"🛡️" },
      { num:6,  move:"Right walking stance", action:"High punch",                    dir:"North", emoji:"👊" },
      { num:7,  move:"Right walking stance", action:"High punch",                    dir:"North", emoji:"👊" },
      { num:8,  move:"Left walking stance",  action:"High punch",                    dir:"North", emoji:"👊" },
      { num:9,  move:"Right L-stance",       action:"Knife-hand guarding block",     dir:"West",  emoji:"🤚" },
      { num:10, move:"Right walking stance", action:"Spear finger thrust",           dir:"West",  emoji:"☝️" },
      { num:11, move:"Left L-stance",        action:"Knife-hand guarding block",     dir:"East",  emoji:"🤚" },
      { num:12, move:"Left walking stance",  action:"Spear finger thrust",           dir:"East",  emoji:"☝️" },
      { num:13, move:"Left walking stance",  action:"High outer forearm block",      dir:"North", emoji:"🛡️" },
      { num:14, move:"Right walking stance", action:"High punch",                    dir:"North", emoji:"👊" },
      { num:15, move:"Right walking stance", action:"High punch",                    dir:"North", emoji:"👊" },
      { num:16, move:"Left walking stance",  action:"High punch",                    dir:"North", emoji:"👊" },
      { num:17, move:"Right L-stance",       action:"Knife-hand guarding block",     dir:"West",  emoji:"🤚" },
      { num:18, move:"Right walking stance", action:"Spear finger thrust",           dir:"West",  emoji:"☝️" },
      { num:19, move:"Left L-stance",        action:"Knife-hand guarding block",     dir:"East",  emoji:"🤚" },
      { num:20, move:"Left walking stance",  action:"Spear finger thrust",           dir:"East",  emoji:"☝️" },
      { num:21, move:"Right walking stance", action:"High punch - KIHAP!",           dir:"North", emoji:"💥" },
    ],
  },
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
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bangers&family=Nunito:wght@700;800;900&display=swap');
  * { box-sizing:border-box; margin:0; padding:0; }
  @keyframes heroFloat { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-12px) rotate(2deg)} }
  @keyframes popUp { 0%{transform:scale(0) translateY(20px);opacity:0} 70%{transform:scale(1.1) translateY(-4px);opacity:1} 100%{transform:scale(1) translateY(0);opacity:1} }
  @keyframes slideIn { 0%{transform:translateX(40px);opacity:0} 100%{transform:translateX(0);opacity:1} }
  @keyframes fadeIn { 0%{opacity:0;transform:translateY(10px)} 100%{opacity:1;transform:translateY(0)} }
  @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-10px) rotate(-2deg)} 75%{transform:translateX(10px) rotate(2deg)} }
  @keyframes shimmer { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }
  @keyframes starSpin { 0%{transform:scale(0) rotate(0deg);opacity:0} 60%{transform:scale(1.3) rotate(200deg);opacity:1} 100%{transform:scale(1) rotate(360deg);opacity:1} }
  @keyframes powerUp { 0%{transform:scale(1)} 50%{transform:scale(1.08);filter:brightness(1.3)} 100%{transform:scale(1)} }
  @keyframes explode0 { to{transform:translate(80px,-60px) scale(0);opacity:0} }
  @keyframes explode1 { to{transform:translate(-80px,-60px) scale(0);opacity:0} }
  @keyframes explode2 { to{transform:translate(40px,90px) scale(0);opacity:0} }
  @keyframes explode3 { to{transform:translate(-40px,90px) scale(0);opacity:0} }
  .opt-btn:hover:not(:disabled){transform:scale(1.04) translateY(-2px)!important}
  .opt-btn:active:not(:disabled){transform:scale(0.96)!important}
  .cta-btn:hover{transform:scale(1.04) translateY(-2px)!important;filter:brightness(1.1)}
  .cta-btn:active{transform:scale(0.97)!important}
  .belt-btn:hover{transform:translateY(-4px) scale(1.02)!important}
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
    <div style={{width:"100%",height:"14px",background:"rgba(0,0,0,0.4)",borderRadius:"8px",border:"2px solid rgba(255,255,255,0.2)",overflow:"hidden"}}>
      <div style={{height:"100%",width:`${(val/max)*100}%`,background:`linear-gradient(90deg,${color},${color}dd)`,borderRadius:"6px",transition:"width 0.5s",boxShadow:`0 0 8px ${color}`,position:"relative",overflow:"hidden"}}>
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

function Bubble({ text, color, bg }) {
  return (
    <div style={{background:bg,border:`3px solid ${color}`,borderRadius:"16px",padding:"12px 18px",position:"relative",color,fontFamily:"'Bangers',Impact,cursive",fontSize:"17px",letterSpacing:"1px",marginBottom:"28px"}}>
      {text}
      <div style={{position:"absolute",bottom:"-14px",left:"24px",width:0,height:0,borderLeft:"10px solid transparent",borderRight:"10px solid transparent",borderTop:`14px solid ${color}`}}/>
      <div style={{position:"absolute",bottom:"-10px",left:"26px",width:0,height:0,borderLeft:"8px solid transparent",borderRight:"8px solid transparent",borderTop:`12px solid ${bg}`}}/>
    </div>
  );
}

function PatternLearn({ pattern, hero, onQuiz, onBack }) {
  const [step, setStep] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const s = pattern.steps[step];
  const total = pattern.steps.length;

  if (showAll) return (
    <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px",fontFamily:"'Nunito',sans-serif",position:"relative",overflow:"hidden"}}>
      <Bg/>
      <div style={{width:"100%",maxWidth:"480px",position:"relative",zIndex:2}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"16px"}}>
          <button onClick={()=>setShowAll(false)} style={{background:"transparent",border:`2px solid ${hero.color}44`,borderRadius:"10px",padding:"8px 16px",color:hero.color,fontFamily:"'Bangers',Impact,cursive",fontSize:"15px",letterSpacing:"2px",cursor:"pointer"}}>← BACK</button>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",color:pattern.color,letterSpacing:"2px",textShadow:"2px 2px 0 #000"}}>{pattern.name} — ALL {total} MOVES</div>
        </div>
        <div style={{display:"grid",gap:"6px",marginBottom:"20px"}}>
          {pattern.steps.map((s,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"10px",padding:"10px 14px",display:"flex",gap:"12px",alignItems:"center",animation:`fadeIn 0.3s ease ${i*0.03}s both`}}>
              <div style={{width:"28px",height:"28px",borderRadius:"50%",background:pattern.color,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"14px",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{s.num}</div>
              <div style={{flex:1}}>
                <div style={{color:"#fff",fontSize:"13px",fontWeight:800}}>{s.action}</div>
                <div style={{color:"#888",fontSize:"11px",marginTop:"2px"}}>{s.move} · {s.dir}</div>
              </div>
              <div style={{fontSize:"18px"}}>{s.emoji}</div>
            </div>
          ))}
        </div>
        <button className="cta-btn" onClick={onQuiz} style={{width:"100%",background:`linear-gradient(135deg,${pattern.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"16px",fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",letterSpacing:"3px",color:"#000",cursor:"pointer",boxShadow:"4px 4px 0 #000",transition:"all 0.2s"}}>
          ⚔️ TEST ME ON THIS!
        </button>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px",fontFamily:"'Nunito',sans-serif",position:"relative",overflow:"hidden"}}>
      <Bg/>
      <div style={{width:"100%",maxWidth:"480px",position:"relative",zIndex:2}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"12px"}}>
          <button onClick={onBack} style={{background:"transparent",border:`2px solid ${hero.color}44`,borderRadius:"10px",padding:"6px 14px",color:hero.color,fontFamily:"'Bangers',Impact,cursive",fontSize:"14px",letterSpacing:"2px",cursor:"pointer"}}>← BACK</button>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"12px",color:"#666",letterSpacing:"2px"}}>MOVE {step+1} OF {total}</div>
          <button onClick={()=>setShowAll(true)} style={{background:"transparent",border:`2px solid ${pattern.color}44`,borderRadius:"10px",padding:"6px 14px",color:pattern.color,fontFamily:"'Bangers',Impact,cursive",fontSize:"14px",letterSpacing:"2px",cursor:"pointer"}}>ALL →</button>
        </div>
        <Bar val={step+1} max={total} color={pattern.color}/>
        <div style={{marginBottom:"16px"}}/>
        <div style={{textAlign:"center",marginBottom:"10px"}}>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"13px",color:"#666",letterSpacing:"3px"}}>{pattern.name.toUpperCase()} PATTERN</div>
        </div>
        <div key={step} style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${pattern.color}55`,borderRadius:"20px",padding:"28px 24px",marginBottom:"16px",textAlign:"center",animation:"slideIn 0.3s ease",boxShadow:`0 0 30px ${pattern.color}22`}}>
          <div style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"52px",height:"52px",borderRadius:"50%",background:pattern.color,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"26px",border:"3px solid #000",boxShadow:"3px 3px 0 #000",marginBottom:"14px"}}>{s.num}</div>
          <div style={{fontSize:"50px",marginBottom:"12px"}}>{s.emoji}</div>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(20px,6vw,28px)",color:"#fff",letterSpacing:"1px",marginBottom:"10px",lineHeight:1.2}}>{s.action}</div>
          <div style={{background:"rgba(0,0,0,0.3)",borderRadius:"10px",padding:"10px 16px",display:"inline-block"}}>
            <div style={{color:"#aaa",fontSize:"13px",fontWeight:800}}>{s.move}</div>
            <div style={{color:pattern.color,fontSize:"12px",fontWeight:700,marginTop:"2px",letterSpacing:"1px"}}>FACING {s.dir}</div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:step>0?"1fr 2fr":"1fr",gap:"10px",marginBottom:"12px"}}>
          {step>0&&<button className="cta-btn" onClick={()=>setStep(s=>s-1)} style={{background:"rgba(255,255,255,0.08)",border:"2px solid rgba(255,255,255,0.15)",borderRadius:"14px",padding:"14px",fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",color:"#fff",cursor:"pointer",transition:"all 0.2s",letterSpacing:"2px"}}>← BACK</button>}
          {step<total-1
            ?<button className="cta-btn" onClick={()=>setStep(s=>s+1)} style={{background:`linear-gradient(135deg,${pattern.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"14px",fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",color:"#000",cursor:"pointer",boxShadow:"3px 3px 0 #000",transition:"all 0.2s",letterSpacing:"2px"}}>NEXT MOVE →</button>
            :<button className="cta-btn" onClick={onQuiz} style={{background:`linear-gradient(135deg,${pattern.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"14px",fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",color:"#000",cursor:"pointer",boxShadow:"3px 3px 0 #000",transition:"all 0.2s",letterSpacing:"2px"}}>⚔️ TEST ME!</button>
          }
        </div>
        <div style={{display:"flex",gap:"4px",justifyContent:"center",flexWrap:"wrap"}}>
          {pattern.steps.map((_,i)=>(
            <div key={i} onClick={()=>setStep(i)} style={{width:i===step?"18px":"7px",height:"7px",borderRadius:"4px",background:i<step?pattern.color:i===step?"#fff":"rgba(255,255,255,0.15)",transition:"all 0.3s",cursor:"pointer"}}/>
          ))}
        </div>
      </div>
    </div>
  );
}

function buildPatternQuiz(pattern) {
  const qs = [];
  const steps = pattern.steps;
  steps.forEach((s,i)=>{
    if(i%3===0){
      const wrongs=shuffle(steps.filter((_,j)=>j!==i).map(x=>x.action));
      qs.push({q:`Move ${s.num}: what do you do?`,a:s.action,options:shuffle([s.action,...wrongs.slice(0,3)]),emoji:"🔢"});
    }
  });
  steps.slice(0,-1).forEach((s,i)=>{
    if(i%4===1){
      const next=steps[i+1].action;
      const wrongs=shuffle(steps.filter((_,j)=>j!==i+1).map(x=>x.action));
      qs.push({q:`After "${s.action}", what comes next?`,a:next,options:shuffle([next,...wrongs.slice(0,3)]),emoji:"➡️"});
    }
  });
  steps.forEach((s,i)=>{
    if(i%5===2){
      const stances=[...new Set(steps.map(x=>x.move))];
      const wrong=shuffle(stances.filter(x=>x!==s.move));
      qs.push({q:`Move ${s.num} — which stance?`,a:s.move,options:shuffle([s.move,...wrong.slice(0,3)]),emoji:"🦵"});
    }
  });
  return shuffle(qs).slice(0,8);
}

function PatternQuiz({ pattern, hero, onDone, onRelearn }) {
  const [questions] = useState(()=>buildPatternQuiz(pattern));
  const [cur, setCur] = useState(0);
  const [sel, setSel] = useState(null);
  const [rev, setRev] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [zap, setZap] = useState("");
  const [zapColor, setZapColor] = useState("#fff");
  const [msg, setMsg] = useState("");
  const [boom, setBoom] = useState(false);
  const [shake, setShake] = useState(false);
  const [done, setDone] = useState(false);

  const q = questions[cur];

  function answer(opt) {
    if(rev) return;
    setSel(opt); setRev(true);
    const ok = opt===q.a;
    if(ok){ setScore(s=>s+1); setZap(pick(RIGHT_SFX)); setZapColor(pattern.color); setMsg(pick(RIGHT_MSG)); setBoom(true); setTimeout(()=>setBoom(false),700); }
    else { setZap(pick(WRONG_SFX)); setZapColor("#ff6b6b"); setMsg(pick(WRONG_MSG)); setShake(true); setTimeout(()=>setShake(false),500); }
    setAnswers(a=>[...a,{isCorrect:ok}]);
  }

  function next() {
    if(cur+1>=questions.length){ setDone(true); return; }
    setCur(c=>c+1); setSel(null); setRev(false); setZap(""); setMsg("");
  }

  if(done){
    const pct=Math.round((score/questions.length)*100);
    const stars=pct===100?3:pct>=70?2:pct>=40?1:0;
    return(
      <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px",fontFamily:"'Nunito',sans-serif",position:"relative",overflow:"hidden"}}>
        <Bg/>
        <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"400px",textAlign:"center"}}>
          <div style={{fontSize:"72px",animation:"heroFloat 2s ease-in-out infinite",marginBottom:"8px"}}>{pct>=70?"🏆":"💪"}</div>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(26px,8vw,40px)",color:pattern.color,textShadow:"2px 2px 0 #000",marginBottom:"4px"}}>{pct===100?"PATTERN MASTER!":pct>=70?"GREAT WORK!":"KEEP TRAINING!"}</div>
          <div style={{color:"#aaa",fontWeight:800,fontSize:"14px",marginBottom:"24px"}}>{pattern.name} quiz</div>
          <div style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${pattern.color}44`,borderRadius:"20px",padding:"24px",marginBottom:"20px"}}>
            <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"72px",color:pattern.color,lineHeight:1}}>{score}<span style={{fontSize:"36px",color:"#555"}}>/{questions.length}</span></div>
            <div style={{display:"flex",justifyContent:"center",gap:"8px",margin:"12px 0"}}>
              {[0,1,2].map(i=><div key={i} style={{fontSize:"32px",filter:i<stars?"none":"grayscale(1) opacity(0.2)",animation:i<stars?`starSpin 0.5s ease ${i*0.15}s both`:"none"}}>⭐</div>)}
            </div>
            <div style={{display:"flex",gap:"6px",justifyContent:"center",flexWrap:"wrap"}}>
              {answers.map((a,i)=><div key={i} style={{width:"30px",height:"30px",borderRadius:"50%",background:a.isCorrect?"rgba(106,176,76,0.3)":"rgba(235,77,75,0.3)",border:`2px solid ${a.isCorrect?"#6ab04c":"#eb4d4b"}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bangers'",color:a.isCorrect?"#6ab04c":"#eb4d4b",fontSize:"12px"}}>{i+1}</div>)}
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

  return(
    <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",padding:"16px",fontFamily:"'Nunito',sans-serif",position:"relative",overflow:"hidden"}}>
      <Bg/><Boom active={boom} color={pattern.color}/>
      <div style={{width:"100%",maxWidth:"480px",position:"relative",zIndex:2}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px"}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px"}}><div style={{fontSize:"24px"}}>{hero.icon}</div><div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"16px",color:pattern.color,letterSpacing:"2px"}}>{pattern.name}</div></div>
          <div style={{background:`${pattern.color}22`,border:`2px solid ${pattern.color}`,borderRadius:"10px",padding:"5px 12px",fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",color:pattern.color}}>⚡ {score}</div>
        </div>
        <Bar val={cur+(rev?1:0)} max={questions.length} color={pattern.color}/>
        <div style={{marginBottom:"14px"}}/>
        <div style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${pattern.color}44`,borderRadius:"20px",padding:"22px 20px",marginBottom:"14px",animation:"slideIn 0.3s ease"}}>
          <div style={{textAlign:"center",fontSize:"44px",marginBottom:"10px"}}>{q.emoji}</div>
          <p style={{color:"#fff",fontSize:"clamp(15px,4vw,19px)",fontWeight:800,textAlign:"center",lineHeight:1.3}}>{q.q}</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",animation:shake?"shake 0.4s ease":"none"}}>
          {q.options.map((opt,i)=>{
            const ok=opt===q.a,picked=opt===sel,labels=["A","B","C","D"];
            let bg="rgba(255,255,255,0.08)",border="2px solid rgba(255,255,255,0.15)",color="#fff",lbg=pattern.color,glow="none";
            if(rev){
              if(ok){bg="rgba(106,176,76,0.25)";border="3px solid #6ab04c";color="#a8e890";lbg="#6ab04c";glow="0 0 16px #6ab04c88";}
              else if(picked){bg="rgba(235,77,75,0.25)";border="3px solid #eb4d4b";color="#ffaaaa";lbg="#eb4d4b";glow="0 0 16px #eb4d4b88";}
              else{bg="rgba(255,255,255,0.03)";border="2px solid rgba(255,255,255,0.05)";color="rgba(255,255,255,0.25)";lbg="#444";}
            }
            return(
              <button key={opt} className="opt-btn" disabled={rev} onClick={()=>answer(opt)}
                style={{background:bg,border,borderRadius:"14px",padding:"14px 10px",cursor:rev?"default":"pointer",color,fontFamily:"'Nunito',sans-serif",fontSize:"clamp(12px,3vw,14px)",fontWeight:800,lineHeight:1.3,textAlign:"center",boxShadow:glow,display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",transition:"all 0.15s",animation:rev&&ok?"powerUp 0.5s ease":"none"}}>
                <div style={{width:"26px",height:"26px",borderRadius:"50%",background:lbg,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"14px",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(0,0,0,0.3)",flexShrink:0}}>{rev&&ok?"✓":rev&&picked&&!ok?"✗":labels[i]}</div>
                {opt}
              </button>
            );
          })}
        </div>
        {rev&&(
          <div style={{marginTop:"14px",animation:"popUp 0.35s ease"}}>
            <div style={{textAlign:"center",fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(32px,9vw,52px)",color:zapColor,WebkitTextStroke:"2px #000",textShadow:"3px 3px 0 #000",letterSpacing:"4px",marginBottom:"4px"}}>{zap}</div>
            <div style={{textAlign:"center",fontFamily:"'Bangers',Impact,cursive",fontSize:"17px",color:"#ccc",letterSpacing:"1px",marginBottom:sel!==q.a?"8px":"12px"}}>{msg}</div>
            {sel!==q.a&&<div style={{background:"rgba(106,176,76,0.12)",border:"2px solid rgba(106,176,76,0.4)",borderRadius:"12px",padding:"10px 16px",textAlign:"center",fontWeight:800,fontSize:"13px",color:"#a8e890",marginBottom:"12px"}}>✅ Right answer: <span style={{color:"#ffd60a"}}>{q.a}</span></div>}
            <button className="cta-btn" onClick={next} style={{width:"100%",background:`linear-gradient(135deg,${pattern.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"15px",fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",letterSpacing:"3px",color:"#000",cursor:"pointer",boxShadow:"4px 4px 0 #000",transition:"all 0.2s"}}>{cur+1>=questions.length?"🏆 SEE MY SCORE!":"NEXT →"}</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("hero-select");
  const [heroIdx, setHeroIdx] = useState(null);
  const [patternKey, setPatternKey] = useState(null);
  const [patternScreen, setPatternScreen] = useState("learn");

  const [belt, setBelt] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [cur, setCur] = useState(0);
  const [sel, setSel] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [rev, setRev] = useState(false);
  const [zap, setZap] = useState("");
  const [zapColor, setZapColor] = useState("#ffd60a");
  const [msg, setMsg] = useState("");
  const [boom, setBoom] = useState(false);
  const [shake, setShake] = useState(false);
  const [power, setPower] = useState(0);
  const [done, setDone] = useState(false);

  const hero = heroIdx!==null ? HEROES[heroIdx] : HEROES[0];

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
    if(rev) return;
    setSel(opt); setRev(true);
    const ok=opt===questions[cur].a;
    if(ok){ setScore(s=>s+1); setPower(p=>Math.min(100,p+Math.floor(100/questions.length))); setZap(pick(RIGHT_SFX)); setZapColor(hero.color); setMsg(pick(RIGHT_MSG)); setBoom(true); setTimeout(()=>setBoom(false),700); }
    else { setZap(pick(WRONG_SFX)); setZapColor("#ff6b6b"); setMsg(pick(WRONG_MSG)); setShake(true); setTimeout(()=>setShake(false),500); }
    setAnswers(a=>[...a,{isCorrect:ok,correct:questions[cur].a}]);
  }

  function next() {
    if(cur+1>=questions.length){ setDone(true); return; }
    setCur(c=>c+1); setSel(null); setRev(false); setZap(""); setMsg("");
  }

  const q = questions[cur];
  const pct = questions.length?Math.round((score/questions.length)*100):0;
  const heroStars = pct===100?3:pct>=70?2:pct>=40?1:0;

  if(screen==="pattern-learn"&&patternKey) return (<><style>{CSS}</style><PatternLearn pattern={PATTERNS[patternKey]} hero={hero} onQuiz={()=>{setPatternScreen("quiz");setScreen("pattern-quiz");}} onBack={()=>setScreen("mode-select")}/></>);
  if(screen==="pattern-quiz"&&patternKey) return (<><style>{CSS}</style><PatternQuiz pattern={PATTERNS[patternKey]} hero={hero} onDone={()=>setScreen("mode-select")} onRelearn={()=>{setPatternScreen("learn");setScreen("pattern-learn");}}/></>);

  const wrap = (content) => (<><style>{CSS}</style><div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px",position:"relative",overflow:"hidden"}}><Bg/>{content}</div></>);

  if(screen==="hero-select") return wrap(
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"420px",textAlign:"center"}}>
      <div style={{fontSize:"13px",fontFamily:"'Bangers',Impact,cursive",color:"#666",letterSpacing:"4px",marginBottom:"6px"}}>ALFIE'S MARTIAL ARTS PRESENTS</div>
      <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(36px,10vw,54px)",color:"#ffd60a",WebkitTextStroke:"2px #000",textShadow:"4px 4px 0 #000",letterSpacing:"3px",lineHeight:1}}>HERO TRAINING</div>
      <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(24px,7vw,36px)",color:"#fff",textShadow:"3px 3px 0 #000",letterSpacing:"2px",marginBottom:"16px"}}>ACADEMY</div>
      <div style={{fontSize:"64px",animation:"heroFloat 2.5s ease-in-out infinite",marginBottom:"16px"}}>🦸</div>
      <Bubble text="Choose your hero to begin!" color="#ffd60a" bg="#1a1800"/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"20px"}}>
        {HEROES.map((h,i)=>(
          <button key={i} onClick={()=>setHeroIdx(i)} style={{background:heroIdx===i?h.bg:"rgba(255,255,255,0.05)",border:`3px solid ${heroIdx===i?h.color:"rgba(255,255,255,0.1)"}`,borderRadius:"16px",padding:"16px 12px",cursor:"pointer",transition:"all 0.2s",transform:heroIdx===i?"scale(1.05)":"scale(1)",boxShadow:heroIdx===i?`0 0 20px ${h.color}66`:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px"}}>
            <div style={{fontSize:"36px"}}>{h.icon}</div>
            <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"13px",color:heroIdx===i?h.color:"#888",letterSpacing:"1px"}}>{h.name}</div>
          </button>
        ))}
      </div>
      <button className="cta-btn" onClick={()=>heroIdx!==null&&setScreen("mode-select")} disabled={heroIdx===null}
        style={{width:"100%",background:heroIdx!==null?`linear-gradient(135deg,${hero.color},${hero.accent})`:"#333",border:"none",borderRadius:"14px",padding:"18px",fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",letterSpacing:"3px",color:heroIdx!==null?"#000":"#666",cursor:heroIdx!==null?"pointer":"not-allowed",transition:"all 0.2s",boxShadow:heroIdx!==null?`0 4px 24px ${hero.color}55`:"none"}}>
        {heroIdx!==null?`ACTIVATE ${hero.name} →`:"PICK YOUR HERO FIRST"}
      </button>
    </div>
  );

  if(screen==="mode-select") return wrap(
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"420px"}}>
      <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"20px"}}>
        <div style={{fontSize:"48px"}}>{hero.icon}</div>
        <div>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"12px",color:hero.color,letterSpacing:"3px"}}>HERO ACTIVATED</div>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"26px",color:"#fff",textShadow:"2px 2px 0 #000"}}>{hero.name}</div>
        </div>
      </div>
      <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"14px",color:"#666",letterSpacing:"3px",marginBottom:"14px"}}>CHOOSE YOUR MISSION</div>
      <div style={{display:"grid",gap:"12px",marginBottom:"16px"}}>
        <button className="belt-btn" onClick={()=>setScreen("belt-select")} style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${hero.color}66`,borderRadius:"16px",padding:"20px",cursor:"pointer",display:"flex",alignItems:"center",gap:"16px",transition:"all 0.2s",textAlign:"left",boxShadow:`0 0 20px ${hero.color}22`}}>
          <div style={{fontSize:"44px"}}>🧠</div>
          <div>
            <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",color:hero.color,letterSpacing:"1px"}}>THEORY QUIZ</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:"12px",color:"#888",fontWeight:700,marginTop:"2px"}}>Korean words, stances, tenets and more</div>
          </div>
          <div style={{marginLeft:"auto",fontFamily:"'Bangers',Impact,cursive",fontSize:"26px",color:hero.color}}>→</div>
        </button>
        <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"12px",color:"#555",letterSpacing:"3px",marginBottom:"6px"}}>PATTERNS (TUL)</div>
        {Object.entries(PATTERNS).map(([key,p])=>(
          <button key={key} className="belt-btn" onClick={()=>{setPatternKey(key);setScreen("pattern-learn");}} style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${p.color}66`,borderRadius:"16px",padding:"18px",cursor:"pointer",display:"flex",alignItems:"center",gap:"14px",transition:"all 0.2s",textAlign:"left"}}>
            <div style={{fontSize:"40px"}}>{p.icon}</div>
            <div>
              <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",color:p.color,letterSpacing:"1px"}}>{p.name}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:"12px",color:"#888",fontWeight:700,marginTop:"2px"}}>{p.moves} moves · {p.belt} · {p.meaning}</div>
            </div>
            <div style={{marginLeft:"auto",fontFamily:"'Bangers',Impact,cursive",fontSize:"24px",color:p.color}}>→</div>
          </button>
        ))}
      </div>
      <button onClick={()=>setScreen("hero-select")} style={{background:"transparent",border:"2px solid rgba(255,255,255,0.1)",borderRadius:"10px",padding:"10px 20px",color:"#555",fontFamily:"'Bangers',Impact,cursive",fontSize:"15px",letterSpacing:"2px",cursor:"pointer",width:"100%"}}>← CHANGE HERO</button>
    </div>
  );

  if(screen==="belt-select") return wrap(
    <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"420px"}}>
      <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"20px"}}>
        <div style={{fontSize:"44px"}}>{hero.icon}</div>
        <div>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"12px",color:hero.color,letterSpacing:"3px"}}>THEORY QUIZ</div>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"24px",color:"#fff",textShadow:"2px 2px 0 #000"}}>CHOOSE YOUR BELT</div>
        </div>
      </div>
      <div style={{display:"grid",gap:"12px",marginBottom:"14px"}}>
        {BELTS.map(b=>(
          <button key={b.key} className="belt-btn" onClick={()=>startTheory(b.key)} style={{background:b.color,border:"3px solid #000",borderRadius:"14px",padding:"16px 20px",cursor:"pointer",display:"flex",alignItems:"center",gap:"16px",boxShadow:"4px 4px 0 #000",transition:"all 0.2s",textAlign:"left"}}>
            <div style={{fontSize:"30px"}}>{b.icon}</div>
            <div>
              <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",color:b.textColor,letterSpacing:"1px"}}>{b.label}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:"12px",color:b.textColor,opacity:0.6,fontWeight:700}}>{b.desc}</div>
            </div>
            <div style={{marginLeft:"auto",fontFamily:"'Bangers',Impact,cursive",fontSize:"26px",color:b.textColor}}>→</div>
          </button>
        ))}
        <button className="belt-btn" onClick={()=>startTheory("mixed")} style={{background:"linear-gradient(135deg,#f0f0ea,#fde74c,#f5c800)",border:"3px solid #000",borderRadius:"14px",padding:"16px 20px",cursor:"pointer",display:"flex",alignItems:"center",gap:"16px",boxShadow:"4px 4px 0 #000",transition:"all 0.2s",textAlign:"left"}}>
          <div style={{fontSize:"30px"}}>🏆</div>
          <div>
            <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",color:"#111",letterSpacing:"1px"}}>ALL BELTS!</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:"12px",color:"#111",opacity:0.6,fontWeight:700}}>Ultimate hero test</div>
          </div>
          <div style={{marginLeft:"auto",fontFamily:"'Bangers',Impact,cursive",fontSize:"26px",color:"#111"}}>→</div>
        </button>
      </div>
      <button onClick={()=>setScreen("mode-select")} style={{background:"transparent",border:`2px solid ${hero.color}44`,borderRadius:"10px",padding:"10px 20px",color:hero.color,fontFamily:"'Bangers',Impact,cursive",fontSize:"16px",letterSpacing:"2px",cursor:"pointer",width:"100%"}}>← BACK</button>
    </div>
  );

  if(screen==="theory"&&!done&&q) return(
    <><style>{CSS}</style>
    <Boom active={boom} color={hero.color}/>
    <div style={{minHeight:"100vh",background:hero.bg,display:"flex",flexDirection:"column",alignItems:"center",padding:"16px",position:"relative",overflow:"hidden",fontFamily:"'Nunito',sans-serif"}}>
      <Bg/>
      <div style={{width:"100%",maxWidth:"480px",position:"relative",zIndex:2}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
            <div style={{fontSize:"28px"}}>{hero.icon}</div>
            <div style={{width:"120px"}}>
              <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"11px",color:hero.color,letterSpacing:"2px"}}>POWER LEVEL</div>
              <Bar val={power} max={100} color={hero.color}/>
            </div>
          </div>
          <div style={{background:`${hero.color}22`,border:`2px solid ${hero.color}`,borderRadius:"10px",padding:"6px 14px",fontFamily:"'Bangers',Impact,cursive",fontSize:"20px",color:hero.color,letterSpacing:"2px"}}>⚡ {score}</div>
        </div>
        <div style={{display:"flex",gap:"5px",justifyContent:"center",marginBottom:"14px"}}>
          {Array.from({length:questions.length},(_,i)=>(
            <div key={i} style={{width:i===cur?"20px":"8px",height:"8px",borderRadius:"4px",background:i<answers.length?(answers[i].isCorrect?"#6ab04c":"#eb4d4b"):i===cur?hero.color:"rgba(255,255,255,0.15)",transition:"all 0.3s",boxShadow:i===cur?`0 0 8px ${hero.color}`:"none"}}/>
          ))}
        </div>
        <div style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${hero.color}44`,borderRadius:"20px",padding:"20px",marginBottom:"14px",position:"relative",animation:"slideIn 0.3s ease"}}>
          <div style={{position:"absolute",top:"-14px",left:"20px",background:hero.color,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"13px",letterSpacing:"2px",padding:"2px 12px",borderRadius:"6px",border:"2px solid #000",boxShadow:"2px 2px 0 #000"}}>Q{cur+1} OF {questions.length}</div>
          <div style={{textAlign:"center",fontSize:"48px",marginBottom:"10px",marginTop:"8px"}}>{q.emoji}</div>
          <p style={{color:"#fff",fontSize:"clamp(16px,4.5vw,20px)",fontWeight:800,textAlign:"center",lineHeight:1.3}}>{q.q}</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",animation:shake?"shake 0.4s ease":"none"}}>
          {q.options.map((opt,i)=>{
            const ok=opt===q.a,picked=opt===sel,labels=["A","B","C","D"];
            let bg="rgba(255,255,255,0.08)",border="2px solid rgba(255,255,255,0.15)",color="#fff",lbg=hero.color,glow="none";
            if(rev){
              if(ok){bg="rgba(106,176,76,0.25)";border="3px solid #6ab04c";color="#a8e890";lbg="#6ab04c";glow="0 0 16px #6ab04c88";}
              else if(picked){bg="rgba(235,77,75,0.25)";border="3px solid #eb4d4b";color="#ffaaaa";lbg="#eb4d4b";glow="0 0 16px #eb4d4b88";}
              else{bg="rgba(255,255,255,0.03)";border="2px solid rgba(255,255,255,0.05)";color="rgba(255,255,255,0.25)";lbg="#444";}
            }
            return(
              <button key={opt} className="opt-btn" disabled={rev} onClick={()=>answer(opt)}
                style={{background:bg,border,borderRadius:"14px",padding:"14px 10px",cursor:rev?"default":"pointer",color,fontFamily:"'Nunito',sans-serif",fontSize:"clamp(13px,3.2vw,15px)",fontWeight:800,lineHeight:1.3,textAlign:"center",boxShadow:glow,display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",transition:"all 0.15s",animation:rev&&ok?"powerUp 0.5s ease":"none"}}>
                <div style={{width:"28px",height:"28px",borderRadius:"50%",background:lbg,color:"#000",fontFamily:"'Bangers',Impact,cursive",fontSize:"15px",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(0,0,0,0.3)",flexShrink:0}}>{rev&&ok?"✓":rev&&picked&&!ok?"✗":labels[i]}</div>
                {opt}
              </button>
            );
          })}
        </div>
        {rev&&(
          <div style={{marginTop:"14px",animation:"popUp 0.35s ease"}}>
            <div style={{textAlign:"center",fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(34px,9vw,54px)",color:zapColor,WebkitTextStroke:"2px #000",textShadow:"3px 3px 0 #000",letterSpacing:"4px",marginBottom:"4px"}}>{zap}</div>
            <div style={{textAlign:"center",fontFamily:"'Bangers',Impact,cursive",fontSize:"17px",color:"#ccc",letterSpacing:"1px",marginBottom:sel!==q.a?"8px":"12px"}}>{msg}</div>
            {sel!==q.a&&<div style={{background:"rgba(106,176,76,0.12)",border:"2px solid rgba(106,176,76,0.4)",borderRadius:"12px",padding:"10px 16px",textAlign:"center",fontWeight:800,fontSize:"13px",color:"#a8e890",marginBottom:"12px"}}>✅ Right answer: <span style={{color:"#ffd60a"}}>{q.a}</span></div>}
            <button className="cta-btn" onClick={next} style={{width:"100%",background:`linear-gradient(135deg,${hero.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"16px",fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",letterSpacing:"3px",color:"#000",cursor:"pointer",boxShadow:"4px 4px 0 #000",transition:"all 0.2s"}}>{cur+1>=questions.length?"🏆 SEE MY SCORE!":"NEXT MISSION →"}</button>
          </div>
        )}
      </div>
    </div></>
  );

  if(screen==="theory"&&done){
    const rank=pct===100?{title:"LEGENDARY HERO",icon:"🏆",desc:"Perfect! Unstoppable.",color:"#ffd60a"}
      :pct>=70?{title:"MIGHTY HERO",icon:"⚡",desc:"Brilliant! Keep training!",color:hero.color}
      :pct>=40?{title:"HERO IN TRAINING",icon:"💪",desc:"Good work. More practice!",color:"#48cae4"}
      :{title:"ROOKIE HERO",icon:"🌱",desc:"Every hero starts somewhere!",color:"#a8e890"};
    return wrap(
      <div style={{position:"relative",zIndex:2,width:"100%",maxWidth:"420px",textAlign:"center"}}>
        <div style={{fontSize:"80px",animation:"heroFloat 2s ease-in-out infinite",marginBottom:"8px"}}>{rank.icon}</div>
        <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(28px,8vw,44px)",color:rank.color,textShadow:"3px 3px 0 #000",marginBottom:"4px"}}>{rank.title}</div>
        <div style={{color:"#aaa",fontWeight:800,fontSize:"14px",marginBottom:"24px"}}>{rank.desc}</div>
        <div style={{background:"rgba(255,255,255,0.06)",border:`3px solid ${rank.color}44`,borderRadius:"20px",padding:"24px",marginBottom:"20px",boxShadow:`0 0 40px ${rank.color}22`}}>
          <div style={{fontFamily:"'Bangers',Impact,cursive",fontSize:"clamp(60px,16vw,80px)",color:rank.color,lineHeight:1,textShadow:"3px 3px 0 #000"}}>{score}<span style={{fontSize:"0.45em",color:"#555"}}>/{questions.length}</span></div>
          <div style={{display:"flex",justifyContent:"center",gap:"10px",margin:"12px 0"}}>
            {[0,1,2].map(i=><div key={i} style={{fontSize:"36px",filter:i<heroStars?"none":"grayscale(1) opacity(0.2)",animation:i<heroStars?`starSpin 0.5s ease ${i*0.15}s both`:"none"}}>⭐</div>)}
          </div>
          <div style={{display:"flex",gap:"6px",justifyContent:"center",flexWrap:"wrap"}}>
            {answers.map((a,i)=><div key={i} style={{width:"32px",height:"32px",borderRadius:"50%",background:a.isCorrect?"rgba(106,176,76,0.3)":"rgba(235,77,75,0.3)",border:`2px solid ${a.isCorrect?"#6ab04c":"#eb4d4b"}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bangers'",color:a.isCorrect?"#6ab04c":"#eb4d4b",fontSize:"13px"}}>{i+1}</div>)}
          </div>
        </div>
        <div style={{display:"grid",gap:"10px"}}>
          <button className="cta-btn" onClick={()=>startTheory(belt)} style={{background:`linear-gradient(135deg,${hero.color},${hero.accent})`,border:"3px solid #000",borderRadius:"14px",padding:"16px",fontFamily:"'Bangers',Impact,cursive",fontSize:"22px",letterSpacing:"3px",color:"#000",cursor:"pointer",boxShadow:"4px 4px 0 #000",transition:"all 0.2s"}}>🔄 PLAY AGAIN!</button>
          <button className="cta-btn" onClick={()=>setScreen("mode-select")} style={{background:"rgba(255,255,255,0.08)",border:`2px solid ${hero.color}44`,borderRadius:"14px",padding:"14px",fontFamily:"'Bangers',Impact,cursive",fontSize:"18px",letterSpacing:"2px",color:hero.color,cursor:"pointer",transition:"all 0.2s"}}>⚔️ NEW MISSION</button>
          <button className="cta-btn" onClick={()=>setScreen("hero-select")} style={{background:"transparent",border:"2px solid rgba(255,255,255,0.1)",borderRadius:"14px",padding:"12px",fontFamily:"'Bangers',Impact,cursive",fontSize:"16px",letterSpacing:"2px",color:"#666",cursor:"pointer",transition:"all 0.2s"}}>🦸 CHANGE HERO</button>
        </div>
      </div>
    );
  }

  return null;
}
