import React from 'react';
import { HOLIDAY_MOMENTS } from '../data/christmasCopy';

const EXTRA_LOCATIONS = [
  'Fireside Parlour',
  'Under the Fir Tree',
  'Candlelit Dining Hall',
  'Hearthside Lounge',
];

export default function HolidayMoments() {
  return (
    <div className="sanctuary-card mx-auto flex h-[520px] w-full max-w-[600px] flex-col justify-between rounded-2xl px-6 py-6 text-center sm:h-[505px] sm:px-10 sm:py-7">
      <div>
        <p className="tracking-optical text-[10px] font-bold uppercase text-gold">
          DECEMBER 25TH · FESTIVE CELEBRATION
        </p>

        <h2 className="mt-1 px-2 font-script text-4xl leading-[1.16] text-pine sm:text-5xl">
          The Christmas Day Plan
        </h2>
      </div>

      {/* Clean Sanctuary Schedule Rows */}
      <div className="my-auto divide-y divide-gold/25 border-y border-gold/30 text-left">
        {HOLIDAY_MOMENTS.map((moment, idx) => (
          <div
            key={moment.id}
            className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="w-[70px] shrink-0 rounded bg-pine py-1 text-center text-[9px] font-bold tracking-[0.12em] text-ivory">
                {moment.time}
              </span>
              <div className="min-w-0">
                <h3 className="font-serif text-[15px] font-semibold leading-tight text-pine sm:text-base">
                  {moment.title}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-pine/65">
                  {moment.description}
                </p>
              </div>
            </div>

            <span className="pl-[82px] font-serif text-[11px] italic text-gold sm:shrink-0 sm:pl-0 sm:text-right sm:text-xs sm:text-pine/70">
              {EXTRA_LOCATIONS[idx] || 'Winter Hall'}
            </span>
          </div>
        ))}
      </div>

      <p className="mx-auto max-w-md font-serif text-xs italic leading-relaxed text-pine/70 sm:text-sm">
        Sanctuary Note: Cozy woolens, second helpings of dessert, and unhurried laughter are warmly
        encouraged.
      </p>
    </div>
  );
}
