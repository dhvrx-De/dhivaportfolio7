import { motion } from 'framer-motion';

interface DataBackdropProps {
  variant: 'hero' | 'about' | 'grid' | 'contours' | 'timeline' | 'editorial';
}

export function DataBackdrop({ variant }: DataBackdropProps) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Fine architectural grid with soft radial focus */}
        <div
          className="absolute inset-0 bg-analytical-grid opacity-85"
          style={{
            maskImage:
              'radial-gradient(ellipse 88% 82% at 62% 46%, black 25%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 88% 82% at 62% 46%, black 25%, transparent 100%)',
          }}
        />

        {/* Delicate print grain for tactile warmth */}
        <div className="absolute inset-0 bg-paper-grain opacity-75" />

        {/* Rich warm radial light pools */}
        <div
          className="absolute -top-28 right-[-8%] h-[520px] w-[520px] rounded-full opacity-60 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(226,169,149,0.55) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-[-12%] left-[8%] h-[420px] w-[420px] rounded-full opacity-50 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(235,208,158,0.6) 0%, transparent 70%)',
          }}
        />

        {/* Architectural concentric arcs + flowing analytical curves */}
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-[0.58]"
        >
          {/* Soft geometric concentric rings */}
          <g fill="none" stroke="#CBBFAE" strokeOpacity="0.48">
            <circle cx="1180" cy="240" r="190" strokeWidth="0.9" />
            <circle cx="1180" cy="240" r="295" strokeWidth="0.8" strokeDasharray="3 7" />
            <circle cx="1180" cy="240" r="410" strokeWidth="0.7" />
          </g>

          {/* Subtle crosshair ticks */}
          <g stroke="#B85035" strokeOpacity="0.32" strokeWidth="1">
            <path d="M520 144 v12 M514 150 h12" />
            <path d="M890 544 v12 M884 550 h12" />
            <path d="M1284 484 v12 M1278 490 h12" />
          </g>

          {/* Primary terracotta flowing data curve */}
          <motion.path
            d="M-80,620 C190,540 340,685 590,485 C830,295 1010,395 1270,210 C1360,145 1425,115 1530,88"
            fill="none"
            stroke="#B85035"
            strokeWidth="1.35"
            strokeOpacity="0.5"
            initial={{ pathLength: 0.15, opacity: 0.15 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Secondary warm amber curve */}
          <motion.path
            d="M-60,670 C240,595 415,725 675,540 C915,375 1075,445 1315,280 C1395,225 1455,195 1530,175"
            fill="none"
            stroke="#B87A1E"
            strokeWidth="1.1"
            strokeOpacity="0.4"
            strokeDasharray="5 7"
            initial={{ pathLength: 0.15, opacity: 0.1 }}
            animate={{ pathLength: 1, opacity: 0.4 }}
            transition={{ duration: 2.4, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Third faint sandstone baseline contour */}
          <path
            d="M-40,715 C280,650 470,750 760,590 C1020,445 1170,505 1520,335"
            fill="none"
            stroke="#9E9281"
            strokeWidth="0.9"
            strokeOpacity="0.28"
          />

          {/* Delicate connected pinpoint nodes */}
          <circle cx="590" cy="485" r="3.5" fill="#B85035" fillOpacity="0.72" />
          <circle cx="590" cy="485" r="10" fill="none" stroke="#B85035" strokeOpacity="0.26" />
          <circle cx="1010" cy="360" r="3" fill="#B87A1E" fillOpacity="0.65" />
          <circle cx="1270" cy="210" r="3.8" fill="#B85035" fillOpacity="0.7" />
          <circle cx="1270" cy="210" r="11" fill="none" stroke="#B85035" strokeOpacity="0.24" />
          <circle cx="675" cy="540" r="2.8" fill="#B87A1E" fillOpacity="0.5" />
          <line
            x1="590"
            y1="485"
            x2="675"
            y2="540"
            stroke="#B85035"
            strokeOpacity="0.22"
            strokeWidth="0.9"
            strokeDasharray="2 4"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'about') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-editorial-weave opacity-80"
          style={{
            maskImage:
              'linear-gradient(125deg, transparent 10%, black 55%, transparent 98%)',
            WebkitMaskImage:
              'linear-gradient(125deg, transparent 10%, black 55%, transparent 98%)',
          }}
        />
        <svg
          viewBox="0 0 1440 460"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-[0.38]"
        >
          <circle cx="1320" cy="390" r="220" fill="none" stroke="#B85035" strokeWidth="0.9" strokeOpacity="0.32" />
          <circle cx="1320" cy="390" r="300" fill="none" stroke="#B87A1E" strokeWidth="0.8" strokeOpacity="0.24" strokeDasharray="4 8" />
        </svg>
      </div>
    );
  }

  if (variant === 'contours') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-paper-grain opacity-65" />
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMin slice"
          className="absolute top-0 left-0 w-full h-[540px] opacity-[0.45]"
        >
          <path
            d="M-40,140 C260,40 540,220 880,95 C1120,10 1300,75 1480,35"
            fill="none"
            stroke="#CBBFAE"
            strokeWidth="1.1"
          />
          <path
            d="M-40,185 C290,85 570,260 910,140 C1150,55 1320,115 1480,82"
            fill="none"
            stroke="#B85035"
            strokeWidth="1"
            strokeOpacity="0.42"
          />
          <path
            d="M-40,235 C315,135 610,305 945,190 C1180,110 1345,165 1480,132"
            fill="none"
            stroke="#B87A1E"
            strokeWidth="0.9"
            strokeOpacity="0.3"
            strokeDasharray="5 8"
          />
          <path
            d="M-40,285 C340,190 650,350 980,240 C1210,165 1370,215 1480,185"
            fill="none"
            stroke="#CBBFAE"
            strokeWidth="0.8"
            strokeOpacity="0.65"
          />
          <circle cx="880" cy="95" r="3" fill="#B85035" fillOpacity="0.55" />
          <circle cx="570" cy="212" r="2.8" fill="#B87A1E" fillOpacity="0.5" />
          <circle cx="1150" cy="112" r="2.8" fill="#B85035" fillOpacity="0.45" />
        </svg>
      </div>
    );
  }

  if (variant === 'timeline') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-drafting-lines opacity-70"
          style={{
            maskImage:
              'linear-gradient(180deg, transparent 0%, black 15%, black 85%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(180deg, transparent 0%, black 15%, black 85%, transparent 100%)',
          }}
        />
        <div
          className="absolute -right-24 top-20 h-[360px] w-[360px] rounded-full opacity-30 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(226,169,149,0.5) 0%, transparent 72%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'editorial') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-paper-grain opacity-60" />
        <svg
          viewBox="0 0 1440 480"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-[0.42]"
        >
          <g fill="none">
            <path
              d="M1100,-80 A340,340 0 0,0 1480,290"
              stroke="#B85035"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <path
              d="M1040,-80 A420,420 0 0,0 1480,360"
              stroke="#B87A1E"
              strokeOpacity="0.24"
              strokeWidth="0.9"
              strokeDasharray="4 8"
            />
            <path
              d="M-60,340 C260,260 540,420 920,300"
              stroke="#CBBFAE"
              strokeOpacity="0.55"
              strokeWidth="0.9"
            />
          </g>
        </svg>
      </div>
    );
  }

  // Default: Skills dot-matrix + soft ambient washes
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-dot-matrix opacity-80"
        style={{
          maskImage:
            'radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 80% at 50% 50%, black 30%, transparent 100%)',
        }}
      />
      <div
        className="absolute -left-24 top-1/3 h-[340px] w-[340px] rounded-full opacity-35 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(235,208,158,0.58) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute -right-24 bottom-8 h-[320px] w-[320px] rounded-full opacity-30 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(226,169,149,0.52) 0%, transparent 72%)',
        }}
      />
    </div>
  );
}
