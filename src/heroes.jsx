export const HERO_SVGS = {
  0: ({ size = 120 }) => (
    <svg width={size} height={size} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      {/* Spider-Kid - red and black */}
      {/* Cape */}
      <ellipse cx="60" cy="95" rx="38" ry="22" fill="#b00020"/>
      {/* Body */}
      <rect x="38" y="58" width="44" height="42" rx="10" fill="#cc0022"/>
      {/* Head */}
      <ellipse cx="60" cy="46" rx="22" ry="24" fill="#cc0022"/>
      {/* Mask eyes */}
      <ellipse cx="51" cy="43" rx="9" ry="7" fill="#fff"/>
      <ellipse cx="69" cy="43" rx="9" ry="7" fill="#fff"/>
      <ellipse cx="51" cy="43" rx="6" ry="5" fill="#111"/>
      <ellipse cx="69" cy="43" rx="6" ry="5" fill="#111"/>
      {/* Web lines on head */}
      <line x1="60" y1="22" x2="60" y2="68" stroke="#990011" strokeWidth="1.5"/>
      <line x1="38" y1="46" x2="82" y2="46" stroke="#990011" strokeWidth="1.5"/>
      <line x1="42" y1="30" x2="78" y2="62" stroke="#990011" strokeWidth="1"/>
      <line x1="78" y1="30" x2="42" y2="62" stroke="#990011" strokeWidth="1"/>
      {/* Arms */}
      <ellipse cx="28" cy="70" rx="10" ry="18" rx2="8" fill="#cc0022" transform="rotate(-15 28 70)"/>
      <ellipse cx="92" cy="70" rx="10" ry="18" fill="#cc0022" transform="rotate(15 92 70)"/>
      {/* Fists */}
      <circle cx="22" cy="84" r="9" fill="#cc0022"/>
      <circle cx="98" cy="84" r="9" fill="#cc0022"/>
      {/* Legs */}
      <rect x="42" y="94" width="14" height="20" rx="6" fill="#990011"/>
      <rect x="64" y="94" width="14" height="20" rx="6" fill="#990011"/>
      {/* Boots */}
      <ellipse cx="49" cy="114" rx="9" ry="6" fill="#111"/>
      <ellipse cx="71" cy="114" rx="9" ry="6" fill="#111"/>
      {/* Spider logo */}
      <circle cx="60" cy="73" r="5" fill="#111"/>
      <line x1="60" y1="68" x2="55" y2="60" stroke="#111" strokeWidth="2"/>
      <line x1="60" y1="68" x2="65" y2="60" stroke="#111" strokeWidth="2"/>
      <line x1="60" y1="78" x2="55" y2="86" stroke="#111" strokeWidth="2"/>
      <line x1="60" y1="78" x2="65" y2="86" stroke="#111" strokeWidth="2"/>
    </svg>
  ),
  1: ({ size = 120 }) => (
    <svg width={size} height={size} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      {/* Thunder Fist - yellow and gold */}
      {/* Lightning cape */}
      <polygon points="22,60 60,105 98,60 78,90 60,78 42,90" fill="#e6a800"/>
      {/* Body */}
      <rect x="38" y="56" width="44" height="44" rx="10" fill="#ffd60a"/>
      {/* Head */}
      <ellipse cx="60" cy="44" rx="22" ry="24" fill="#ffd60a"/>
      {/* Helmet */}
      <path d="M38,40 Q38,18 60,18 Q82,18 82,40 L78,44 Q60,34 42,44 Z" fill="#e6a800"/>
      {/* Eyes - fierce */}
      <ellipse cx="51" cy="44" rx="8" ry="6" fill="#fff"/>
      <ellipse cx="69" cy="44" rx="8" ry="6" fill="#fff"/>
      <ellipse cx="52" cy="44" rx="5" ry="4" fill="#111"/>
      <ellipse cx="70" cy="44" rx="5" ry="4" fill="#111"/>
      {/* Eyebrows - angry */}
      <line x1="43" y1="38" x2="59" y2="40" stroke="#111" strokeWidth="3" strokeLinecap="round"/>
      <line x1="61" y1="40" x2="77" y2="38" stroke="#111" strokeWidth="3" strokeLinecap="round"/>
      {/* Lightning bolt on chest */}
      <polygon points="63,60 55,74 61,74 57,88 69,70 62,70" fill="#e6a800"/>
      {/* Arms raised */}
      <ellipse cx="26" cy="62" rx="10" ry="18" fill="#ffd60a" transform="rotate(-20 26 62)"/>
      <ellipse cx="94" cy="62" rx="10" ry="18" fill="#ffd60a" transform="rotate(20 94 62)"/>
      {/* Fists with lightning */}
      <circle cx="18" cy="48" r="10" fill="#ffd60a"/>
      <circle cx="102" cy="48" r="10" fill="#ffd60a"/>
      <polygon points="15,44 11,51 15,51 12,58 21,49 17,49" fill="#fff"/>
      <polygon points="99,44 95,51 99,51 96,58 105,49 101,49" fill="#fff"/>
      {/* Legs */}
      <rect x="42" y="94" width="14" height="20" rx="6" fill="#e6a800"/>
      <rect x="64" y="94" width="14" height="20" rx="6" fill="#e6a800"/>
      <ellipse cx="49" cy="114" rx="9" ry="6" fill="#111"/>
      <ellipse cx="71" cy="114" rx="9" ry="6" fill="#111"/>
    </svg>
  ),
  2: ({ size = 120 }) => (
    <svg width={size} height={size} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      {/* Iron Guard - blue/steel */}
      {/* Armour body */}
      <rect x="34" y="54" width="52" height="46" rx="8" fill="#48cae4"/>
      {/* Chest plate */}
      <rect x="42" y="58" width="36" height="30" rx="6" fill="#90e0ef"/>
      {/* Head/helmet */}
      <ellipse cx="60" cy="42" rx="24" ry="26" fill="#48cae4"/>
      {/* Visor */}
      <rect x="40" y="36" width="40" height="14" rx="7" fill="#111"/>
      <rect x="42" y="38" width="36" height="10" rx="5" fill="#00b4d8"/>
      {/* Visor glow lines */}
      <line x1="44" y1="43" x2="76" y2="43" stroke="#90e0ef" strokeWidth="2" opacity="0.8"/>
      {/* Helmet details */}
      <rect x="38" y="20" width="44" height="18" rx="8" fill="#0096c7"/>
      <circle cx="60" cy="16" r="6" fill="#48cae4"/>
      {/* Shoulder pads */}
      <ellipse cx="28" cy="60" rx="14" ry="10" fill="#0096c7"/>
      <ellipse cx="92" cy="60" rx="14" ry="10" fill="#0096c7"/>
      {/* Arms - mechanical */}
      <rect x="18" y="62" width="14" height="28" rx="6" fill="#48cae4"/>
      <rect x="88" y="62" width="14" height="28" rx="6" fill="#48cae4"/>
      {/* Gauntlets */}
      <rect x="16" y="87" width="18" height="14" rx="5" fill="#0096c7"/>
      <rect x="86" y="87" width="18" height="14" rx="5" fill="#0096c7"/>
      {/* Arc reactor */}
      <circle cx="60" cy="73" r="8" fill="#111"/>
      <circle cx="60" cy="73" r="5" fill="#90e0ef"/>
      <circle cx="60" cy="73" r="3" fill="#fff"/>
      {/* Legs */}
      <rect x="40" y="96" width="16" height="20" rx="6" fill="#0096c7"/>
      <rect x="64" y="96" width="16" height="20" rx="6" fill="#0096c7"/>
      <rect x="38" y="112" width="20" height="8" rx="4" fill="#111"/>
      <rect x="62" y="112" width="20" height="8" rx="4" fill="#111"/>
    </svg>
  ),
  3: ({ size = 120 }) => (
    <svg width={size} height={size} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow Kick - purple/dark */}
      {/* Shadow aura */}
      <ellipse cx="60" cy="100" rx="42" ry="14" fill="#3d1a6b" opacity="0.6"/>
      {/* Cloak */}
      <path d="M25,55 Q20,90 30,115 L60,105 L90,115 Q100,90 95,55 Q78,70 60,68 Q42,70 25,55Z" fill="#3d1a6b"/>
      {/* Body */}
      <rect x="38" y="54" width="44" height="44" rx="10" fill="#9b5de5"/>
      {/* Head */}
      <ellipse cx="60" cy="42" rx="22" ry="24" fill="#9b5de5"/>
      {/* Hood */}
      <path d="M38,38 Q38,14 60,14 Q82,14 82,38 Q70,28 60,30 Q50,28 38,38Z" fill="#3d1a6b"/>
      {/* Eyes - glowing */}
      <ellipse cx="51" cy="42" rx="8" ry="6" fill="#c77dff"/>
      <ellipse cx="69" cy="42" rx="8" ry="6" fill="#c77dff"/>
      <ellipse cx="51" cy="42" rx="5" ry="4" fill="#fff"/>
      <ellipse cx="69" cy="42" rx="5" ry="4" fill="#fff"/>
      <circle cx="51" cy="42" r="2" fill="#c77dff"/>
      <circle cx="69" cy="42" r="2" fill="#c77dff"/>
      {/* Mask stripe */}
      <rect x="38" y="46" width="44" height="6" rx="3" fill="#3d1a6b"/>
      {/* Chest emblem */}
      <polygon points="60,58 54,70 60,67 66,70" fill="#c77dff"/>
      <circle cx="60" cy="72" r="3" fill="#c77dff"/>
      {/* Arms */}
      <ellipse cx="26" cy="68" rx="10" ry="18" fill="#9b5de5" transform="rotate(10 26 68)"/>
      <ellipse cx="94" cy="68" rx="10" ry="18" fill="#9b5de5" transform="rotate(-10 94 68)"/>
      {/* Kicking leg */}
      <rect x="64" y="94" width="14" height="20" rx="6" fill="#7b2fd4"/>
      <rect x="76" y="80" width="14" height="24" rx="6" fill="#7b2fd4" transform="rotate(-30 76 80)"/>
      {/* Boot */}
      <ellipse cx="85" cy="72" rx="10" ry="7" fill="#3d1a6b" transform="rotate(-30 85 72)"/>
      {/* Standing leg */}
      <rect x="42" y="94" width="14" height="22" rx="6" fill="#7b2fd4"/>
      <ellipse cx="49" cy="116" rx="9" ry="6" fill="#3d1a6b"/>
      {/* Shadow particles */}
      <circle cx="20" cy="50" r="3" fill="#c77dff" opacity="0.5"/>
      <circle cx="100" cy="45" r="2" fill="#c77dff" opacity="0.4"/>
      <circle cx="15" cy="75" r="2" fill="#c77dff" opacity="0.3"/>
      <circle cx="106" cy="70" r="3" fill="#c77dff" opacity="0.5"/>
    </svg>
  ),
};
