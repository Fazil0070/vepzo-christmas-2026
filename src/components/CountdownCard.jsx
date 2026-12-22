import React, { useState, useEffect } from 'react';
import { BLESSING_MODES, SHARE_CARD_TONES } from '../data/christmasCopy';
import { soundEngine } from './AudioToggle';

function computeChristmasCountdown() {
  const now = new Date();
  const year = now.getFullYear();
  let target = new Date(year, 11, 25, 0, 0, 0, 0);

  const isChristmasDay = now.getMonth() === 11 && now.getDate() === 25;
  if (isChristmasDay) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isChristmasDay: true };
  }

  if (now > target) {
    target = new Date(year + 1, 11, 25, 0, 0, 0, 0);
  }

  const diff = Math.max(0, target.getTime() - now.getTime());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isChristmasDay: false,
  };
}

export default function CountdownCard({ sharedCard, onJumpToShare }) {
  const [mode, setMode] = useState('classic');
  const [timeLeft, setTimeLeft] = useState(computeChristmasCountdown);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeChristmasCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeBlessing = BLESSING_MODES[mode] || BLESSING_MODES.classic;
  const personalTone =
    sharedCard && (SHARE_CARD_TONES[sharedCard.tone] || SHARE_CARD_TONES.heartfelt);
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="sanctuary-card mx-auto flex h-[520px] w-full max-w-[600px] flex-col justify-between rounded-2xl px-6 py-6 text-center sm:h-[505px] sm:px-10 sm:py-7">
      <div>
        <p className="tracking-optical text-[10px] font-bold uppercase text-gold">
          IN WARMTH &amp; WONDER
        </p>

        <h2 className="mt-1 px-2 font-script text-4xl leading-[1.16] text-pine sm:text-5xl">
          Wishing You Joy &amp; Cheer
        </h2>

        {/* Personalized Shared Note OR Balanced Two-Column Holiday Tradition Header */}
        {sharedCard && personalTone ? (
          <div className="mt-3 rounded-xl border border-gold/40 bg-ivory/85 px-4 py-3 text-center">
            <p className="font-serif text-base italic text-crimson">
              {personalTone.salutation(sharedCard.to)}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-pine/85">
              {personalTone.message(sharedCard.to)}
            </p>
            <p className="mt-1 font-serif text-xs italic text-pine">
              {personalTone.closing}{' '}
              <span className="font-semibold not-italic">{sharedCard.from || 'A Friend'}</span>
            </p>
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-2 divide-x divide-gold/35 border-y border-gold/25 py-2.5">
            <div className="flex flex-col items-center justify-center px-3">
              <p className="pl-[0.18em] text-[10px] font-bold uppercase tracking-[0.18em] text-pine sm:text-[11px]">
                CHRISTMAS EVE
              </p>
              <p className="mt-0.5 font-serif text-xs italic text-pine/75 sm:text-sm">
                Candlelight &amp; Velvet Ribbons
              </p>
            </div>
            <div className="flex flex-col items-center justify-center px-3">
              <p className="pl-[0.18em] text-[10px] font-bold uppercase tracking-[0.18em] text-pine sm:text-[11px]">
                CHRISTMAS DAY
              </p>
              <p className="mt-0.5 font-serif text-xs italic text-pine/75 sm:text-sm">
                Wrapped Gifts &amp; Hearth Feast
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Tone Pill Switch & Verse Quote */}
      <div>
        <div className="flex justify-center">
          <div className="inline-flex gap-1.5 rounded-full border border-gold/50 bg-ivory p-1">
            {Object.values(BLESSING_MODES).map((opt) => {
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setMode(opt.id);
                    soundEngine.playSoftTick();
                  }}
                  className={`luxury-btn rounded-full px-4 py-1 text-[11px] font-semibold ${
                    active ? 'btn-fixed-crimson shadow-sm' : 'btn-fixed-muted'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mx-auto mt-3 max-w-md font-serif text-sm italic leading-relaxed text-pine/85 sm:text-base">
          “{activeBlessing.verse}”
        </p>
      </div>

      {/* Crisp Hairline Live Countdown & CTA */}
      <div>
        <div className="mx-auto grid max-w-sm grid-cols-4 divide-x divide-gold/35 border-y border-gold/30 py-2.5">
          {[
            { label: 'DAYS', value: pad(timeLeft.days) },
            { label: 'HOURS', value: pad(timeLeft.hours) },
            { label: 'MIN', value: pad(timeLeft.minutes) },
            { label: 'SEC', value: pad(timeLeft.seconds) },
          ].map((unit) => (
            <div key={unit.label} className="flex flex-col items-center justify-center px-1.5">
              <span className="font-serif text-2xl font-semibold leading-none tabular-nums text-pine sm:text-3xl">
                {unit.value}
              </span>
              <span className="mt-1 pl-[0.2em] text-[8.5px] font-bold uppercase tracking-[0.2em] text-gold">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={onJumpToShare}
            className="luxury-btn btn-fixed-crimson rounded-full px-6 py-2 text-[10px] font-bold uppercase tracking-[0.22em] shadow-md"
          >
            ✦ PERSONALIZE &amp; SEND THIS CARD
          </button>
        </div>
      </div>
    </div>
  );
}
