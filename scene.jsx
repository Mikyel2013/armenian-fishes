// Hero scene — Ararat silhouette, lake reflection, fish silhouette underwater
// All SVG — no hand-drawn creatures, just geometric silhouettes of mountains & a single stylized fish shape

const AraratScene = ({ theme }) => {
  // Cinematic theme colors
  const sky = theme === 'light'
    ? ['#f7ecd6', '#f0c896', '#d9a872']
    : theme === 'day'
      ? ['#a8cde4', '#76a3c8', '#4376a3']
      : ['#163a5e', '#1d4f7a', '#286a99'];
  const mountain = theme === 'light' ? '#7a6850' : '#2a4566';
  const snow = theme === 'light' ? '#fdf8eb' : '#f2f7fc';
  const water = theme === 'light' ? '#bcd5e0' : '#0c2540';

  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="hero-scene">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="60%" stopColor={sky[1]} />
          <stop offset="100%" stopColor={sky[2]} />
        </linearGradient>
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[2]} stopOpacity="0.9" />
          <stop offset="40%" stopColor={water} stopOpacity="0.95" />
          <stop offset="100%" stopColor="#020a14" />
        </linearGradient>
        <radialGradient id="sunGrad" cx="0.75" cy="0.35" r="0.35">
          <stop offset="0%" stopColor="#fff4dc" stopOpacity={theme === 'cinematic' ? 0.45 : 0.65} />
          <stop offset="100%" stopColor="#fff4dc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rayGrad" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#a8d4ef" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#a8d4ef" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="1600" height="520" fill="url(#skyGrad)" />
      <rect x="0" y="0" width="1600" height="520" fill="url(#sunGrad)" />

      {/* Distant haze mountain ridge */}
      <path d="M0,460 L180,380 L300,420 L460,340 L620,400 L780,360 L940,410 L1100,350 L1260,400 L1420,360 L1600,420 L1600,520 L0,520 Z"
        fill={mountain} opacity="0.45" />

      {/* Little Ararat */}
      <path d="M900,520 L1080,340 L1160,380 L1240,520 Z" fill={mountain} opacity="0.95" />
      <path d="M1080,340 L1095,352 L1108,348 L1122,358 L1138,362 L1160,380 L1140,378 L1122,372 L1108,366 L1092,358 Z" fill={snow} />

      {/* Mount Ararat (large, left of Little Ararat) */}
      <path d="M420,520 L720,200 L820,260 L900,520 Z" fill={mountain} />
      {/* Larger snow cap */}
      <path d="M720,200 L735,218 L750,212 L770,228 L790,222 L805,238 L820,260 L795,254 L778,248 L762,252 L745,244 L728,238 Z"
        fill={snow} />
      <path d="M820,260 L805,275 L790,272 L775,288 L760,285" fill={snow} opacity="0.7" />
      <path d="M720,200 L680,250 L700,260 L660,320 L680,330 L640,390 L700,400 L690,470" stroke={snow} strokeWidth="1.4" opacity="0.55" fill="none" />

      {/* Water horizon line with small ripples */}
      <rect x="0" y="520" width="1600" height="380" fill="url(#waterGrad)" />

      {/* Reflection of mountains (mirrored, faded) */}
      <g transform="translate(0,1040) scale(1,-1)" opacity="0.28">
        <path d="M420,520 L720,200 L820,260 L900,520 Z" fill={mountain} />
        <path d="M900,520 L1080,340 L1160,380 L1240,520 Z" fill={mountain} />
        <path d="M720,200 L740,215 L760,210 L780,225 L800,220 L820,260 L790,252 L770,242 L755,248 L735,235 Z" fill={snow} />
      </g>

      {/* Water surface ripples */}
      {[535, 545, 560, 580, 605].map((y, i) => (
        <path key={i} d={`M0,${y} Q400,${y - 2} 800,${y} T1600,${y}`}
          fill="none" stroke="#ffffff" strokeWidth="0.8" opacity={0.3 - i * 0.04} />
      ))}

      {/* Light rays under water */}
      {theme !== 'light' && [200, 450, 720, 980, 1250, 1440].map((x, i) => (
        <polygon key={i}
          points={`${x},620 ${x - 40},900 ${x + 90},900 ${x + 30},620`}
          fill="url(#rayGrad)" opacity={0.6 + (i % 2) * 0.2} />
      ))}

      {/* Stylized fish silhouette underwater — simple geometric shape, single fish */}
      <g transform="translate(780,760)" opacity="0.55">
        <ellipse cx="0" cy="0" rx="85" ry="18" fill="#0a1a2a" />
        <path d="M70,0 L115,-22 L110,0 L115,22 Z" fill="#0a1a2a" />
        <path d="M-60,-10 Q-75,-25 -85,-8 Q-75,5 -60,-2 Z" fill="#0a1a2a" />
        <circle cx="-55" cy="-4" r="2.2" fill="#ffffff" opacity="0.8" />
        {/* bubbles */}
        <circle cx="-90" cy="-20" r="3" fill="#ffffff" opacity="0.4" />
        <circle cx="-100" cy="-35" r="2" fill="#ffffff" opacity="0.3" />
        <circle cx="-108" cy="-55" r="1.5" fill="#ffffff" opacity="0.25" />
      </g>

      {/* Second smaller fish silhouette, other direction */}
      <g transform="translate(300,820) scale(-0.6, 0.6)" opacity="0.4">
        <ellipse cx="0" cy="0" rx="85" ry="18" fill="#0a1a2a" />
        <path d="M70,0 L115,-22 L110,0 L115,22 Z" fill="#0a1a2a" />
        <path d="M-60,-10 Q-75,-25 -85,-8 Q-75,5 -60,-2 Z" fill="#0a1a2a" />
      </g>

      {/* Particulate motes */}
      {theme !== 'light' && Array.from({ length: 40 }).map((_, i) => {
        const x = (i * 53) % 1600;
        const y = 540 + (i * 37) % 340;
        const r = 0.6 + (i % 3) * 0.4;
        return <circle key={i} cx={x} cy={y} r={r} fill="#cfe6f7" opacity={0.15 + (i % 4) * 0.05} />;
      })}
    </svg>
  );
};

window.AraratScene = AraratScene;
