import React, { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { Sparkles, ChevronDown } from 'lucide-react';
import CoverDoors from './components/CoverDoors';
import ChristmasStage, {
  STATION_Z_POSITIONS,
  GratefulHeartsCrestStop,
} from './components/ChristmasStage';
import CountdownCard from './components/CountdownCard';
import HolidayMoments from './components/HolidayMoments';
import GiftEnvelopes from './components/GiftEnvelopes';
import ShareStudio from './components/ShareStudio';
import SnowCanvas from './components/SnowCanvas';
import SleighFlight from './components/SleighFlight';
import AudioToggle, { soundEngine } from './components/AudioToggle';

const STATION_LABELS = [
  'Sanctuary Welcome',
  'Blessing & Countdown',
  'Christmas Day Plan',
  'Unwrap 3 Gifts',
  'Grateful Hearts',
  'Send a Card',
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function readUrlPersonalCard() {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const to = params.get('to');
  const from = params.get('from');
  const tone = params.get('tone') || 'heartfelt';
  if (to || from) {
    return {
      to: to || 'Dear Friend',
      from: from || '',
      tone,
    };
  }
  return null;
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [snowBurstKey, setSnowBurstKey] = useState(0);
  const [activeStation, setActiveStation] = useState(0);
  const [sharedCard, setSharedCard] = useState(readUrlPersonalCard);

  // Continuous 3D camera Z position [0 .. 6500] read at 60/120fps by ChristmasStage without React re-renders
  const cameraZRef = useRef(0);
  const targetZRef = useRef(0);
  const lastSnappedIdxRef = useRef(0);
  const snapTweenRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);

  const totalStations = STATION_Z_POSITIONS.length;
  const maxCameraZ = STATION_Z_POSITIONS[totalStations - 1];

  // Lock page scroll while double doors are closed
  useEffect(() => {
    document.body.style.overflow = doorsOpen ? '' : 'hidden';
    if (!doorsOpen) {
      window.scrollTo(0, 0);
      targetZRef.current = 0;
      cameraZRef.current = 0;
      lastSnappedIdxRef.current = 0;
      setActiveStation(0);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [doorsOpen]);

  // Smoothly glide to a specific 3D archway station [0..5]
  const glideToStation = useCallback(
    (idx) => {
      const clamped = Math.max(0, Math.min(totalStations - 1, idx));
      lastSnappedIdxRef.current = clamped;
      setActiveStation(clamped);

      const stepPx = window.innerHeight * 1.85;
      const targetScrollY = clamped * stepPx;

      if (snapTweenRef.current) {
        snapTweenRef.current.kill();
      }

      if (reducedMotion) {
        window.scrollTo(0, targetScrollY);
        targetZRef.current = STATION_Z_POSITIONS[clamped];
        cameraZRef.current = STATION_Z_POSITIONS[clamped];
        return;
      }

      isProgrammaticScrollRef.current = true;
      const proxy = { y: window.scrollY };
      snapTweenRef.current = gsap.to(proxy, {
        y: targetScrollY,
        duration: 1.15,
        ease: 'power2.inOut',
        onUpdate: () => {
          window.scrollTo(0, proxy.y);
          const maxScroll = Math.max(1, (totalStations - 1) * stepPx);
          targetZRef.current = (proxy.y / maxScroll) * maxCameraZ;
        },
        onComplete: () => {
          isProgrammaticScrollRef.current = false;
        },
      });
    },
    [totalStations, maxCameraZ, reducedMotion]
  );

  // Silky 120fps rAF camera Z interpolation + gentle trackpad flick station snapping
  useEffect(() => {
    if (!doorsOpen) return undefined;

    let rafId = 0;
    let snapTimer = null;

    const cancelProgrammaticOnUserInput = () => {
      if (snapTweenRef.current && isProgrammaticScrollRef.current) {
        snapTweenRef.current.kill();
        isProgrammaticScrollRef.current = false;
      }
    };

    const onScroll = () => {
      const stepPx = Math.max(1, window.innerHeight * 1.85);
      const maxScroll = (totalStations - 1) * stepPx;
      const clampedScroll = Math.max(0, Math.min(maxScroll, window.scrollY));
      targetZRef.current = (clampedScroll / maxScroll) * maxCameraZ;

      const nearest = Math.round(clampedScroll / stepPx);
      setActiveStation((prev) => (prev === nearest ? prev : nearest));

      if (isProgrammaticScrollRef.current) return;

      if (snapTimer) clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {
        const rawIdx = window.scrollY / Math.max(1, window.innerHeight * 1.85);
        const delta = rawIdx - lastSnappedIdxRef.current;

        let destIdx = Math.round(rawIdx);
        if (destIdx === lastSnappedIdxRef.current) {
          if (delta > 0.28) destIdx = Math.min(totalStations - 1, lastSnappedIdxRef.current + 1);
          else if (delta < -0.28) destIdx = Math.max(0, lastSnappedIdxRef.current - 1);
        }
        destIdx = Math.max(0, Math.min(totalStations - 1, destIdx));

        if (Math.abs(rawIdx - destIdx) > 0.02) {
          glideToStation(destIdx);
        } else {
          lastSnappedIdxRef.current = destIdx;
        }
      }, 280);
    };

    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        soundEngine.playSoftTick();
        glideToStation(lastSnappedIdxRef.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        soundEngine.playSoftTick();
        glideToStation(lastSnappedIdxRef.current - 1);
      }
    };

    let lastFrameTime = performance.now();
    const tickLerp = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      if (reducedMotion) {
        cameraZRef.current = targetZRef.current;
      } else {
        const alpha = 1 - Math.exp(-4.0 * dt);
        cameraZRef.current += (targetZRef.current - cameraZRef.current) * alpha;
      }
      rafId = window.requestAnimationFrame(tickLerp);
    };

    window.addEventListener('wheel', cancelProgrammaticOnUserInput, { passive: true });
    window.addEventListener('touchstart', cancelProgrammaticOnUserInput, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    rafId = window.requestAnimationFrame(tickLerp);

    return () => {
      if (snapTimer) clearTimeout(snapTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', cancelProgrammaticOnUserInput);
      window.removeEventListener('touchstart', cancelProgrammaticOnUserInput);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [doorsOpen, totalStations, maxCameraZ, glideToStation, reducedMotion]);

  const handleToggleAudio = useCallback(() => {
    setAudioEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const handleDoorsOpened = useCallback(() => {
    setDoorsOpen(true);
    setSnowBurstKey((k) => k + 1);
  }, []);

  const handleReplaySnow = useCallback(() => {
    setSnowBurstKey((k) => k + 1);
    soundEngine.playSleighChime();
  }, []);

  const handleReplayDoors = useCallback(() => {
    if (snapTweenRef.current) snapTweenRef.current.kill();
    soundEngine.playSoftTick();
    setDoorsOpen(false);
  }, []);

  const handleReplayDoorsWithCard = useCallback((customCard) => {
    if (snapTweenRef.current) snapTweenRef.current.kill();
    setSharedCard(customCard);
    soundEngine.playSoftTick();
    setDoorsOpen(false);
  }, []);

  const renderStationCard = useCallback(
    (idx) => {
      switch (idx) {
        case 1:
          return (
            <CountdownCard
              sharedCard={sharedCard}
              onJumpToShare={() => {
                soundEngine.playSoftTick();
                glideToStation(5);
              }}
            />
          );
        case 2:
          return <HolidayMoments />;
        case 3:
          return <GiftEnvelopes reducedMotion={reducedMotion} />;
        case 4:
          return <GratefulHeartsCrestStop reducedMotion={reducedMotion} />;
        case 5:
          return (
            <ShareStudio
              onReplayDoors={handleReplayDoors}
              onReplayDoorsWithCard={handleReplayDoorsWithCard}
            />
          );
        default:
          return null;
      }
    },
    [sharedCard, reducedMotion, glideToStation, handleReplayDoors, handleReplayDoorsWithCard]
  );

  return (
    <div className="relative bg-ivory text-pine">
      {/* Static GPU-Friendly Paper Texture */}
      <div className="cotton-paper-overlay" aria-hidden="true" />

      {/* Top-Left Circular Monogram Badge */}
      <button
        type="button"
        onClick={handleReplayDoors}
        title="Close & Replay Christmas Doors"
        className="luxury-btn btn-fixed-crimson fixed left-4 top-4 z-[70] flex h-10 w-10 items-center justify-center rounded-full pl-[0.06em] font-serif text-[11px] font-bold tracking-wider shadow-md sm:left-6 sm:top-6"
      >
        25·XII
      </button>

      {/* Top-Right Sleigh-Bell Audio Toggle */}
      <AudioToggle audioEnabled={audioEnabled} onToggle={handleToggleAudio} />

      {/* Ultra-Fast Pre-Baked Sprite Bokeh Snow & Golden Dust */}
      <SnowCanvas burstKey={snowBurstKey} reducedMotion={reducedMotion} />

      {/* Flying Reindeer & Santa Claus Sleigh Throwing Gifts From the Top */}
      <SleighFlight isActive={doorsOpen} reducedMotion={reducedMotion} />

      {/* 1. Entry Double Doors (Tap Seal OR Scroll/Swipe Gently to Part!) */}
      <CoverDoors
        isOpen={doorsOpen}
        onOpenComplete={handleDoorsOpened}
        sharedCard={sharedCard}
        reducedMotion={reducedMotion}
      />

      {/* 2. Fixed 120fps 3D Grand Christmas Hall Corridor & 6 Synchronized Archway Stops */}
      <ChristmasStage
        cameraZRef={cameraZRef}
        activeStation={activeStation}
        sharedCard={sharedCard}
        reducedMotion={reducedMotion}
        renderStationCard={renderStationCard}
      />

      {/* Right-Edge Minimal Archway Progress Dots */}
      {doorsOpen && (
        <nav
          aria-label="Christmas Hall Archways"
          className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 sm:right-5 sm:flex"
        >
          {STATION_LABELS.map((label, idx) => {
            const active = activeStation === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  soundEngine.playSoftTick();
                  glideToStation(idx);
                }}
                title={label}
                aria-label={`Go to ${label}`}
                className={`transition-all duration-300 ${
                  active
                    ? 'h-5 w-2 rounded-full bg-crimson shadow-sm'
                    : 'h-2 w-2 rounded-full bg-gold/55 hover:bg-pine'
                }`}
              />
            );
          })}
        </nav>
      )}

      {/* Bottom Subtle Next-Archway & Replay Snow Controls */}
      {doorsOpen && (
        <div className="fixed inset-x-0 bottom-3 z-40 flex items-center justify-center gap-3 pointer-events-none">
          {activeStation < totalStations - 1 && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playSoftTick();
                glideToStation(activeStation + 1);
              }}
              className="luxury-btn btn-fixed-pine pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] shadow-md"
            >
              <span>Next Archway</span>
              <ChevronDown size={13} className="text-gold" />
            </button>
          )}

          <button
            type="button"
            onClick={handleReplaySnow}
            className="luxury-btn btn-fixed-gold pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] shadow-md"
          >
            <Sparkles size={12} />
            <span>Snow</span>
          </button>
        </div>
      )}

      {/* Native Scroll Track Driving the Calm 3D Z-Aisle Camera Walk */}
      <div
        aria-hidden="true"
        style={{ height: `${(totalStations - 1) * 185 + 100}vh` }}
        className="pointer-events-none relative z-0 w-full"
      />
    </div>
  );
}
