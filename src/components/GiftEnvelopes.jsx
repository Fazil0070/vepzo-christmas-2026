import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { RotateCcw, Gift } from 'lucide-react';
import { GIFT_TAG_ENVELOPES } from '../data/christmasCopy';
import { soundEngine } from './AudioToggle';

function CompactGiftEnvelope({ item, forceOpenTrigger, reducedMotion }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  const cardRef = useRef(null);
  const vRibbonRef = useRef(null);
  const hRibbonRef = useRef(null);
  const bowRef = useRef(null);
  const animCtxRef = useRef(null);

  useEffect(() => {
    return () => {
      if (animCtxRef.current) animCtxRef.current.revert();
    };
  }, []);

  useEffect(() => {
    if (forceOpenTrigger > 0 && !isOpen) {
      setIsOpen(true);
    }
  }, [forceOpenTrigger, isOpen]);

  const handlePopEnvelope = (e) => {
    if (isOpen || isBusy) return;
    setIsBusy(true);
    soundEngine.playSleighChime();

    if (!reducedMotion && e) {
      confetti({
        particleCount: 28,
        spread: 54,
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

    if (reducedMotion) {
      setIsOpen(true);
      setIsBusy(false);
      return;
    }

    if (animCtxRef.current) animCtxRef.current.revert();

    animCtxRef.current = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsOpen(true);
          setIsBusy(false);
        },
      });

      tl.to(bowRef.current, { scale: 1.24, duration: 0.14, ease: 'power2.out' })
        .to(bowRef.current, { scale: 0, opacity: 0, duration: 0.18, ease: 'back.in(1.7)' })
        .to(hRibbonRef.current, { scaleX: 0, duration: 0.22, ease: 'power3.inOut' }, '-=0.1')
        .to(vRibbonRef.current, { scaleY: 0, duration: 0.22, ease: 'power3.inOut' }, '-=0.22');
    }, cardRef);
  };

  const handleRetie = (e) => {
    e.stopPropagation();
    soundEngine.playSoftTick();
    setIsOpen(false);
    if (animCtxRef.current) animCtxRef.current.revert();
  };

  return (
    <div ref={cardRef} className="envelope-perspective h-[228px] w-full">
      <div className={`envelope-flip relative h-full w-full ${isOpen ? 'is-open' : ''}`}>
        {/* FRONT: Ribbon-Tied Porcelain Gift Envelope */}
        <button
          type="button"
          onClick={handlePopEnvelope}
          aria-label={`Unwrap ${item.frontTitle}`}
          className="envelope-face group absolute inset-0 flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-gold/45 bg-porcelain p-4 text-left shadow-sm transition-transform hover:-translate-y-0.5"
        >
          <span
            ref={vRibbonRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-4 -translate-x-1/2 border-x border-gold/50 bg-crimson"
          />
          <span
            ref={hRibbonRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[36%] z-10 h-4 -translate-y-1/2 border-y border-gold/50 bg-crimson"
          />
          <span
            ref={bowRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[36%] z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform group-hover:scale-110"
          >
            <svg viewBox="0 0 72 72" className="h-full w-full drop-shadow">
              <path d="M33 38 L23 58 L30 55 L35 42 Z" fill="#8E1313" />
              <path d="M39 38 L49 58 L42 55 L37 42 Z" fill="#8E1313" />
              <path
                d="M34 36 C18 20, 10 30, 17 40 C23 46, 30 40, 34 36 Z"
                fill="#B91C1C"
                stroke="#C89B3C"
                strokeWidth="1.2"
              />
              <path
                d="M38 36 C54 20, 62 30, 55 40 C49 46, 42 40, 38 36 Z"
                fill="#B91C1C"
                stroke="#C89B3C"
                strokeWidth="1.2"
              />
              <circle cx="36" cy="36" r="5.5" fill="#C89B3C" />
            </svg>
          </span>

          <div className="relative z-0 flex w-full items-center justify-between">
            <span className="rounded bg-ivory px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-gold">
              {item.label}
            </span>
          </div>

          <div className="relative z-30 mt-auto w-full rounded-lg border border-gold/35 bg-ivory/95 px-3.5 py-2.5 text-center">
            <h3 className="font-serif text-base font-semibold leading-tight text-pine">
              {item.frontTitle}
            </h3>
            <span className="mt-1 inline-block text-[9px] font-bold uppercase tracking-[0.18em] text-crimson">
              Tap to Unwrap →
            </span>
          </div>
        </button>

        {/* BACK: Revealed Bonus Wish */}
        <div className="envelope-face envelope-back absolute inset-0 flex h-full w-full flex-col justify-between rounded-xl border border-gold/45 bg-ivory p-5 text-center">
          <span className="pl-[0.18em] text-[9px] font-bold uppercase tracking-[0.18em] text-gold">
            ✦ {item.label} ✦
          </span>

          <div className="my-auto py-1">
            <p className="font-serif text-base font-semibold italic leading-snug text-pine">
              {item.wishTitle}
            </p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-pine/80">{item.wishBody}</p>
          </div>

          <button
            type="button"
            onClick={handleRetie}
            className="luxury-btn btn-fixed-crimson mx-auto inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] shadow-sm"
          >
            <RotateCcw size={10} />
            <span>Tie Ribbon</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GiftEnvelopes({ reducedMotion }) {
  const [unwrapAllCount, setUnwrapAllCount] = useState(0);

  const handleUnwrapAll = () => {
    setUnwrapAllCount((c) => c + 1);
    soundEngine.playDoorOpenBell();
    if (!reducedMotion) {
      confetti({
        particleCount: 44,
        spread: 76,
        startVelocity: 24,
        origin: { x: 0.5, y: 0.52 },
        colors: ['#C89B3C', '#B91C1C', '#FAF8F4', '#16382C'],
        disableForReducedMotion: true,
      });
    }
  };

  return (
    <div className="sanctuary-card mx-auto flex h-[520px] w-full max-w-[600px] flex-col justify-between rounded-2xl px-5 py-6 text-center sm:h-[505px] sm:px-8 sm:py-7">
      <div>
        <p className="tracking-optical text-[10px] font-bold uppercase text-gold">
          UNDER THE CHRISTMAS TREE · THREE GIFTS
        </p>

        <h2 className="mt-1 px-2 font-script text-4xl leading-[1.16] text-pine sm:text-5xl">
          Unwrap Your Holiday Gifts
        </h2>
      </div>

      <div className="my-auto grid grid-cols-3 gap-2.5 sm:gap-4">
        {GIFT_TAG_ENVELOPES.map((item) => (
          <CompactGiftEnvelope
            key={item.id}
            item={item}
            forceOpenTrigger={unwrapAllCount}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>

      <div>
        <button
          type="button"
          onClick={handleUnwrapAll}
          className="luxury-btn btn-fixed-crimson inline-flex items-center gap-2 rounded-full px-6 py-2 text-[10px] font-bold uppercase tracking-[0.22em] shadow-md"
        >
          <Gift size={12} />
          <span>UNWRAP ALL 3 GIFTS</span>
        </button>
      </div>
    </div>
  );
}
