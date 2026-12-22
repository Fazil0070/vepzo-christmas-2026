import React, { useEffect, useRef } from 'react';

const GIFT_PALETTES = [
  { box: '#B91C1C', ribbon: '#C89B3C', stroke: '#8E1313' },
  { box: '#FFFFFF', ribbon: '#B91C1C', stroke: '#C89B3C' },
  { box: '#16382C', ribbon: '#C89B3C', stroke: '#0F281F' },
  { box: '#C89B3C', ribbon: '#B91C1C', stroke: '#946B1C' },
];

function MiniDroppedGiftSvg({ palette }) {
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8 drop-shadow-[0_4px_8px_rgba(22,56,44,0.2)] sm:h-9 sm:w-9">
      <rect
        x="5"
        y="10"
        width="26"
        height="21"
        rx="2.5"
        fill={palette.box}
        stroke={palette.stroke}
        strokeWidth="1"
      />
      <rect
        x="3.5"
        y="7"
        width="29"
        height="4.5"
        rx="1.5"
        fill={palette.box}
        stroke={palette.stroke}
        strokeWidth="0.9"
      />
      <rect x="15.5" y="7" width="5" height="24" fill={palette.ribbon} />
      <rect x="5" y="18" width="26" height="4.2" fill={palette.ribbon} />
      <path
        d="M18 7 C12 1, 8 5, 14 7 M18 7 C24 1, 28 5, 22 7"
        fill="none"
        stroke={palette.ribbon}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Luxury Vector Illustration of Two Prancing Reindeer Pulling Santa Claus's Gift-Laden Sleigh
 * Facing Right (+X) so it glides left-to-right across the top of the screen.
 */
function ReindeerAndSantaSleighSvg() {
  return (
    <svg
      viewBox="0 0 380 120"
      aria-hidden="true"
      className="h-20 w-64 drop-shadow-[0_8px_16px_rgba(22,56,44,0.16)] sm:h-24 sm:w-80"
    >
      {/* Golden Stardust Magic Trail Behind Sleigh */}
      <g opacity="0.75">
        <circle cx="14" cy="92" r="2.2" fill="#C89B3C" />
        <circle cx="28" cy="86" r="1.6" fill="#ECC978" />
        <circle cx="42" cy="95" r="2.5" fill="#C89B3C" />
        <circle cx="20" cy="78" r="1.4" fill="#B91C1C" />
        <path
          d="M6 94 Q34 90, 58 96"
          fill="none"
          stroke="#C89B3C"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </g>

      {/* SANTA'S VELVET-CRIMSON & GOLD SLEIGH */}
      <g transform="translate(46, 20)">
        {/* Golden Curved Sleigh Runners */}
        <path
          d="M6 76 H96 C112 76, 118 65, 110 58"
          fill="none"
          stroke="#C89B3C"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <line x1="24" y1="64" x2="22" y2="76" stroke="#C89B3C" strokeWidth="2.5" />
        <line x1="74" y1="64" x2="76" y2="76" stroke="#C89B3C" strokeWidth="2.5" />

        {/* Gift Pile Inside Back of Sleigh */}
        <rect x="16" y="28" width="22" height="22" rx="2" fill="#16382C" />
        <rect x="25" y="28" width="4" height="22" fill="#C89B3C" />
        <rect x="32" y="22" width="18" height="24" rx="2" fill="#FFFFFF" stroke="#C89B3C" strokeWidth="0.9" />
        <rect x="39" y="22" width="4" height="24" fill="#B91C1C" />

        {/* Santa Claus Sitting in Sleigh & Tossing Gifts */}
        <g transform="translate(64, 24)">
          {/* Coat Torso */}
          <path d="M-12 30 C-14 14, -6 6, 2 6 C10 6, 16 14, 14 30 Z" fill="#B91C1C" />
          {/* Tossing Arm */}
          <g transform="translate(8, 12) rotate(-32)">
            <rect x="0" y="-3.5" width="16" height="7" rx="3.5" fill="#B91C1C" />
            <circle cx="17" cy="0" r="4" fill="#16382C" />
          </g>
          {/* Santa Head & Beard */}
          <circle cx="2" cy="-2" r="9.5" fill="#F7C5A3" />
          <path
            d="M-6 1 C-7 10, 0 15, 3 15 C7 15, 11 10, 10 1 Z"
            fill="#FFFFFF"
          />
          <circle cx="6.5" cy="-1.5" r="1.8" fill="#E06D65" />
          {/* Santa Hat */}
          <path d="M-8 -6 C-5 -18, 8 -18, 15 -10 C10 -8, 6 -6, 10 -6 Z" fill="#B91C1C" />
          <rect x="-9" y="-8" width="21" height="4.5" rx="2.2" fill="#FFFFFF" />
          <circle cx="16" cy="-10" r="3.2" fill="#FFFFFF" />
        </g>

        {/* Sleigh Velvet-Crimson Body & Gold Trim */}
        <path
          d="M8 42 C6 58, 16 66, 36 66 H86 C98 66, 104 54, 96 42 C88 46, 72 48, 56 46 C36 44, 22 34, 8 42 Z"
          fill="#B91C1C"
          stroke="#C89B3C"
          strokeWidth="2"
        />
        <path
          d="M14 52 Q52 60, 90 50"
          fill="none"
          stroke="#ECC978"
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
      </g>

      {/* GOLDEN REINS CONNECTING SLEIGH TO REINDEER */}
      <path
        d="M144 64 Q190 76, 228 54"
        fill="none"
        stroke="#C89B3C"
        strokeWidth="1.5"
      />
      <path
        d="M144 64 Q225 82, 298 52"
        fill="none"
        stroke="#C89B3C"
        strokeOpacity="0.8"
        strokeWidth="1.3"
      />

      {/* COMPANION REINDEER (Back) */}
      <g transform="translate(204, 34)">
        {/* Prancing Legs */}
        <path
          d="M10 38 L2 58 M16 40 L18 60 M36 38 L46 54 M42 36 L54 48"
          stroke="#6E4427"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Body & Neck */}
        <ellipse cx="26" cy="30" rx="20" ry="10.5" fill="#8B5A38" />
        <path d="M36 26 L46 8 L54 12 L44 32 Z" fill="#8B5A38" />
        {/* Head & Antlers */}
        <ellipse cx="52" cy="11" rx="8.5" ry="5.5" fill="#8B5A38" />
        <path
          d="M47 6 L43 -7 M45 -1 L39 -4 M50 5 L53 -7 M52 -1 L57 -3"
          fill="none"
          stroke="#C89B3C"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        {/* Festive Red & Gold Harness Collar */}
        <line x1="36" y1="22" x2="45" y2="30" stroke="#B91C1C" strokeWidth="3.5" />
        <circle cx="43" cy="29" r="2.5" fill="#C89B3C" />
        <circle cx="6" cy="27" r="3" fill="#EFE8DA" />
      </g>

      {/* LEAD REINDEER — RUDOLPH (Front, Glowing Crimson Nose!) */}
      <g transform="translate(274, 30)">
        {/* Prancing Legs */}
        <path
          d="M10 38 L0 56 M16 40 L18 60 M36 38 L48 52 M42 36 L56 44"
          stroke="#5C361D"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        {/* Body & Neck */}
        <ellipse cx="26" cy="30" rx="21" ry="11" fill="#7A4C2E" />
        <path d="M36 26 L47 8 L55 12 L44 32 Z" fill="#7A4C2E" />
        {/* Head & Antlers */}
        <ellipse cx="54" cy="11" rx="9" ry="5.8" fill="#7A4C2E" />
        <path
          d="M48 6 L44 -8 M46 -1 L40 -4 M52 5 L55 -8 M54 -1 L59 -3"
          fill="none"
          stroke="#C89B3C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Glowing Red Nose */}
        <circle cx="63" cy="11" r="6" fill="#B91C1C" fillOpacity="0.28" />
        <circle cx="63" cy="11" r="3.2" fill="#DC2626" />
        <circle cx="62" cy="10" r="1" fill="#FFFFFF" fillOpacity="0.85" />
        {/* Festive Harness & Jingle Bell */}
        <line x1="36" y1="22" x2="46" y2="30" stroke="#B91C1C" strokeWidth="3.8" />
        <circle cx="44" cy="29" r="2.8" fill="#C89B3C" />
        <circle cx="5" cy="27" r="3.2" fill="#FAF8F4" />
      </g>
    </svg>
  );
}

const GIFT_POOL_SIZE = 10;

export default function SleighFlight({ isActive, reducedMotion }) {
  const sleighRef = useRef(null);
  const giftRefs = useRef([]);

  useEffect(() => {
    if (!isActive || reducedMotion) return undefined;

    let rafId = 0;
    let lastTime = performance.now();

    // Sleigh crosses left -> right across top of screen, pauses briefly, and repeats
    let sleighX = -380;
    let pauseTimer = 0.25;
    let dropCooldown = 0.5;
    let nextGiftIdx = 0;

    const gifts = Array.from({ length: GIFT_POOL_SIZE }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      vRot: 0,
      opacity: 0,
    }));

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const speed = Math.max(150, vw * 0.14);

      if (pauseTimer > 0) {
        pauseTimer -= dt;
      } else {
        sleighX += speed * dt;
        const bobY = Math.sin(now * 0.0048) * 7;

        if (sleighRef.current) {
          const tiltDeg = Math.cos(now * 0.0048) * 2.4;
          sleighRef.current.style.visibility = 'visible';
          sleighRef.current.style.transform = `translate3d(${sleighX.toFixed(1)}px, ${bobY.toFixed(
            1
          )}px, 0) rotate(${tiltDeg.toFixed(2)}deg)`;
        }

        // Throw wrapped gifts from Santa's sleigh while visible across the screen
        dropCooldown -= dt;
        if (dropCooldown <= 0 && sleighX > 40 && sleighX < vw - 140) {
          dropCooldown = 0.95 + Math.random() * 0.45;
          const g = gifts[nextGiftIdx % GIFT_POOL_SIZE];
          nextGiftIdx += 1;

          g.active = true;
          g.x = sleighX + 95;
          g.y = 78 + bobY;
          g.vx = (Math.random() - 0.35) * 65;
          g.vy = -55 - Math.random() * 35; // Little upward toss arc before falling!
          g.rot = (Math.random() - 0.5) * 24;
          g.vRot = (Math.random() - 0.5) * 140;
          g.opacity = 1;
        }

        if (sleighX > vw + 120) {
          sleighX = -380;
          pauseTimer = 3.2;
          if (sleighRef.current) {
            sleighRef.current.style.visibility = 'hidden';
          }
        }
      }

      // Update falling gift boxes with gravity & smooth fade near bottom
      for (let i = 0; i < GIFT_POOL_SIZE; i += 1) {
        const g = gifts[i];
        const el = giftRefs.current[i];
        if (!el) continue;

        if (!g.active) {
          el.style.visibility = 'hidden';
          continue;
        }

        g.vy += 265 * dt; // Gravity
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        g.rot += g.vRot * dt;

        if (g.y > vh * 0.72) {
          g.opacity = Math.max(0, 1 - (g.y - vh * 0.72) / (vh * 0.24));
        }

        if (g.y > vh + 40 || g.opacity <= 0.01) {
          g.active = false;
          el.style.visibility = 'hidden';
        } else {
          el.style.visibility = 'visible';
          el.style.opacity = g.opacity.toFixed(3);
          el.style.transform = `translate3d(${g.x.toFixed(1)}px, ${g.y.toFixed(
            1
          )}px, 0) rotate(${g.rot.toFixed(1)}deg)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isActive, reducedMotion]);

  if (!isActive || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35] overflow-hidden select-none"
    >
      {/* Flying Reindeer + Santa Claus Sleigh Across the Top */}
      <div
        ref={sleighRef}
        style={{ visibility: 'hidden', willChange: 'transform' }}
        className="absolute left-0 top-10 sm:top-9"
      >
        <ReindeerAndSantaSleighSvg />
      </div>

      {/* Pooled Thrown Wrapped Gift Boxes */}
      {Array.from({ length: GIFT_POOL_SIZE }, (_, idx) => (
        <div
          key={idx}
          ref={(el) => {
            giftRefs.current[idx] = el;
          }}
          style={{ visibility: 'hidden', willChange: 'transform, opacity' }}
          className="absolute left-0 top-0"
        >
          <MiniDroppedGiftSvg palette={GIFT_PALETTES[idx % GIFT_PALETTES.length]} />
        </div>
      ))}
    </div>
  );
}
