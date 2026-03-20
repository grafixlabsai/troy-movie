import '../../styles/background.css';

export default function MediterraneanBackground() {
  return (
    <div className="med-bg">
      <svg
        className="med-bg__scene"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Sky gradient */}
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a90d9" />
            <stop offset="40%" stopColor="#7ec8e3" />
            <stop offset="70%" stopColor="#b5e4f7" />
            <stop offset="100%" stopColor="#d4f0fb" />
          </linearGradient>

          {/* Sun glow */}
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7e0" stopOpacity="1" />
            <stop offset="30%" stopColor="#ffe88a" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#ffd54f" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ffd54f" stopOpacity="0" />
          </radialGradient>

          {/* Ocean gradient */}
          <linearGradient id="ocean" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3ba8c9" />
            <stop offset="30%" stopColor="#2d8eb5" />
            <stop offset="60%" stopColor="#1f7a9e" />
            <stop offset="100%" stopColor="#1a6b8a" />
          </linearGradient>

          {/* Shallow water near shore */}
          <linearGradient id="shallows" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#48c9b0" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1abc9c" stopOpacity="0.3" />
          </linearGradient>

          {/* Sand gradient */}
          <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8d5a3" />
            <stop offset="40%" stopColor="#dcc48e" />
            <stop offset="100%" stopColor="#c9a96e" />
          </linearGradient>

          {/* Mountain haze */}
          <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8e9cc0" />
            <stop offset="100%" stopColor="#a8b5d0" />
          </linearGradient>
          <linearGradient id="mtnNear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a8a6e" />
            <stop offset="100%" stopColor="#9aab7c" />
          </linearGradient>

          {/* Cloud shape reusable */}
          <filter id="cloudSoft">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
          </filter>
          <filter id="cloudMed">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" />
          </filter>
          <filter id="cloudSharp">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" />
          </filter>

          {/* Sun shimmer on water */}
          <linearGradient id="shimmer" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="45%" stopColor="#fff" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#fff" stopOpacity="0.4" />
            <stop offset="55%" stopColor="#fff" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* === SKY === */}
        <rect width="1920" height="1080" fill="url(#sky)" />

        {/* === SUN === */}
        <circle className="med-sun-glow" cx="960" cy="180" r="200" fill="url(#sunGlow)" />
        <circle className="med-sun" cx="960" cy="180" r="50" fill="#fff5d4" opacity="0.95" />

        {/* === BACK CLOUDS — large, slow, soft === */}
        <g className="cloud-layer-back" filter="url(#cloudSoft)" opacity="0.5">
          <g className="cloud-drift cloud-drift--b1">
            <ellipse cx="0" cy="120" rx="180" ry="40" fill="white" />
            <ellipse cx="-40" cy="100" rx="100" ry="50" fill="white" />
            <ellipse cx="60" cy="95" rx="120" ry="45" fill="white" />
          </g>
          <g className="cloud-drift cloud-drift--b2">
            <ellipse cx="0" cy="200" rx="220" ry="45" fill="white" />
            <ellipse cx="-60" cy="175" rx="130" ry="55" fill="white" />
            <ellipse cx="80" cy="180" rx="100" ry="40" fill="white" />
            <ellipse cx="30" cy="165" rx="90" ry="50" fill="white" />
          </g>
          <g className="cloud-drift cloud-drift--b3">
            <ellipse cx="0" cy="160" rx="160" ry="35" fill="white" />
            <ellipse cx="50" cy="140" rx="90" ry="42" fill="white" />
            <ellipse cx="-30" cy="145" rx="80" ry="38" fill="white" />
          </g>
        </g>

        {/* === DISTANT MOUNTAINS === */}
        <path
          d="M0,520 Q200,380 400,460 Q500,420 650,400 Q800,370 900,410 Q1050,350 1200,390 Q1350,360 1500,420 Q1650,380 1800,440 Q1900,410 1920,430 L1920,600 L0,600 Z"
          fill="url(#mtnFar)"
          opacity="0.6"
        />
        <path
          d="M0,540 Q150,450 350,490 Q500,460 650,480 Q780,440 950,470 Q1100,430 1250,460 Q1400,440 1550,480 Q1700,450 1850,490 Q1900,475 1920,480 L1920,620 L0,620 Z"
          fill="url(#mtnNear)"
          opacity="0.5"
        />

        {/* === GREEN HILLSIDE === */}
        <path
          d="M0,580 Q200,530 450,560 Q650,540 850,555 Q1050,530 1250,550 Q1450,535 1650,555 Q1850,540 1920,560 L1920,650 L0,650 Z"
          fill="#7a9a5a"
          opacity="0.45"
        />

        {/* === MID CLOUDS === */}
        <g className="cloud-layer-mid" filter="url(#cloudMed)" opacity="0.65">
          <g className="cloud-drift cloud-drift--m1">
            <ellipse cx="0" cy="140" rx="110" ry="30" fill="white" />
            <ellipse cx="-20" cy="120" rx="65" ry="38" fill="white" />
            <ellipse cx="40" cy="118" rx="70" ry="32" fill="white" />
          </g>
          <g className="cloud-drift cloud-drift--m2">
            <ellipse cx="0" cy="240" rx="130" ry="34" fill="white" />
            <ellipse cx="45" cy="218" rx="80" ry="40" fill="white" />
            <ellipse cx="-35" cy="222" rx="70" ry="35" fill="white" />
          </g>
          <g className="cloud-drift cloud-drift--m3">
            <ellipse cx="0" cy="100" rx="95" ry="26" fill="white" />
            <ellipse cx="30" cy="84" rx="55" ry="30" fill="white" />
            <ellipse cx="-15" cy="88" rx="50" ry="28" fill="white" />
          </g>
        </g>

        {/* === OCEAN === */}
        <rect x="0" y="600" width="1920" height="480" fill="url(#ocean)" />

        {/* Ocean wave layers — each is 2x wide for seamless loop */}
        <g className="wave-layer wave-layer--1">
          <path
            d="M0,640 C80,620 160,655 240,640 C320,625 400,655 480,640 C560,625 640,655 720,640 C800,625 880,655 960,640 C1040,625 1120,655 1200,640 C1280,625 1360,655 1440,640 C1520,625 1600,655 1680,640 C1760,625 1840,655 1920,640 C2000,625 2080,655 2160,640 C2240,625 2320,655 2400,640 C2480,625 2560,655 2640,640 C2720,625 2800,655 2880,640 C2960,625 3040,655 3120,640 C3200,625 3280,655 3360,640 C3440,625 3520,655 3600,640 C3680,625 3760,655 3840,640 L3840,1080 L0,1080 Z"
            fill="#2d8eb5"
            opacity="0.3"
          />
        </g>

        <g className="wave-layer wave-layer--2">
          <path
            d="M0,670 C60,658 120,680 180,670 C240,660 300,682 360,670 C420,658 480,680 540,670 C600,658 660,682 720,670 C780,658 840,680 900,670 C960,658 1020,682 1080,670 C1140,658 1200,680 1260,670 C1320,658 1380,682 1440,670 C1500,658 1560,680 1620,670 C1680,658 1740,682 1800,670 C1860,658 1920,680 1980,670 C2040,658 2100,682 2160,670 C2220,658 2280,680 2340,670 C2400,658 2460,682 2520,670 C2580,658 2640,680 2700,670 C2760,658 2820,682 2880,670 C2940,658 3000,680 3060,670 C3120,658 3180,682 3240,670 C3300,658 3360,680 3420,670 C3480,658 3540,682 3600,670 C3660,658 3720,680 3780,670 L3840,670 L3840,1080 L0,1080 Z"
            fill="#258ba8"
            opacity="0.35"
          />
        </g>

        <g className="wave-layer wave-layer--3">
          <path
            d="M0,710 C100,690 200,725 300,710 C400,695 500,728 600,710 C700,692 800,725 900,710 C1000,695 1100,728 1200,710 C1300,692 1400,725 1500,710 C1600,695 1700,728 1800,710 C1900,692 2000,728 2100,710 C2200,695 2300,725 2400,710 C2500,692 2600,728 2700,710 C2800,695 2900,725 3000,710 C3100,692 3200,728 3300,710 C3400,695 3500,725 3600,710 C3700,692 3800,728 3840,720 L3840,1080 L0,1080 Z"
            fill="#1f7a9e"
            opacity="0.25"
          />
        </g>

        {/* Sunlight shimmer on water */}
        <rect className="med-shimmer" x="700" y="600" width="520" height="200" fill="url(#shimmer)" opacity="0.5" />

        {/* Foam/whitecaps near shore */}
        <g className="wave-layer wave-layer--foam">
          <path
            d="M0,820 C40,815 80,825 120,818 C160,812 200,826 240,820 C280,814 320,826 360,820 C400,814 440,826 480,820 C520,813 560,827 600,820 C640,813 680,826 720,820 C760,814 800,826 840,820 C880,813 920,827 960,820 C1000,813 1040,827 1080,820 C1120,813 1160,826 1200,820 C1240,814 1280,826 1320,820 C1360,813 1400,827 1440,820 C1480,813 1520,827 1560,820 C1600,813 1640,826 1680,820 C1720,814 1760,826 1800,820 C1840,813 1880,827 1920,820 C1960,813 2000,827 2040,820 C2080,813 2120,826 2160,820 C2200,814 2240,826 2280,820 C2320,813 2360,827 2400,820 C2440,813 2480,827 2520,820 C2560,813 2600,826 2640,820 C2680,814 2720,826 2760,820 C2800,813 2840,827 2880,820 C2920,813 2960,827 3000,820 C3040,813 3080,826 3120,820 C3160,814 3200,826 3240,820 C3280,813 3320,827 3360,820 C3400,813 3440,827 3480,820 C3520,813 3560,826 3600,820 C3640,814 3680,826 3720,820 C3760,813 3800,827 3840,820 L3840,840 L0,840 Z"
            fill="white"
            opacity="0.35"
          />
        </g>

        {/* === SHALLOW TURQUOISE WATER === */}
        <path
          d="M0,820 Q480,800 960,815 Q1440,830 1920,810 L1920,870 L0,870 Z"
          fill="url(#shallows)"
          opacity="0.5"
        />

        {/* === SAND BEACH === */}
        <path
          d="M0,850 Q300,835 600,845 Q900,855 1200,840 Q1500,830 1920,845 L1920,1080 L0,1080 Z"
          fill="url(#sand)"
        />
        {/* Wet sand near waterline */}
        <path
          d="M0,850 Q300,835 600,845 Q900,855 1200,840 Q1500,830 1920,845 L1920,880 Q1500,860 1200,870 Q900,880 600,870 Q300,860 0,875 Z"
          fill="#c4a46a"
          opacity="0.5"
        />

        {/* === FRONT CLOUDS === */}
        <g className="cloud-layer-front" filter="url(#cloudSharp)" opacity="0.8">
          <g className="cloud-drift cloud-drift--f1">
            <ellipse cx="0" cy="80" rx="70" ry="22" fill="white" />
            <ellipse cx="20" cy="65" rx="45" ry="25" fill="white" />
            <ellipse cx="-15" cy="68" rx="40" ry="20" fill="white" />
          </g>
          <g className="cloud-drift cloud-drift--f2">
            <ellipse cx="0" cy="180" rx="85" ry="24" fill="white" />
            <ellipse cx="-25" cy="164" rx="50" ry="28" fill="white" />
            <ellipse cx="35" cy="166" rx="55" ry="22" fill="white" />
          </g>
        </g>
      </svg>

      {/* Left pillar with fire sconce */}
      <div className="med-bg__pillar med-bg__pillar--left">
        <div className="med-bg__sconce">
          <div className="med-bg__fire" />
        </div>
      </div>

      {/* Right pillar with fire sconce */}
      <div className="med-bg__pillar med-bg__pillar--right">
        <div className="med-bg__sconce">
          <div className="med-bg__fire" />
        </div>
      </div>
    </div>
  );
}
