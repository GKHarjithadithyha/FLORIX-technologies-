import React from "react";

export function FlorixLogoIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="florixGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1EB84D" />
          <stop offset="100%" stopColor="#0B6B2B" />
        </linearGradient>
        <linearGradient id="florixGreenDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#118A37" />
          <stop offset="100%" stopColor="#063816" />
        </linearGradient>
      </defs>
      {/* 3D Isometric Hexagon Logo Shape */}
      <path d="M50 8 L86 29 L86 71 L50 92 L14 71 L14 29 Z" fill="url(#florixGreenGrad)" />
      <path d="M50 8 L86 29 L50 50 L14 29 Z" fill="#24CF59" opacity="0.85" />
      <path d="M50 50 L86 29 L86 71 L50 92 Z" fill="url(#florixGreenDark)" />
      <path d="M14 29 L50 50 L50 92 L14 71 Z" fill="#0E7830" />
      {/* Stylized White "F" Cutout */}
      <path
        d="M38 32 L64 32 L64 40 L46 40 L46 47 L60 47 L60 55 L46 55 L46 72 L38 72 Z"
        fill="#FFFFFF"
        filter="drop-shadow(0 2px 4px rgba(0,0,0,0.2))"
      />
    </svg>
  );
}

export function HeroIsometricGraphic({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 700 550" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[620px] h-auto drop-shadow-2xl">
        <defs>
          <linearGradient id="platformGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E9F7EC" />
          </linearGradient>
          <linearGradient id="greenNodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1CB84D" />
            <stop offset="100%" stopColor="#0B6B2B" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Background Network Data Grid */}
        <g stroke="#118A37" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.35">
          <line x1="350" y1="280" x2="200" y2="170" />
          <line x1="350" y1="280" x2="520" y2="160" />
          <line x1="350" y1="280" x2="190" y2="390" />
          <line x1="350" y1="280" x2="540" y2="400" />
          <line x1="350" y1="280" x2="600" y2="280" />
          <line x1="350" y1="280" x2="100" y2="280" />
        </g>

        {/* Glowing Pulsing Nodes */}
        <circle cx="200" cy="170" r="5" fill="#118A37" filter="url(#glow)" />
        <circle cx="520" cy="160" r="5" fill="#118A37" filter="url(#glow)" />
        <circle cx="190" cy="390" r="5" fill="#118A37" filter="url(#glow)" />
        <circle cx="540" cy="400" r="5" fill="#118A37" filter="url(#glow)" />

        {/* Top-Left: Cloud Solutions Platform */}
        <g transform="translate(140, 90)">
          <path d="M60 50 L120 20 L180 50 L120 80 Z" fill="#F4FAF5" stroke="#D1EBD6" strokeWidth="2" />
          <path d="M60 50 L60 62 L120 92 L120 80 Z" fill="#E2F2E6" />
          <path d="M120 80 L120 92 L180 62 L180 50 Z" fill="#CDE7D4" />
          {/* Cloud Icon */}
          <path d="M105 45 C105 38 112 32 120 32 C127 32 133 37 134 43 C138 43 142 46 142 50 C142 54 138 58 134 58 L105 58 C100 58 96 54 96 50 C96 46 100 45 105 45 Z" fill="url(#greenNodeGrad)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))" />
          <rect x="75" y="0" width="90" height="20" rx="6" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="1" />
          <text x="120" y="14" fill="#0D6B2B" fontSize="9" fontWeight="bold" textAnchor="middle" letterSpacing="0.5">CLOUD SOLUTIONS</text>
        </g>

        {/* Top-Right: AI & Automation Platform */}
        <g transform="translate(440, 80)">
          <path d="M60 50 L120 20 L180 50 L120 80 Z" fill="#F4FAF5" stroke="#D1EBD6" strokeWidth="2" />
          <path d="M60 50 L60 62 L120 92 L120 80 Z" fill="#E2F2E6" />
          <path d="M120 80 L120 92 L180 62 L180 50 Z" fill="#CDE7D4" />
          {/* AI Neural Circuit */}
          <circle cx="120" cy="48" r="14" fill="url(#greenNodeGrad)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))" />
          <path d="M114 48 L126 48 M120 42 L120 54 M116 44 L124 52" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <rect x="75" y="0" width="90" height="20" rx="6" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="1" />
          <text x="120" y="14" fill="#0D6B2B" fontSize="9" fontWeight="bold" textAnchor="middle" letterSpacing="0.5">AI & AUTOMATION</text>
        </g>

        {/* Center: Main Cloud & Hub Platform */}
        <g transform="translate(250, 180)">
          {/* Lower Platform Tier */}
          <path d="M100 130 L200 80 L300 130 L200 180 Z" fill="#E8F6EB" stroke="#A9DFB7" strokeWidth="2" />
          <path d="M100 130 L100 155 L200 205 L200 180 Z" fill="#C3E8CE" />
          <path d="M200 180 L200 205 L300 155 L300 130 Z" fill="#99D9A8" />
          {/* Middle Platform Tier */}
          <path d="M120 100 L200 60 L280 100 L200 140 Z" fill="#FFFFFF" stroke="#CDE7D4" strokeWidth="2" />
          <path d="M120 100 L120 120 L200 160 L200 140 Z" fill="#E8F6EB" />
          <path d="M200 140 L200 160 L280 120 L280 100 Z" fill="#D1EBD6" />
          {/* Large Central Emerald Cloud */}
          <g filter="url(#glow)">
            <path
              d="M170 70 C170 52 185 40 200 40 C215 40 228 50 230 65 C240 65 250 72 250 82 C250 92 240 100 230 100 L170 100 C158 100 150 90 150 82 C150 72 160 70 170 70 Z"
              fill="url(#greenNodeGrad)"
            />
            {/* Arrow up inside cloud */}
            <path d="M200 60 L200 85 M192 68 L200 60 L208 68" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* Bottom-Left: Server Infrastructure */}
        <g transform="translate(130, 310)">
          <path d="M60 50 L120 20 L180 50 L120 80 Z" fill="#F4FAF5" stroke="#D1EBD6" strokeWidth="2" />
          <path d="M60 50 L60 62 L120 92 L120 80 Z" fill="#E2F2E6" />
          <path d="M120 80 L120 92 L180 62 L180 50 Z" fill="#CDE7D4" />
          {/* Server Rack */}
          <rect x="100" y="32" width="40" height="12" rx="3" fill="#1C2E24" />
          <circle cx="106" cy="38" r="2" fill="#118A37" />
          <rect x="100" y="47" width="40" height="12" rx="3" fill="#1C2E24" />
          <circle cx="106" cy="53" r="2" fill="#118A37" />
          <rect x="75" y="100" width="90" height="20" rx="6" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="1" />
          <text x="120" y="114" fill="#0D6B2B" fontSize="9" fontWeight="bold" textAnchor="middle" letterSpacing="0.5">INFRASTRUCTURE</text>
        </g>

        {/* Bottom-Right: Security & Protection */}
        <g transform="translate(460, 320)">
          <path d="M60 50 L120 20 L180 50 L120 80 Z" fill="#F4FAF5" stroke="#D1EBD6" strokeWidth="2" />
          <path d="M60 50 L60 62 L120 92 L120 80 Z" fill="#E2F2E6" />
          <path d="M120 80 L120 92 L180 62 L180 50 Z" fill="#CDE7D4" />
          {/* 3D Security Lock */}
          <path d="M110 46 L130 46 L130 62 L110 62 Z" fill="url(#greenNodeGrad)" rx="3" />
          <path d="M114 46 L114 38 C114 33 126 33 126 38 L126 46" stroke="url(#greenNodeGrad)" strokeWidth="3" fill="none" />
          <circle cx="120" cy="53" r="2" fill="#FFFFFF" />
          <rect x="75" y="100" width="90" height="20" rx="6" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="1" />
          <text x="120" y="114" fill="#0D6B2B" fontSize="9" fontWeight="bold" textAnchor="middle" letterSpacing="0.5">SECURITY</text>
        </g>
      </svg>
    </div>
  );
}

export function DivisionGraphic({ divisionId, className = "w-24 h-24" }: { divisionId: string; className?: string }) {
  if (divisionId === "D01") {
    // Cloud & Server
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="44" fill="#EFFFF2" />
        <rect x="30" y="44" width="40" height="14" rx="4" fill="#1C2E24" />
        <circle cx="37" cy="51" r="2" fill="#118A37" />
        <rect x="30" y="61" width="40" height="14" rx="4" fill="#1C2E24" />
        <circle cx="37" cy="68" r="2" fill="#118A37" />
        {/* Floating Green Cloud */}
        <path d="M42 36 C42 28 50 22 58 22 C64 22 69 26 70 32 C75 32 78 35 78 39 C78 43 75 46 71 46 L42 46 C37 46 34 43 34 39 C34 35 38 34 42 36 Z" fill="#118A37" />
      </svg>
    );
  }
  if (divisionId === "D02") {
    // Computer Screen with </> Code
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="44" fill="#EFFFF2" />
        <rect x="25" y="26" width="50" height="36" rx="6" fill="#1C2E24" stroke="#118A37" strokeWidth="2" />
        <path d="M40 38 L34 44 L40 50 M60 38 L66 44 L60 50 M53 36 L47 52" stroke="#118A37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 62 L50 72 M40 72 L60 72" stroke="#1C2E24" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (divisionId === "D03") {
    // Hardware Router / Wi-Fi Antenna & Gears
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="44" fill="#EFFFF2" />
        <rect x="28" y="52" width="44" height="20" rx="5" fill="#1C2E24" />
        <circle cx="38" cy="62" r="2.5" fill="#118A37" />
        <circle cx="46" cy="62" r="2.5" fill="#118A37" />
        <circle cx="54" cy="62" r="2.5" fill="#118A37" />
        {/* Antennas */}
        <line x1="38" y1="52" x2="38" y2="40" stroke="#1C2E24" strokeWidth="3" strokeLinecap="round" />
        <line x1="62" y1="52" x2="62" y2="40" stroke="#1C2E24" strokeWidth="3" strokeLinecap="round" />
        {/* Wi-Fi Waves */}
        <path d="M42 32 C47 28 53 28 58 32 M36 26 C44 20 56 20 64 26" stroke="#118A37" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  // D04: Graduation Cap & Books
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="44" fill="#EFFFF2" />
      <path d="M50 25 L80 38 L50 51 L20 38 Z" fill="#118A37" />
      <path d="M30 43 L30 58 C30 64 70 64 70 58 L70 43" fill="#0D6B2B" opacity="0.9" />
      <path d="M75 40 L75 58 L78 62 L72 62 Z" fill="#118A37" />
      {/* Books platform */}
      <rect x="26" y="66" width="48" height="8" rx="2" fill="#1C2E24" />
      <rect x="22" y="75" width="56" height="8" rx="2" fill="#118A37" />
    </svg>
  );
}

export function WhyFlorixCenterGraphic({ className = "w-full max-w-[420px] h-auto" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 450 450" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        {/* Orbital Network Rings */}
        <circle cx="225" cy="225" r="160" stroke="#118A37" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.35" />
        <circle cx="225" cy="225" r="110" stroke="#118A37" strokeWidth="1" opacity="0.25" />

        {/* Central 3D Florix Platform */}
        <ellipse cx="225" cy="285" rx="80" ry="26" fill="#E8F6EB" />
        <path d="M145 285 L145 300 C145 314 305 314 305 300 L305 285 Z" fill="#CDE7D4" />

        {/* 3D Green "F" Hexagon Box */}
        <g transform="translate(175, 175)">
          <path d="M50 0 L90 23 L90 69 L50 92 L10 69 L10 23 Z" fill="#118A37" />
          <path d="M50 0 L90 23 L50 46 L10 23 Z" fill="#24CF59" />
          <path d="M50 46 L90 23 L90 69 L50 92 Z" fill="#0A4D20" />
          <path d="M10 23 L50 46 L50 92 L10 69 Z" fill="#0D6B2B" />
          {/* White F */}
          <path d="M38 25 L65 25 L65 33 L47 33 L47 42 L60 42 L60 50 L47 50 L47 67 L38 67 Z" fill="#FFFFFF" />
        </g>

        {/* Orbital Node 1: Top Cloud */}
        <g transform="translate(195, 30)">
          <circle cx="30" cy="30" r="28" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.06))" />
          <path d="M22 32 C22 26 27 22 33 22 C37 22 41 25 42 29 C45 29 47 31 47 34 C47 37 45 39 42 39 L22 39 Z" fill="#118A37" />
          <text x="30" y="70" fill="#111111" fontSize="10" fontWeight="bold" textAnchor="middle">CLOUD</text>
        </g>

        {/* Orbital Node 2: Top-Right AI */}
        <g transform="translate(340, 90)">
          <circle cx="30" cy="30" r="28" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.06))" />
          <circle cx="30" cy="30" r="10" fill="#118A37" />
          <path d="M25 30 L35 30 M30 25 L30 35" stroke="#FFFFFF" strokeWidth="2" />
          <text x="30" y="70" fill="#111111" fontSize="9" fontWeight="bold" textAnchor="middle">AI & AUTOMATION</text>
        </g>

        {/* Orbital Node 3: Bottom-Right Analytics */}
        <g transform="translate(340, 260)">
          <circle cx="30" cy="30" r="28" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.06))" />
          <path d="M22 38 L22 32 M28 38 L28 26 M34 38 L34 20 M20 40 L40 40" stroke="#118A37" strokeWidth="2.5" strokeLinecap="round" />
          <text x="30" y="70" fill="#111111" fontSize="10" fontWeight="bold" textAnchor="middle">ANALYTICS</text>
        </g>

        {/* Orbital Node 4: Bottom Support */}
        <g transform="translate(195, 340)">
          <circle cx="30" cy="30" r="28" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.06))" />
          <path d="M22 30 C22 24 38 24 38 30 L38 36 C38 38 36 40 34 40 L30 40" stroke="#118A37" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="22" cy="32" r="3" fill="#118A37" />
          <circle cx="38" cy="32" r="3" fill="#118A37" />
          <text x="30" y="70" fill="#111111" fontSize="10" fontWeight="bold" textAnchor="middle">SUPPORT</text>
        </g>

        {/* Orbital Node 5: Bottom-Left Security */}
        <g transform="translate(50, 260)">
          <circle cx="30" cy="30" r="28" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.06))" />
          <path d="M24 28 L36 28 L36 38 L24 38 Z" fill="#118A37" rx="2" />
          <path d="M26 28 L26 24 C26 21 34 21 34 24 L34 28" stroke="#118A37" strokeWidth="2" fill="none" />
          <text x="30" y="70" fill="#111111" fontSize="10" fontWeight="bold" textAnchor="middle">SECURITY</text>
        </g>

        {/* Orbital Node 6: Top-Left Infrastructure */}
        <g transform="translate(50, 90)">
          <circle cx="30" cy="30" r="28" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.06))" />
          <rect x="22" y="24" width="16" height="5" rx="1.5" fill="#1C2E24" />
          <rect x="22" y="31" width="16" height="5" rx="1.5" fill="#1C2E24" />
          <text x="30" y="70" fill="#111111" fontSize="9" fontWeight="bold" textAnchor="middle">INFRASTRUCTURE</text>
        </g>
      </svg>
    </div>
  );
}

export function FAQGraphic({ className = "w-64 h-64" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
        <ellipse cx="130" cy="190" rx="90" ry="25" fill="#E8F6EB" />
        <ellipse cx="130" cy="180" rx="70" ry="18" fill="#FFFFFF" stroke="#CDE7D4" strokeWidth="2" />
        {/* 3D Glossy Green Speech Bubble */}
        <g filter="drop-shadow(0 15px 25px rgba(17, 138, 55, 0.25))">
          <path
            d="M85 80 C85 60 175 60 175 80 L175 140 C175 160 85 160 85 140 L85 170 L115 140 Z"
            fill="url(#faqGreenGrad)"
          />
          <text x="130" y="125" fill="#FFFFFF" fontSize="56" fontWeight="900" textAnchor="middle" fontFamily="system-ui">?</text>
        </g>
        {/* Floating Badges */}
        <circle cx="50" cy="130" r="18" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.06))" />
        <path d="M44 130 L48 134 L56 124" stroke="#118A37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="210" cy="120" r="18" fill="#FFFFFF" stroke="#D1EBD6" strokeWidth="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.06))" />
        <path d="M203 122 C203 118 207 115 210 115 C213 115 216 117 217 120 C219 120 220 122 220 124 C220 126 219 128 217 128 L203 128 Z" fill="#118A37" />
        <defs>
          <linearGradient id="faqGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1EB84D" />
            <stop offset="100%" stopColor="#0B6B2B" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
