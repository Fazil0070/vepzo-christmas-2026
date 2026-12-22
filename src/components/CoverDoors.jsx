import React, { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { soundEngine } from './AudioToggle';

/**
 * Embossed Ivory-on-Ivory Gothic Conservatory Arch Relief (Left & Right Door Panels, matching video 00:01.000)
 */
function EmbossedCathedralArchRelief() {
  return (
    <svg
      viewBox="0 0 260 620"
      aria-hidden="true"
      className="pointer-events-none h-[82vh] w-auto max-w-[36vw] select-none opacity-85"
    >
      {/* Pointed Gothic Outer Gables & Pinnacles */}
      <g fill="none" stroke="#DFD7C5" strokeWidth="1.6">
        <path d="M20 600 V210 Q20 95, 130 22 Q240 95, 240 210 V600" />
        <path d="M34 600 V218 Q34 112, 130 44 Q226 112, 226 218 V600" stroke="#EAE3D3" strokeWidth="2.5" />
        <path d="M48 600 V226 Q48 128, 130 66 Q212 128, 212 226 V600" />

        {/* Left & Right Spire Pinnacles */}
        <path d="M20 210 L20 90 L10 125 M20 90 L30 125" />
        <path d="M240 210 L240 90 L230 125 M240 90 L250 125" />

        {/* Rose Window Tracery Inside Arch */}
        <circle cx="130" cy="188" r="54" />
        <circle cx="130" cy="188" r="44" stroke="#EAE3D3" />
        <circle cx="130" cy="188" r="16" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          return (
            <line
              key={i}
              x1={130 + Math.cos(a) * 16}
              y1={188 + Math.sin(a) * 16}
              x2={130 + Math.cos(a) * 54}
              y2={188 + Math.sin(a) * 54}
            />
          );
        })}

        {/* Three Tall Lancet Windows Below Rose */}
        {[76, 130, 184].map((lx) => (
          <g key={lx}>
            <path d={`M${lx - 20} 585 V315 Q${lx - 20} 268, ${lx} 252 Q${lx + 20} 268, ${lx + 20} 315 V585`} />
            <line x1={lx} y1="254" x2={lx} y2="585" strokeOpacity="0.55" />
          </g>
        ))}

        {/* Horizontal Transom Mouldings */}
        <line x1="48" y1="415" x2="212" y2="415" />
        <line x1="48" y1="510" x2="212" y2="510" />
      </g>
    </svg>
  );
}

/**
 * Lush Circular Botanical Christmas Wreath (Evergreen Fir, Creamy Winter Roses, Holly Berries, Pine Cones & Gold Bells)
 */
function SanctuaryChristmasWreath() {
  const sprigs = Array.from({ length: 24 }, (_, i) => i * 15);
  const winterRoses = [20, 75, 135, 200, 255, 315];
  const hollyClusters = [48, 105, 168, 228, 285, 345];

  return (
    <svg
      viewBox="0 0 440 440"
      aria-hidden="true"
      className="h-[310px] w-[310px] select-none sm:h-[405px] sm:w-[405px]"
    >
      {/* Delicate Gold Filigree Outer Ring */}
      <circle
        cx="220"
        cy="220"
        r="156"
        fill="none"
        stroke="#C89B3C"
        strokeOpacity="0.38"
        strokeWidth="1"
      />
      <circle
        cx="220"
        cy="220"
        r="134"
        fill="none"
        stroke="#8B6F3D"
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />

      {/* Evergreen Fir & Eucalyptus Botanical Ring */}
      {sprigs.map((deg, idx) => (
        <g key={deg} transform={`translate(220, 220) rotate(${deg})`}>
          <g transform="translate(0, -138)">
            <path
              d="M-6 4 C6 -10, 24 -16, 44 -10"
              fill="none"
              stroke={idx % 2 === 0 ? '#16382C' : '#285846'}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Soft Sage & Deep Pine Leaves */}
            <ellipse
              cx="10"
              cy="-12"
              rx="10"
              ry="4.5"
              transform="rotate(-28 10 -12)"
              fill={idx % 3 === 0 ? '#2E624E' : '#16382C'}
              fillOpacity="0.88"
            />
            <ellipse
              cx="22"
              cy="4"
              rx="9.5"
              ry="4.2"
              transform="rotate(24 22 4)"
              fill="#3F735E"
              fillOpacity="0.82"
            />
            <ellipse
              cx="30"
              cy="-13"
              rx="8.5"
              ry="3.8"
              transform="rotate(-20 30 -13)"
              fill="#1C4637"
            />
          </g>
        </g>
      ))}

      {/* Creamy Ivory & Champagne Winter Roses */}
      {winterRoses.map((deg, i) => (
        <g
          key={`rose-${deg}`}
          transform={`translate(220, 220) rotate(${deg}) translate(0, -138)`}
        >
          <circle cx="0" cy="0" r="17" fill="#EAE1CE" />
          <circle cx="-2" cy="-2" r="13.5" fill="#FFFDF9" />
          <circle cx="2" cy="1" r="9.5" fill="#F5EDE0" />
          <path
            d="M-5 -2 C-1 -7, 6 -5, 5 1 C4 6, -4 6, -5 1"
            fill="none"
            stroke="#D8C9AE"
            strokeWidth="1.4"
          />
          {i % 2 === 0 && (
            <circle cx="16" cy="-8" r="9" fill="#F7EFE2" stroke="#E2D5BE" strokeWidth="1" />
          )}
        </g>
      ))}

      {/* Velvet Crimson Holly Berries & Brushed Gold Jingle Bells */}
      {hollyClusters.map((deg, idx) => (
        <g
          key={`holly-${deg}`}
          transform={`translate(220, 220) rotate(${deg}) translate(0, -136)`}
        >
          <circle cx="-5" cy="-3" r="4.5" fill="#B91C1C" />
          <circle cx="4" cy="-4" r="4.2" fill="#B91C1C" />
          <circle cx="0" cy="4" r="4.4" fill="#B91C1C" />
          <circle cx="-6.2" cy="-4.2" r="1.2" fill="#FFFFFF" fillOpacity="0.8" />
          {idx % 2 === 0 && (
            <g transform="translate(15, 6)">
              <circle cx="0" cy="0" r="6" fill="#C89B3C" />
              <circle cx="-1.6" cy="-1.6" r="1.8" fill="#FFF3C4" />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

/**
 * Glossy Center Medallion Seal + Fluttering Winter Dove/Ribbon Accent (matching video 00:01.000)
 */
function CenterWaxCrest() {
  return (
    <div className="relative flex h-28 w-28 items-center justify-center rounded-full sm:h-32 sm:w-32">
      <svg
        viewBox="0 0 140 140"
        className="h-full w-full drop-shadow-[0_12px_24px_rgba(22,56,44,0.32)] transition-transform duration-300 ease-luxury group-hover:scale-105"
      >
        <defs>
          <linearGradient id="goldBezel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DC93" />
            <stop offset="50%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="#8F671B" />
          </linearGradient>
          <radialGradient id="crimsonCore" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#D62F2F" />
            <stop offset="58%" stopColor="#A51818" />
            <stop offset="100%" stopColor="#6D0E0E" />
          </radialGradient>
        </defs>

        {/* Brushed Gold Metallic Outer Bezel */}
        <circle cx="70" cy="70" r="62" fill="url(#goldBezel)" />
        <circle cx="70" cy="70" r="56" fill="#FAF8F4" fillOpacity="0.2" />

        {/* Glossy Velvet-Crimson Inner Wax Medallion */}
        <circle
          cx="70"
          cy="70"
          r="53"
          fill="url(#crimsonCore)"
          stroke="url(#goldBezel)"
          strokeWidth="2"
        />
        <circle
          cx="70"
          cy="70"
          r="46"
          fill="none"
          stroke="url(#goldBezel)"
          strokeOpacity="0.7"
          strokeWidth="0.9"
          strokeDasharray="2.5 2.5"
        />

        {/* Top Gold Bethlehem Star */}
        <path
          d="M70 31 L72 38 L79 40 L72 42 L70 49 L68 42 L61 40 L68 38 Z"
          fill="url(#goldBezel)"
        />

        <text
          x="70"
          y="69"
          textAnchor="middle"
          fill="#FAF8F4"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="700"
          fontSize="14"
          letterSpacing="2.8"
        >
          MERRY
        </text>
        <text
          x="70"
          y="85"
          textAnchor="middle"
          fill="url(#goldBezel)"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="700"
          fontSize="11.2"
          letterSpacing="2.1"
        >
          CHRISTMAS
        </text>
        <text
          x="70"
          y="102"
          textAnchor="middle"
          fill="#FAF8F4"
          fillOpacity="0.75"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
          fontSize="6.5"
          letterSpacing="2.2"
        >
          25 · XII · 2026
        </text>
      </svg>
    </div>
  );
}

export default function CoverDoors({
  isOpen,
  onOpenComplete,
  sharedCard,
  reducedMotion,
}) {
  const rootRef = useRef(null);
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const centerContentRef = useRef(null);

  const [isOpening, setIsOpening] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(isOpen);

  useEffect(() => {
    if (!isOpen) {
      setIsUnmounted(false);
      setIsOpening(false);
    }
  }, [isOpen]);

  const triggerOpenDoors = useCallback(() => {
    if (isOpening || isOpen) return;
    setIsOpening(true);
    soundEngine.playDoorOpenBell();

    if (!reducedMotion) {
      confetti({
        particleCount: 32,
        spread: 62,
        startVelocity: 20,
        gravity: 0.8,
        scalar: 0.78,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#C89B3C', '#B91C1C', '#FAF8F4', '#16382C'],
        disableForReducedMotion: true,
      });
    }

    if (reducedMotion) {
      setIsUnmounted(true);
      onOpenComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsUnmounted(true);
          onOpenComplete();
        },
      });

      // Exact video double-door parting transition (00:01.250 -> 00:01.750):
      // Center wreath & seal gently scale/fade while left & right cathedral doors slide cleanly apart!
      tl.to(centerContentRef.current, {
        scale: 0.94,
        opacity: 0,
        duration: 0.38,
        ease: 'power2.in',
      })
        .to(
          leftDoorRef.current,
          {
            xPercent: -102,
            duration: 1.15,
            ease: 'power3.inOut',
          },
          '-=0.22'
        )
        .to(
          rightDoorRef.current,
          {
            xPercent: 102,
            duration: 1.15,
            ease: 'power3.inOut',
          },
          '<'
        );
    }, rootRef);
  }, [isOpening, isOpen, onOpenComplete, reducedMotion]);

  // Allow gentle trackpad scroll or touch swipe on cover to automatically part the doors (just like video!)
  useEffect(() => {
    if (isUnmounted || isOpening || isOpen) return undefined;

    let touchStartY = 0;

    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > 12) {
        triggerOpenDoors();
      }
    };

    const onTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        const dy = touchStartY - e.touches[0].clientY;
        if (Math.abs(dy) > 18) {
          triggerOpenDoors();
        }
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [isUnmounted, isOpening, isOpen, triggerOpenDoors]);

  if (isUnmounted) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Christmas Sanctuary Double Doors"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
    >
      {/* LEFT CATHEDRAL RELIEF DOOR */}
      <div
        ref={leftDoorRef}
        style={{ willChange: 'transform' }}
        className="relative flex h-full w-1/2 items-end justify-start border-r-2 border-gold bg-[#F7F4EC] pl-2 shadow-[10px_0_32px_rgba(22,56,44,0.12)] sm:pl-6"
      >
        {/* Double Gold Center Seam Inner Line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-1.5 w-[1px] bg-gold/65"
        />
        <EmbossedCathedralArchRelief />
      </div>

      {/* RIGHT CATHEDRAL RELIEF DOOR */}
      <div
        ref={rightDoorRef}
        style={{ willChange: 'transform' }}
        className="relative flex h-full w-1/2 items-end justify-end border-l-2 border-gold bg-[#F7F4EC] pr-2 shadow-[-10px_0_32px_rgba(22,56,44,0.12)] sm:pr-6"
      >
        {/* Double Gold Center Seam Inner Line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1.5 w-[1px] bg-gold/65"
        />
        <EmbossedCathedralArchRelief />
      </div>

      {/* CENTER HEADER, BOTANICAL WREATH, WAX CREST & PILL CTA */}
      <div
        ref={centerContentRef}
        style={{ willChange: 'transform, opacity' }}
        className="absolute inset-0 z-20 flex flex-col items-center justify-between px-6 pb-8 pt-14 text-center sm:px-10 sm:py-10"
      >
        {/* Top Centered Title Across the Gold Door Seam */}
        <div className="flex flex-col items-center">
          <p className="tracking-optical text-[10px] font-semibold uppercase text-pine/75 sm:text-[11px]">
            {sharedCard
              ? 'A PERSONAL CHRISTMAS INVITATION'
              : 'IN THE WARMTH OF THE SEASON · SAVE THE DATE'}
          </p>
          <h1 className="mt-1.5 px-3 font-script text-4xl leading-[1.18] text-pine sm:text-5xl">
            {sharedCard
              ? `${sharedCard.to}${sharedCard.from ? ` & ${sharedCard.from}` : ''}`
              : 'Merry Christmas'}
          </h1>
          <div className="mt-1 flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-6 bg-gold/60" />
            <p className="tracking-optical text-[10px] font-bold uppercase text-gold">
              FRIDAY · 25 DECEMBER 2026
            </p>
            <span className="h-[1px] w-6 bg-gold/60" />
          </div>
        </div>

        {/* Center Botanical Wreath & Glossy Seal */}
        <button
          type="button"
          onClick={triggerOpenDoors}
          aria-label="Tap seal to enter Christmas Hall"
          className="luxury-btn group relative my-auto flex cursor-pointer items-center justify-center rounded-full focus:outline-none"
        >
          <SanctuaryChristmasWreath />
          <div className="absolute inset-0 flex items-center justify-center">
            <CenterWaxCrest />
          </div>
        </button>

        {/* Bottom Dark-Pine Pill Button & Scroll Prompt (Matches Video 00:01.000) */}
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={triggerOpenDoors}
            style={{ backgroundColor: '#a1061eff', color: '#FAF8F4' }}
            className="luxury-btn rounded-full border border-gold/70 px-7 py-2.5 text-[10px] font-bold uppercase tracking-[0.22em] shadow-[0_10px_24px_-6px_rgba(22,56,44,0.45)] hover:!bg-[#B91C1C] hover:border-gold sm:text-[11px]"
          >
            TAP SEAL OR SWIPE TO ENTER HALL
          </button>
          <span className="tracking-optical text-[9px] font-semibold uppercase text-pine/65">
            OR SCROLL GENTLY ↓
          </span>
        </div>
      </div>
    </div>
  );
}
