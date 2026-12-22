import React, { useRef, useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift } from 'lucide-react';
import { soundEngine } from './AudioToggle';

export const STATION_Z_POSITIONS = [0, 1300, 2600, 3900, 5200, 6500];

/**
 * Single 3D Pergola Archway with Fluted Columns, Evergreen Garland Beam,
 * Hanging Sanctuary Bells, Frosted Pine Planters, Glowing Candle Orbs & Wrapped Christmas Gifts!
 * Pure inline vector geometry — composites on GPU at 120fps.
 */
function GarlandArchwayFrame({ variant = 0 }) {
  const hasGobletPedestals = variant >= 2;
  return (
    <svg
      viewBox="0 0 1160 760"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="h-full w-full select-none"
    >
      <defs>
        <linearGradient id={`pillarGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E9E2D2" />
          <stop offset="38%" stopColor="#FBF9F4" />
          <stop offset="75%" stopColor="#EFE9DB" />
          <stop offset="100%" stopColor="#DFD6C3" />
        </linearGradient>
        <linearGradient id={`beamGold-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D8B056" />
          <stop offset="55%" stopColor="#B68A2E" />
          <stop offset="100%" stopColor="#89631A" />
        </linearGradient>
        <radialGradient id={`candleOrb-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.98" />
          <stop offset="32%" stopColor="#F7DC88" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#C89B3C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Left & Right Fluted Sanctuary Columns */}
      <rect x="92" y="54" width="66" height="646" rx="4" fill={`url(#pillarGrad-${variant})`} />
      <rect x="1002" y="54" width="66" height="646" rx="4" fill={`url(#pillarGrad-${variant})`} />
      {/* Column Capitals & Plinths */}
      <rect x="82" y="48" width="86" height="16" rx="3" fill="#E6DEC8" stroke="#C89B3C" strokeWidth="0.9" />
      <rect x="992" y="48" width="86" height="16" rx="3" fill="#E6DEC8" stroke="#C89B3C" strokeWidth="0.9" />
      <rect x="80" y="688" width="90" height="18" rx="3" fill="#E6DEC8" />
      <rect x="990" y="688" width="90" height="18" rx="3" fill="#E6DEC8" />

      {/* Top Timber & Brushed-Gold Pergola Crossbeam */}
      <rect x="56" y="34" width="1048" height="20" rx="5" fill={`url(#beamGold-${variant})`} />
      <rect x="74" y="40" width="1012" height="6" rx="2" fill="#F5DE9B" fillOpacity="0.45" />

      {/* Draped Evergreen Fir Garland, Creamy Winter Roses & Holly Berries Along Crossbeam */}
      <path
        d="M125 48 Q285 96, 430 52 Q580 98, 730 52 Q875 96, 1035 48"
        fill="none"
        stroke="#16382C"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M125 46 Q285 90, 430 48 Q580 92, 730 48 Q875 90, 1035 46"
        fill="none"
        stroke="#275B47"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="16 10"
      />

      {/* Creamy Winter Roses & Red Holly Berry Clusters on Garland */}
      {[260, 430, 580, 730, 900].map((gx, i) => (
        <g key={gx} transform={`translate(${gx}, ${i % 2 === 0 ? 68 : 52})`}>
          <circle cx="0" cy="0" r="12" fill="#F5EFE2" />
          <circle cx="-1.5" cy="-1.5" r="8.5" fill="#FFFFFF" />
          <circle cx="-14" cy="3" r="4" fill="#B91C1C" />
          <circle cx="14" cy="2" r="4" fill="#B91C1C" />
          <circle cx="0" cy="13" r="3.6" fill="#C89B3C" />
        </g>
      ))}

      {/* Left & Right Hanging Sanctuary Christmas Bells (Matches video hanging bells!) */}
      {[184, 976].map((bx) => (
        <g key={bx} transform={`translate(${bx}, 54)`}>
          <line x1="0" y1="0" x2="0" y2="34" stroke="#8F671B" strokeWidth="2" />
          {/* Velvet Red Mini Bow on Bell */}
          <path
            d="M0 32 C-10 24, -15 32, -9 37 M0 32 C10 24, 15 32, 9 37"
            fill="none"
            stroke="#B91C1C"
            strokeWidth="2.5"
          />
          <path
            d="M-16 68 L-10 40 C-8 31, 8 31, 10 40 L16 68 Z"
            fill="#2B483D"
            stroke="#C89B3C"
            strokeWidth="1.2"
          />
          <ellipse cx="0" cy="68" rx="17" ry="4.5" fill="#16382C" stroke="#C89B3C" strokeWidth="1" />
          <circle cx="0" cy="72" r="4.2" fill="#C89B3C" />
        </g>
      ))}

      {/* LEFT & RIGHT FOREGROUND FLOOR PLANTERS, GOLDEN CANDLE ORBS & WRAPPED CHRISTMAS GIFTS */}
      {[
        { x: 185, flip: 1 },
        { x: 975, flip: -1 },
      ].map(({ x, flip }, idx) => (
        <g key={idx} transform={`translate(${x}, 548)`}>
          {/* Warm Glowing Candlelight Halo Orb */}
          <circle cx={flip * 16} cy="-8" r="44" fill={`url(#candleOrb-${variant})`} />

          {/* Frosted Pine & Holly Arrangement in White Planter */}
          <g transform={`translate(${flip * -14}, 18)`}>
            {/* Evergreen Sprigs */}
            <path
              d="M0 36 L-24 -12 M0 36 L-12 -22 M0 36 L0 -26 M0 36 L12 -20 M0 36 L24 -10"
              stroke="#16382C"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M0 36 L-17 -16 M0 36 L6 -23 M0 36 L18 -15"
              stroke="#2C6550"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Red Holly Berries in Planter */}
            <circle cx="-10" cy="2" r="3.8" fill="#B91C1C" />
            <circle cx="8" cy="-2" r="3.8" fill="#B91C1C" />
            <circle cx="0" cy="10" r="3.8" fill="#C89B3C" />
            {/* White Porcelain Planter Pot */}
            <path d="M-24 34 H24 L18 86 H-18 Z" fill="#F9F6F0" stroke="#DFD5C0" strokeWidth="1.4" />
          </g>

          {/* Tall Brushed-Gold Tapered Candle Cone Pedestal */}
          <polygon
            points={`${flip * 4},28 ${flip * 28},28 ${flip * 35},148 ${flip * -3},148`}
            fill={`url(#beamGold-${variant})`}
          />
          <rect x={flip > 0 ? 13 : -19} y="4" width="6" height="24" rx="2" fill="#FFFDF8" />

          {/* Stacked Wrapped Christmas Gifts Beside Each Pillar! */}
          <g transform={`translate(${flip * 52}, 96)`}>
            {/* Velvet Crimson & Gold Gift Box */}
            <rect x="-26" y="8" width="52" height="42" rx="3" fill="#B91C1C" />
            <rect x="-28" y="3" width="56" height="7" rx="1.5" fill="#991515" />
            <rect x="-3.5" y="3" width="7" height="47" fill="#C89B3C" />
            <rect x="-26" y="26" width="52" height="5.5" fill="#C89B3C" />
            <path
              d="M0 3 C-10 -6, -16 0, -7 3 M0 3 C10 -6, 16 0, 7 3"
              fill="none"
              stroke="#C89B3C"
              strokeWidth="2.4"
            />
          </g>

          <g transform={`translate(${flip * 92}, 112)`}>
            {/* Ivory Porcelain & Pine/Gold Gift Box */}
            <rect
              x="-20"
              y="6"
              width="40"
              height="28"
              rx="2.5"
              fill="#FFFFFF"
              stroke="#C89B3C"
              strokeWidth="1.1"
            />
            <rect x="-2.5" y="6" width="5" height="28" fill="#16382C" />
            <path
              d="M0 6 C-7 0, -12 4, -5 6 M0 6 C7 0, 12 4, 5 6"
              fill="none"
              stroke="#B91C1C"
              strokeWidth="2"
            />
          </g>

          {/* Optional Golden Chalice / Lantern Pedestal (seen in video stations 3-5!) */}
          {hasGobletPedestals && (
            <g transform={`translate(${flip * 116}, 38)`}>
              <rect x="-22" y="54" width="44" height="58" rx="3" fill="#F6F2E9" stroke="#E5DCC8" />
              <path
                d="M-15 10 H15 C15 28, 5 34, 3 38 V49 H12 V54 H-12 V49 H-3 V38 C-5 34, -15 28, -15 10 Z"
                fill={`url(#beamGold-${variant})`}
              />
              <circle cx="0" cy="-2" r="22" fill={`url(#candleOrb-${variant})`} />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

/**
 * Overhead Hanging Evergreen & Candle Wreath Chandelier (Matches video 00:06.750!)
 */
function HangingWreathChandelier() {
  return (
    <svg
      viewBox="0 0 800 420"
      aria-hidden="true"
      className="h-full w-full select-none"
    >
      {/* Wrought Gold Suspension Chains */}
      <line x1="400" y1="0" x2="400" y2="92" stroke="#8F671B" strokeWidth="3" />
      <line x1="400" y1="26" x2="295" y2="106" stroke="#A67B27" strokeWidth="1.8" />
      <line x1="400" y1="26" x2="505" y2="106" stroke="#A67B27" strokeWidth="1.8" />
      <line x1="400" y1="26" x2="345" y2="115" stroke="#A67B27" strokeWidth="1.4" />
      <line x1="400" y1="26" x2="455" y2="115" stroke="#A67B27" strokeWidth="1.4" />

      {/* Circular Wrought-Iron & Gold Chandelier Hoop Draped in Evergreen Pine */}
      <ellipse
        cx="400"
        cy="112"
        rx="126"
        ry="28"
        fill="none"
        stroke="#16382C"
        strokeWidth="12"
      />
      <ellipse
        cx="400"
        cy="112"
        rx="126"
        ry="28"
        fill="none"
        stroke="#C89B3C"
        strokeWidth="2.2"
        strokeDasharray="10 14"
      />

      {/* Glowing Upright Chandelier Candles Around the Hoop */}
      {[280, 325, 375, 425, 475, 520].map((cx, i) => {
        const cy = i === 0 || i === 5 ? 105 : 124;
        return (
          <g key={cx}>
            <rect x={cx - 3} y={cy - 18} width="6" height="16" rx="1.5" fill="#FFFDF7" />
            <circle cx={cx} cy={cy - 24} r="11" fill="#F5D57E" fillOpacity="0.45" />
            <circle cx={cx} cy={cy - 23} r="3.5" fill="#FFFDF5" />
          </g>
        );
      })}

      {/* Hanging Red & Gold Ornaments Beneath Chandelier */}
      {[335, 400, 465].map((ox, idx) => (
        <g key={ox}>
          <line x1={ox} y1="136" x2={ox} y2={156 + (idx === 1 ? 10 : 0)} stroke="#C89B3C" strokeWidth="1.1" />
          <circle
            cx={ox}
            cy={162 + (idx === 1 ? 10 : 0)}
            r="6.5"
            fill={idx === 1 ? '#B91C1C' : '#C89B3C'}
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Giant Distant Circular Brushed-Gold Rose Window & Bethlehem Star at the End of the Hall (z = -6680)
 * Matches frames 00:11.250 -> 00:14.750!
 */
function GrandGoldenRoseWindow() {
  return (
    <svg
      viewBox="0 0 760 760"
      aria-hidden="true"
      className="h-full w-full select-none"
    >
      <defs>
        <radialGradient id="roseWindowSun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#F6E6B8" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FAF8F4" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="380" cy="380" r="355" fill="url(#roseWindowSun)" />

      {/* Concentric Brushed-Gold Stained-Glass Rose Window Rings */}
      <circle cx="380" cy="380" r="315" fill="none" stroke="#C89B3C" strokeWidth="4" />
      <circle cx="380" cy="380" r="298" fill="none" stroke="#C89B3C" strokeOpacity="0.55" strokeWidth="1.6" />
      <circle cx="380" cy="380" r="215" fill="none" stroke="#C89B3C" strokeWidth="2.6" />
      <circle cx="380" cy="380" r="128" fill="none" stroke="#C89B3C" strokeWidth="2" />

      {/* 12 Radial Golden Mullion Spokes */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <line
            key={i}
            x1={380 + Math.cos(a) * 128}
            y1={380 + Math.sin(a) * 128}
            x2={380 + Math.cos(a) * 315}
            y2={380 + Math.sin(a) * 315}
            stroke="#C89B3C"
            strokeOpacity="0.72"
            strokeWidth="2"
          />
        );
      })}

      {/* Center Radiant Golden Bethlehem Star */}
      <path
        d="M380 272 L396 364 L488 380 L396 396 L380 488 L364 396 L272 380 L364 364 Z"
        fill="#C89B3C"
        fillOpacity="0.85"
      />
      <circle cx="380" cy="380" r="18" fill="#FFF8DC" stroke="#C89B3C" strokeWidth="3" />
    </svg>
  );
}

/**
 * Station 0 Foreground Hero Card + Tree & Gifts Standing Right on the Aisle Carpet (Matches video 00:02.000!)
 */
function HeroSanctuaryStop({ sharedCard, reducedMotion }) {
  const [toast, setToast] = useState('');

  const handleTapTree = (e) => {
    soundEngine.playSleighChime();
    setToast('✦ Christmas Morning Blessings & Sleigh Bells! ✦');
    if (!reducedMotion && e) {
      confetti({
        particleCount: 28,
        spread: 56,
        startVelocity: 20,
        scalar: 0.78,
        origin: {
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        },
        colors: ['#C89B3C', '#B91C1C', '#FAF8F4', '#16382C'],
        disableForReducedMotion: true,
      });
    }
  };

  return (
    <div className="flex w-full flex-col items-center text-center">
      {/* Translucent Hanging Sanctuary Banner Card */}
      <div className="sanctuary-card flex w-full max-w-[600px] flex-col justify-between rounded-2xl px-6 py-5 sm:px-9 sm:py-6">
        <p className="tracking-optical text-[10px] font-bold uppercase text-pine/70 sm:text-[11px]">
          {sharedCard
            ? `PREPARED ESPECIALLY FOR ${sharedCard.to}`
            : 'SEASON’S GREETINGS · 25 DECEMBER 2026'}
        </p>

        <p className="mt-1.5 text-xs italic text-pine/75 sm:text-sm">
          {sharedCard && sharedCard.from
            ? `Sent with heartfelt holiday wishes from ${sharedCard.from}`
            : 'With warmest holiday cheer, joy & gratitude'}
        </p>

        <div className="mx-auto my-2.5 flex items-center justify-center gap-3">
          <span className="h-[1px] w-10 bg-gold/60" />
          <span className="text-[10px] text-gold">✦</span>
          <span className="h-[1px] w-10 bg-gold/60" />
        </div>

        <h2 className="px-2 font-script text-5xl leading-[1.16] text-pine sm:text-6xl">
          Merry <span className="gold-foil-accent px-1">Christmas</span>
        </h2>

        <p className="mt-1 font-serif text-xl font-semibold italic text-crimson sm:text-2xl">
          from Vepzo Studio
        </p>

        <p className="tracking-optical mt-2 text-[10px] font-bold uppercase text-pine/80 sm:text-[10.5px]">
          FRIDAY · 25 DECEMBER 2026 · WINTER SANCTUARY HALL
        </p>
      </div>

      {/* Charming Santa Claus, Decorated Christmas Tree & Wrapped Gift Stack Standing on the Carpet Runner! */}
      <button
        type="button"
        onClick={handleTapTree}
        aria-label="Tap Santa Claus, Christmas tree and wrapped gifts for sleigh bells"
        className="luxury-btn group -mt-2 flex flex-col items-center focus:outline-none"
      >
        <svg
          viewBox="0 0 380 255"
          className="h-52 w-72 drop-shadow-[0_16px_24px_rgba(22,56,44,0.16)] sm:h-60 sm:w-[22rem]"
        >
          {/* Soft Carpet Shadow */}
          <ellipse cx="190" cy="236" rx="145" ry="13" fill="#16382C" fillOpacity="0.12" />

          {/* SANTA CLAUS (Standing on Left Beside the Tree, Waving Cheerfully) */}
          <g transform="translate(86, 86)">
            {/* Velvet Sack of Gifts Behind Santa */}
            <ellipse cx="-24" cy="118" rx="18" ry="22" fill="#8E1313" />
            <rect x="-32" y="92" width="14" height="12" rx="2" fill="#C89B3C" />
            <rect x="-26" y="88" width="12" height="14" rx="2" fill="#16382C" />

            {/* Glossy Black Boots */}
            <rect x="-15" y="132" width="13" height="16" rx="4" fill="#1C1816" />
            <rect x="4" y="132" width="13" height="16" rx="4" fill="#1C1816" />

            {/* Red Velvet Coat & Fluffy White Hem */}
            <path d="M-24 134 C-26 92, -18 68, 0 68 C18 68, 26 92, 24 134 Z" fill="#B91C1C" />
            <rect x="-25" y="128" width="50" height="9" rx="4.5" fill="#FFFFFF" />
            <rect x="-4" y="72" width="8" height="58" rx="4" fill="#FFFFFF" />

            {/* Black Belt & Brushed Gold Buckle */}
            <rect x="-24" y="102" width="48" height="7" rx="2" fill="#1C1816" />
            <rect
              x="-7"
              y="100"
              width="14"
              height="11"
              rx="2"
              fill="none"
              stroke="#C89B3C"
              strokeWidth="2.8"
            />

            {/* Waving Right Arm & Cozy Evergreen Mitten */}
            <g transform="translate(20, 78) rotate(-38)">
              <rect x="0" y="-6" width="24" height="12" rx="6" fill="#B91C1C" />
              <rect x="19" y="-7" width="6" height="14" rx="3" fill="#FFFFFF" />
              <circle cx="29" cy="0" r="6.5" fill="#16382C" />
            </g>

            {/* Left Resting Arm & Mitten */}
            <g transform="translate(-20, 82) rotate(24)">
              <rect x="-22" y="-5" width="22" height="11" rx="5.5" fill="#B91C1C" />
              <circle cx="-24" cy="0" r="6" fill="#16382C" />
            </g>

            {/* Santa Head, Rosy Cheeks, Glasses & Fluffy Cloud Beard */}
            <circle cx="0" cy="48" r="18" fill="#F7C5A3" />
            {/* Rosy Cheeks */}
            <circle cx="-8.5" cy="50" r="3.2" fill="#E87770" fillOpacity="0.7" />
            <circle cx="8.5" cy="50" r="3.2" fill="#E87770" fillOpacity="0.7" />
            {/* Eyes & Brass Wire Glasses */}
            <circle cx="-5.5" cy="45" r="1.7" fill="#1C1816" />
            <circle cx="5.5" cy="45" r="1.7" fill="#1C1816" />
            <circle cx="-5.5" cy="45" r="4.2" fill="none" stroke="#C89B3C" strokeWidth="1.2" />
            <circle cx="5.5" cy="45" r="4.2" fill="none" stroke="#C89B3C" strokeWidth="1.2" />
            <line x1="-1.3" y1="45" x2="1.3" y2="45" stroke="#C89B3C" strokeWidth="1.1" />
            {/* Button Nose */}
            <circle cx="0" cy="49" r="3" fill="#E06D65" />

            {/* Fluffy White Beard & Mustache */}
            <path
              d="M-16 52 C-18 68, -8 78, 0 80 C8 78, 18 68, 16 52 C11 56, 5 54, 0 55 C-5 54, -11 56, -16 52 Z"
              fill="#FFFFFF"
            />
            <ellipse cx="-5" cy="53" rx="6" ry="3.2" fill="#FFFFFF" />
            <ellipse cx="5" cy="53" rx="6" ry="3.2" fill="#FFFFFF" />

            {/* Curved Red Velvet Santa Hat & Pom-Pom */}
            <path d="M-18 38 C-14 14, 6 12, 24 26 C14 30, 8 36, 17 38 Z" fill="#B91C1C" />
            <rect x="-20" y="34" width="40" height="8" rx="4" fill="#FFFFFF" />
            <circle cx="25" cy="27" r="5.5" fill="#FFFFFF" />
          </g>

          {/* CHRISTMAS TREE & GIFT STACK (Right-Center Beside Santa) */}
          <g transform="translate(62, 4)">
            {/* Tree Trunk */}
            <rect x="150" y="188" width="20" height="36" rx="2" fill="#6B4226" />

            {/* 4 Frosted Evergreen Tiers */}
            <path d="M160 100 L88 192 Q160 206, 232 192 Z" fill="#16382C" />
            <path d="M160 72 L104 154 Q160 166, 216 154 Z" fill="#1D4A3A" />
            <path d="M160 46 L118 116 Q160 126, 202 116 Z" fill="#235744" />
            <path d="M160 26 L132 80 Q160 88, 188 80 Z" fill="#16382C" />

            {/* Draped Gold Garlands */}
            <path
              d="M134 76 Q160 92, 186 78 M120 112 Q160 132, 200 114 M106 150 Q160 174, 214 150"
              fill="none"
              stroke="#C89B3C"
              strokeWidth="1.8"
              strokeDasharray="2.5 4"
            />

            {/* Crimson & Gold Ornaments */}
            {[
              [148, 66, '#B91C1C'],
              [172, 96, '#C89B3C'],
              [140, 104, '#C89B3C'],
              [162, 134, '#B91C1C'],
              [188, 138, '#B91C1C'],
              [130, 142, '#B91C1C'],
              [146, 174, '#C89B3C'],
              [180, 172, '#C89B3C'],
              [204, 178, '#B91C1C'],
            ].map(([cx, cy, col], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="4.8" fill={col} />
            ))}

            {/* Topper Gold Bethlehem Star */}
            <g transform="translate(160, 20)">
              <circle cx="0" cy="0" r="14" fill="#ECC978" fillOpacity="0.4" />
              <path
                d="M0 -14 L3.2 -3.2 L14 0 L3.2 3.2 L0 14 L-3.2 3.2 L-14 0 L-3.2 -3.2 Z"
                fill="#C89B3C"
              />
            </g>

            {/* Stacked Gifts Under the Tree */}
            <g transform="translate(76, 186)">
              <rect x="0" y="6" width="42" height="36" rx="2.5" fill="#B91C1C" />
              <rect x="18" y="3" width="6" height="39" fill="#C89B3C" />
              <rect x="0" y="21" width="42" height="5" fill="#C89B3C" />
              <path
                d="M21 3 C13 -4, 8 1, 16 4 M21 3 C29 -4, 34 1, 26 4"
                fill="none"
                stroke="#C89B3C"
                strokeWidth="2.2"
              />
            </g>
            <g transform="translate(122, 198)">
              <rect
                x="0"
                y="4"
                width="38"
                height="28"
                rx="2.5"
                fill="#FFFFFF"
                stroke="#C89B3C"
                strokeWidth="1"
              />
              <rect x="16.5" y="4" width="5" height="28" fill="#B91C1C" />
              <rect x="0" y="16" width="38" height="4.5" fill="#B91C1C" />
            </g>
            <g transform="translate(196, 180)">
              <rect x="0" y="6" width="44" height="42" rx="2.5" fill="#16382C" />
              <rect x="19" y="3" width="6" height="45" fill="#C89B3C" />
              <rect x="0" y="24" width="44" height="5" fill="#C89B3C" />
              <path
                d="M22 3 C14 -5, 8 1, 16 4 M22 3 C30 -5, 36 1, 28 4"
                fill="none"
                stroke="#C89B3C"
                strokeWidth="2.2"
              />
            </g>
            <g transform="translate(166, 202)">
              <rect x="0" y="4" width="32" height="24" rx="2" fill="#C89B3C" />
              <rect x="13.5" y="4" width="5" height="24" fill="#B91C1C" />
            </g>
          </g>
        </svg>

        <span className="btn-fixed-pine inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] shadow-md">
          <Gift size={12} className="text-gold" />
          <span>{toast || 'Tap Santa & Gifts · Scroll Slowly Down the Hall'}</span>
        </span>
      </button>
    </div>
  );
}

/**
 * Station 4 Card ("With Grateful Hearts" / Blessing Crest Stop right before the Rose Window, matching video 00:12.000!)
 */
export function GratefulHeartsCrestStop({ reducedMotion }) {
  const [rung, setRung] = useState(false);

  const handleChimeCrest = (e) => {
    soundEngine.playDoorOpenBell();
    setRung(true);
    if (!reducedMotion && e) {
      confetti({
        particleCount: 34,
        spread: 64,
        startVelocity: 21,
        scalar: 0.8,
        origin: {
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        },
        colors: ['#C89B3C', '#B91C1C', '#FAF8F4', '#16382C'],
        disableForReducedMotion: true,
      });
    }
    setTimeout(() => setRung(false), 1800);
  };

  const paletteSwatches = [
    { name: 'Snowy Ivory', hex: '#FAF8F4', border: '#C89B3C' },
    { name: 'Velvet Crimson', hex: '#B91C1C', border: '#B91C1C' },
    { name: 'Holiday Gold', hex: '#C89B3C', border: '#C89B3C' },
    { name: 'Pine Sanctuary', hex: '#16382C', border: '#16382C' },
  ];

  return (
    <div className="sanctuary-card mx-auto flex h-[520px] w-full max-w-[600px] flex-col justify-between rounded-t-[5.5rem] rounded-b-3xl px-6 pb-6 pt-9 text-center sm:h-[505px] sm:rounded-t-[9rem] sm:px-10 sm:pb-7 sm:pt-11">
      <div>
        <p className="tracking-optical text-[10px] font-bold uppercase text-gold">
          ✦ YULETIDE GRATITUDE &amp; FELLOWSHIP ✦
        </p>

        <h2 className="mt-1.5 px-2 font-script text-4xl leading-[1.16] text-pine sm:text-5xl">
          With Grateful Hearts
        </h2>

        <p className="mx-auto mt-2.5 max-w-md font-serif text-base leading-relaxed text-pine/85 sm:text-[17px]">
          Your warmth, kindness, and friendship are the brightest gifts of the year. May every
          candle lit this December bring peace and gladness to your home.
        </p>
      </div>

      {/* Interactive Circular Sanctuary Wax/Foil Chime Crest */}
      <div className="flex flex-col items-center">
        <button
          type="button"
          onClick={handleChimeCrest}
          className="luxury-btn btn-fixed-crimson group flex h-14 w-14 items-center justify-center rounded-full shadow-lg sm:h-16 sm:w-16"
        >
          <span className="pl-[0.12em] font-serif text-sm font-bold tracking-widest">25·XII</span>
        </button>

        <button
          type="button"
          onClick={handleChimeCrest}
          className="luxury-btn btn-fixed-pine mt-2.5 rounded-full px-5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] shadow-sm"
        >
          {rung ? '✦ SLEIGH-BELL BLESSING RUNG ✦' : 'TAP CREST FOR BLESSING CHIME'}
        </button>
      </div>

      {/* Classic Holiday Dress / Theme Swatches */}
      <div className="border-t border-gold/30 pt-3.5">
        <p className="tracking-optical text-[9px] font-bold uppercase text-pine/60">
          CLASSIC HOLIDAY PALETTE · FIRESIDE FESTIVE
        </p>
        <div className="mx-auto mt-2.5 grid max-w-md grid-cols-2 gap-2.5 sm:grid-cols-4">
          {paletteSwatches.map((sw) => (
            <div key={sw.name} className="flex flex-col items-center gap-1">
              <span
                className="h-4 w-4 rounded-full shadow-sm sm:h-5 sm:w-5"
                style={{
                  backgroundColor: sw.hex,
                  border: `1.5px solid ${sw.border}`,
                }}
              />
              <span className="text-[10px] font-medium text-pine/75">{sw.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Symmetrical Left & Right Conservatory Side Decorations
 * Fills widescreen side whitespace with arched gold-mullion windows, cascading pine garlands,
 * hanging baubles, velvet bows, glowing brass lanterns, frosted side fir trees & wrapped gifts.
 * Pure inline SVG — zero extra DOM weight or lag.
 */
function SideConservatoryWing({ side = 'left' }) {
  const isRight = side === 'right';
  const gradId = `sideGlow-${side}`;
  const treeGradId = `sideTreeGrad-${side}`;
  const bgGradId = `sideBg-${side}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-y-0 z-[5] hidden select-none lg:block ${
        isRight ? 'right-0' : 'left-0'
      }`}
      style={{ width: 'clamp(190px, 23vw, 340px)' }}
    >
      <svg
        viewBox="0 0 320 900"
        preserveAspectRatio={isRight ? 'xMaxYMid slice' : 'xMinYMid slice'}
        className={`h-full w-full ${isRight ? '-scale-x-100' : ''}`}
      >
        <defs>
          <linearGradient id={bgGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E7DEC9" stopOpacity="0.62" />
            <stop offset="62%" stopColor="#F3ECE0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FAF8F4" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF4" stopOpacity="0.96" />
            <stop offset="35%" stopColor="#F4D37A" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#C89B3C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={treeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#265E4A" />
            <stop offset="55%" stopColor="#16382C" />
            <stop offset="100%" stopColor="#0E251C" />
          </linearGradient>
        </defs>

        {/* Warm Soft Vignette Panel Wash */}
        <rect x="0" y="0" width="320" height="900" fill={`url(#${bgGradId})`} />

        {/* Tall Arched Conservatory Window Frame with Brushed-Gold Mullions */}
        <g fill="none" stroke="#C89B3C" strokeOpacity="0.34">
          <path d="M18 890 V190 Q18 92, 118 58 Q218 92, 218 190 V890" strokeWidth="2.2" />
          <path d="M30 890 V198 Q30 108, 118 76 Q206 108, 206 198 V890" strokeWidth="1" strokeDasharray="4 4" />
          {/* Window Mullions */}
          <line x1="118" y1="76" x2="118" y2="890" strokeWidth="1.3" />
          <line x1="30" y1="265" x2="206" y2="265" strokeWidth="1.2" />
          <line x1="30" y1="440" x2="206" y2="440" strokeWidth="1.2" />
          <line x1="30" y1="615" x2="206" y2="615" strokeWidth="1.2" />
          {/* Upper Rose Tracery */}
          <circle cx="118" cy="175" r="34" strokeWidth="1.2" />
          <circle cx="118" cy="175" r="12" strokeWidth="1" />
        </g>

        {/* Subtle Inner Warm Sunlight Glow Inside Side Arch */}
        <ellipse cx="118" cy="240" rx="86" ry="150" fill="#FFF9E6" fillOpacity="0.35" />

        {/* Lush Top Corner Cascading Evergreen Pine Bough */}
        <g>
          <path
            d="M-10 12 Q95 36, 255 18"
            fill="none"
            stroke="#16382C"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M-10 22 Q78 88, 152 138"
            fill="none"
            stroke="#1F4E3D"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M-4 32 Q34 150, 46 270"
            fill="none"
            stroke="#16382C"
            strokeWidth="9"
            strokeLinecap="round"
          />
          {/* Pine Needles & Snow Tips */}
          {[
            [24, 18], [58, 26], [92, 30], [128, 30], [166, 26], [206, 22], [238, 18],
            [26, 56], [56, 78], [86, 98], [116, 118],
            [18, 95], [26, 138], [32, 182], [38, 226],
          ].map(([px, py], i) => (
            <g key={i} strokeLinecap="round">
              <line x1={px} y1={py} x2={px + 18} y2={py + 12} stroke="#235744" strokeWidth="2.4" />
              <line x1={px} y1={py} x2={px - 10} y2={py + 16} stroke="#16382C" strokeWidth="2.2" />
              {i % 2 === 0 && (
                <line x1={px + 10} y1={py + 7} x2={px + 18} y2={py + 12} stroke="#FAF8F4" strokeOpacity="0.72" strokeWidth="1.6" />
              )}
            </g>
          ))}
        </g>

        {/* Velvet Crimson Ribbon Bow at Arch Crown */}
        <g transform="translate(88, 38)">
          <path d="M-3 5 L-18 38 L-7 32 L0 10 Z" fill="#8F1313" />
          <path d="M3 5 L18 38 L7 32 L0 10 Z" fill="#A91818" />
          <path
            d="M-2 2 C-22 -14, -30 -1, -20 10 C-12 16, -5 7, -2 2 Z"
            fill="#B91C1C"
            stroke="#C89B3C"
            strokeWidth="1.2"
          />
          <path
            d="M2 2 C22 -14, 30 -1, 20 10 C12 16, 5 7, 2 2 Z"
            fill="#B91C1C"
            stroke="#C89B3C"
            strokeWidth="1.2"
          />
          <circle cx="0" cy="2" r="5" fill="#C89B3C" />
        </g>

        {/* Holly Berry Clusters Along Side Garland */}
        {[
          [38, 42], [142, 40], [198, 28], [62, 92], [32, 165],
        ].map(([bx, by], i) => (
          <g key={i} transform={`translate(${bx}, ${by})`}>
            <circle cx="-4" cy="-2" r="4.2" fill="#B91C1C" />
            <circle cx="4" cy="-3" r="4" fill="#B91C1C" />
            <circle cx="0" cy="4" r="4.2" fill="#B91C1C" />
            <circle cx="-5" cy="-3.2" r="1.2" fill="#FFFFFF" fillOpacity="0.82" />
          </g>
        ))}

        {/* Hanging Glass Christmas Baubles & Golden Stars on Delicate Threads */}
        {[
          { x: 180, y: 162, r: 12, color: '#B91C1C' },
          { x: 226, y: 118, r: 10, color: '#C89B3C' },
          { x: 256, y: 205, r: 9.5, color: '#16382C' },
          { x: 54, y: 315, r: 10.5, color: '#C89B3C' },
        ].map((o, i) => (
          <g key={i}>
            <line x1={o.x} y1="18" x2={o.x} y2={o.y - o.r} stroke="#C89B3C" strokeOpacity="0.7" strokeWidth="1.1" />
            <rect x={o.x - 3.2} y={o.y - o.r - 3.5} width="6.4" height="4.5" rx="1" fill="#C89B3C" />
            <circle cx={o.x} cy={o.y} r={o.r} fill={o.color} />
            <circle cx={o.x - o.r * 0.32} cy={o.y - o.r * 0.32} r={o.r * 0.28} fill="#FFFFFF" fillOpacity="0.72" />
          </g>
        ))}

        {/* Glowing Vintage Brass Side Lantern Hanging at Mid-Height */}
        <g transform="translate(118, 265)">
          <line x1="0" y1="-220" x2="0" y2="0" stroke="#9A7222" strokeWidth="1.6" />
          <circle cx="0" cy="64" r="56" fill={`url(#${gradId})`} />
          <circle cx="0" cy="6" r="5.5" fill="none" stroke="#C89B3C" strokeWidth="2" />
          <path d="M-20 26 L0 10 L20 26 Z" fill="#A97D26" />
          <rect x="-24" y="26" width="48" height="5" rx="2" fill="#8C651A" />
          <path
            d="M-20 31 H20 L16 88 H-16 Z"
            fill="#FFF7DE"
            fillOpacity="0.82"
            stroke="#C89B3C"
            strokeWidth="2"
          />
          <line x1="-7" y1="31" x2="-6" y2="88" stroke="#C89B3C" strokeWidth="1.1" />
          <line x1="7" y1="31" x2="6" y2="88" stroke="#C89B3C" strokeWidth="1.1" />
          {/* Pillar Candle & Warm Flame */}
          <rect x="-5" y="64" width="10" height="22" rx="1.5" fill="#FAF8F4" />
          <path d="M0 47 C4 53, 4 60, 0 62 C-4 60, -4 53, 0 47 Z" fill="#F0AD2E" />
          <circle cx="0" cy="56" r="2.2" fill="#FFFFFF" />
          <rect x="-22" y="88" width="44" height="6" rx="2" fill="#8C651A" />
          <path d="M-10 94 L0 106 L10 94 Z" fill="#C89B3C" />
        </g>

        {/* Warm Draping Fairy Light Dots Down the Side Arch */}
        {[
          [66, 200], [164, 224], [84, 340], [190, 385], [46, 465], [156, 510],
          [224, 310], [202, 460],
        ].map(([lx, ly], i) => (
          <g key={i}>
            <circle cx={lx} cy={ly} r="9" fill="#C89B3C" fillOpacity="0.22" />
            <circle cx={lx} cy={ly} r="4.2" fill="#F5D782" fillOpacity="0.7" />
            <circle cx={lx} cy={ly} r="1.9" fill="#FFFDF7" />
          </g>
        ))}

        {/* Tall Hanging Red Velvet Stocking Near Lower Arch Side */}
        <g transform="translate(26, 420) rotate(-6)">
          <path
            d="M8 4 H26 V32 C26 38, 38 40, 35 48 C32 55, 16 54, 8 47 C2 43, 8 32, 8 24 Z"
            fill="#B91C1C"
            stroke="#8C1313"
            strokeWidth="1"
          />
          <rect x="5" y="0" width="24" height="8" rx="3.5" fill="#FFFFFF" stroke="#E6DEC8" strokeWidth="1" />
          {/* Candy Cane Peeking Out */}
          <path
            d="M21 0 V-10 C21 -15, 29 -15, 29 -10"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M21 0 V-10 C21 -15, 29 -15, 29 -10"
            fill="none"
            stroke="#B91C1C"
            strokeWidth="4"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
        </g>

        {/* Bottom Snowy Drift Base */}
        <ellipse cx="120" cy="876" rx="158" ry="38" fill="#FFFFFF" fillOpacity="0.95" />
        <ellipse cx="95" cy="884" rx="135" ry="26" fill="#FAF8F4" />

        {/* Miniature Frosted Pine Tree Anchoring the Side Margin */}
        <g transform="translate(106, 540)">
          <ellipse cx="0" cy="316" rx="84" ry="12" fill="#16382C" fillOpacity="0.12" />
          <rect x="-12" y="266" width="24" height="44" rx="2.5" fill="#6B4226" />
          {/* 4 Evergreen Tiers */}
          <path d="M0 130 L-88 268 Q0 286, 88 268 Z" fill={`url(#${treeGradId})`} />
          <path d="M0 86 L-72 210 Q0 226, 72 210 Z" fill={`url(#${treeGradId})`} />
          <path d="M0 44 L-54 152 Q0 164, 54 152 Z" fill={`url(#${treeGradId})`} />
          <path d="M0 8 L-34 92 Q0 100, 34 92 Z" fill={`url(#${treeGradId})`} />
          {/* Snow Frost Accents */}
          <path d="M-82 265 Q0 280, 82 265" fill="none" stroke="#FAF8F4" strokeWidth="4" strokeLinecap="round" />
          <path d="M-66 208 Q0 221, 66 208" fill="none" stroke="#FAF8F4" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M-48 150 Q0 160, 48 150" fill="none" stroke="#FAF8F4" strokeWidth="3" strokeLinecap="round" />
          {/* Gold Garland Beads */}
          <path
            d="M-32 88 Q0 104, 32 88 M-48 144 Q0 168, 48 144 M-68 206 Q0 232, 68 206"
            fill="none"
            stroke="#C89B3C"
            strokeWidth="2"
            strokeDasharray="2.5 5"
          />
          {/* Ornaments on Side Tree */}
          {[
            [-18, 72, '#B91C1C', 5.2], [22, 118, '#C89B3C', 5.5], [-26, 132, '#C89B3C', 5],
            [6, 174, '#B91C1C', 6], [42, 182, '#B91C1C', 5.5], [-40, 188, '#B91C1C', 5.5],
            [-28, 240, '#C89B3C', 6.2], [32, 236, '#C89B3C', 6], [58, 244, '#B91C1C', 5.2],
          ].map(([cx, cy, col, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} fill={col} />
              <circle cx={cx - 1.4} cy={cy - 1.4} r={r * 0.3} fill="#FFFFFF" fillOpacity="0.8" />
            </g>
          ))}
          {/* Tree Topper Gold Star */}
          <g transform="translate(0, 2)">
            <circle cx="0" cy="0" r="18" fill="#ECC978" fillOpacity="0.38" />
            <path d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4 Z" fill="#C89B3C" />
            <circle cx="0" cy="0" r="4" fill="#FFFDF6" />
          </g>
        </g>

        {/* Generous Stacked Gift Boxes at the Base of the Side Tree */}
        <g transform="translate(18, 782)">
          {/* Tall Deep Pine & Gold Gift */}
          <rect x="0" y="10" width="54" height="72" rx="3" fill="#16382C" />
          <rect x="-2" y="4" width="58" height="8" rx="1.5" fill="#1F4E3D" stroke="#C89B3C" strokeWidth="0.9" />
          <rect x="23" y="4" width="8" height="78" fill="#C89B3C" />
          <rect x="0" y="42" width="54" height="6.5" fill="#C89B3C" />
          <path d="M27 4 C16 -8, 8 0, 18 4 M27 4 C38 -8, 46 0, 36 4" fill="none" stroke="#C89B3C" strokeWidth="3" />
        </g>

        <g transform="translate(76, 804)">
          {/* Velvet Crimson & Gold Gift */}
          <rect x="0" y="8" width="66" height="52" rx="3" fill="#B91C1C" />
          <rect x="-3" y="3" width="72" height="8" rx="1.5" fill="#9E1616" />
          <rect x="29" y="3" width="8" height="57" fill="#ECC978" />
          <rect x="0" y="30" width="66" height="6" fill="#ECC978" />
          <path d="M33 3 C21 -8, 12 0, 24 3 M33 3 C45 -8, 54 0, 42 3" fill="none" stroke="#C89B3C" strokeWidth="2.8" />
        </g>

        <g transform="translate(152, 822)">
          {/* Porcelain Ivory & Red Velvet Gift */}
          <rect x="0" y="6" width="54" height="38" rx="2.5" fill="#FFFFFF" stroke="#C89B3C" strokeWidth="1.2" />
          <rect x="-2" y="2" width="58" height="7" rx="1.5" fill="#FAF8F4" stroke="#E6DEC8" />
          <rect x="24" y="2" width="6" height="42" fill="#B91C1C" />
          <rect x="0" y="22" width="54" height="5" fill="#B91C1C" />
          <path d="M27 2 C18 -6, 11 0, 20 3 M27 2 C36 -6, 43 0, 34 3" fill="none" stroke="#B91C1C" strokeWidth="2.4" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Persistent 3D Grand Christmas Hall Corridor + Direct rAF GPU Camera Flight Engine!
 */
export default function ChristmasStage({
  cameraZRef,
  activeStation,
  sharedCard,
  reducedMotion,
  renderStationCard,
}) {
  const archRefs = useRef([]);
  const chandelierRefs = useRef([]);
  const roseWindowRef = useRef(null);
  const stationCardRefs = useRef([]);

  const archZPositions = useRef([-110, -1410, -2710, -4010, -5310]);
  const chandelierZPositions = useRef([-1960, -4560]);
  const roseWindowZ = -6660;

  // Single locked-60/120fps GPU compositor loop driving the 3D Z-corridor walk!
  useEffect(() => {
    let rafId = 0;

    const update3DCorridor = () => {
      const camZ = cameraZRef.current;

      // 1. Update 5 3D Pergola Archways
      for (let i = 0; i < archZPositions.current.length; i += 1) {
        const el = archRefs.current[i];
        if (!el) continue;
        const relZ = archZPositions.current[i] + camZ;

        if (relZ > 360 || relZ < -5600) {
          el.style.visibility = 'hidden';
        } else {
          el.style.visibility = 'visible';
          // Smooth atmospheric mist fade in far distance + clean fade out as archway passes camera
          let alpha = 1;
          if (relZ < -2600) {
            alpha = Math.max(0.14, 1 - (-relZ - 2600) / 3000);
          } else if (relZ > 60) {
            alpha = Math.max(0, 1 - (relZ - 60) / 290);
          }
          el.style.opacity = alpha.toFixed(3);
          el.style.transform = `translate3d(-50%, -50%, ${relZ.toFixed(1)}px)`;
        }
      }

      // 2. Update 2 Overhead Hanging Evergreen Chandeliers
      for (let i = 0; i < chandelierZPositions.current.length; i += 1) {
        const el = chandelierRefs.current[i];
        if (!el) continue;
        const relZ = chandelierZPositions.current[i] + camZ;

        if (relZ > 300 || relZ < -5200) {
          el.style.visibility = 'hidden';
        } else {
          el.style.visibility = 'visible';
          let alpha = 1;
          if (relZ < -2400) {
            alpha = Math.max(0.15, 1 - (-relZ - 2400) / 2600);
          } else if (relZ > 30) {
            alpha = Math.max(0, 1 - (relZ - 30) / 260);
          }
          el.style.opacity = alpha.toFixed(3);
          el.style.transform = `translate3d(-50%, -62%, ${relZ.toFixed(1)}px)`;
        }
      }

      // 3. Update Distant Giant Golden Rose Window at the End of the Hall
      if (roseWindowRef.current) {
        const relZ = roseWindowZ + camZ;
        const alpha = Math.min(1, Math.max(0.16, 1 - Math.max(0, -relZ - 900) / 6200));
        roseWindowRef.current.style.opacity = alpha.toFixed(3);
        roseWindowRef.current.style.transform = `translate3d(-50%, -50%, ${relZ.toFixed(1)}px)`;
      }

      // 4. Update Each Station's Foreground Card (fades cleanly during 3D walk between archways!)
      for (let i = 0; i < STATION_Z_POSITIONS.length; i += 1) {
        const cardEl = stationCardRefs.current[i];
        if (!cardEl) continue;

        const dist = camZ - STATION_Z_POSITIONS[i]; // negative = ahead of us, positive = behind us
        const absDist = Math.abs(dist);

        if (absDist > 520) {
          cardEl.style.visibility = 'hidden';
          cardEl.style.pointerEvents = 'none';
        } else {
          cardEl.style.visibility = 'visible';
          const norm = Math.max(0, 1 - absDist / 440);
          // Smooth cubic ease so card is crystal-clear at rest & clears out during aisle walk
          const easedAlpha = norm * norm * (3 - 2 * norm);
          const scale = 1 + (dist / 1300) * 0.24;

          cardEl.style.opacity = easedAlpha.toFixed(3);
          cardEl.style.transform = `translate3d(0, 0, 0) scale(${Math.max(
            0.78,
            Math.min(1.18, scale)
          ).toFixed(3)})`;
          cardEl.style.pointerEvents = absDist < 190 ? 'auto' : 'none';
        }
      }

      rafId = window.requestAnimationFrame(update3DCorridor);
    };

    rafId = window.requestAnimationFrame(update3DCorridor);
    return () => window.cancelAnimationFrame(rafId);
  }, [cameraZRef]);

  return (
    <div className="hall-3d-viewport">
      {/* Lush Symmetrical Side Conservatory Wings (Fills Desktop Left & Right Whitespace!) */}
      <SideConservatoryWing side="left" />
      <SideConservatoryWing side="right" />

      {/* Subtle Soft Edge Wash for Narrow/Tablet Screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#E6DEC8]/60 to-transparent lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#E6DEC8]/60 to-transparent lg:hidden"
      />

      {/* Converging Cream & Double-Gold Floor Carpet Runner */}
      <div className="aisle-runner-plane" aria-hidden="true" />

      {/* 3D Z-SPACE WORLD: Rose Window + Chandeliers + 5 Garland Pergola Archways */}
      <div className="hall-3d-world" aria-hidden="true">
        {/* Far End Giant Circular Brushed-Gold Rose Window */}
        <div
          ref={roseWindowRef}
          style={{ width: 'min(700px, 92vw)', height: 'min(700px, 92vw)' }}
          className="hall-3d-arch-layer"
        >
          <GrandGoldenRoseWindow />
        </div>

        {/* 2 Overhead Hanging Evergreen & Candle Wreath Chandeliers */}
        {chandelierZPositions.current.map((_, idx) => (
          <div
            key={`chand-${idx}`}
            ref={(el) => {
              chandelierRefs.current[idx] = el;
            }}
            style={{ width: 'min(820px, 92vw)', height: 'min(420px, 55vh)' }}
            className="hall-3d-arch-layer"
          >
            <HangingWreathChandelier />
          </div>
        ))}

        {/* 5 Sequential 3D Garland & Gift Pergola Archways Down the Corridor */}
        {archZPositions.current.map((_, idx) => (
          <div
            key={`arch-${idx}`}
            ref={(el) => {
              archRefs.current[idx] = el;
            }}
            className="hall-3d-arch-layer"
          >
            <GarlandArchwayFrame variant={idx} />
          </div>
        ))}
      </div>

      {/* FOREGROUND STATION CARDS LAYER (Uniform Fixed-Size Cards, Zero Internal Scrolling) */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4">
        {STATION_Z_POSITIONS.map((_, idx) => (
          <div
            key={`station-card-${idx}`}
            ref={(el) => {
              stationCardRefs.current[idx] = el;
            }}
            aria-hidden={activeStation !== idx}
            style={{ willChange: 'transform, opacity' }}
            className="absolute inset-x-4 mx-auto flex max-w-3xl items-center justify-center"
          >
            <div className="w-full">
              {idx === 0 ? (
                <HeroSanctuaryStop
                  sharedCard={sharedCard}
                  reducedMotion={reducedMotion}
                />
              ) : (
                renderStationCard(idx)
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
