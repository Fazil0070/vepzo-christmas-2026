import React, { useState } from 'react';
import { Check, Copy, Link2, RotateCcw } from 'lucide-react';
import { SHARE_CARD_TONES } from '../data/christmasCopy';
import { soundEngine } from './AudioToggle';

export default function ShareStudio({ onReplayDoorsWithCard, onReplayDoors }) {
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');
  const [toneId, setToneId] = useState('heartfelt');
  const [copiedState, setCopiedState] = useState(null);

  const tone = SHARE_CARD_TONES[toneId] || SHARE_CARD_TONES.heartfelt;
  const cleanTo = recipient.trim() || 'Clara';
  const cleanFrom = sender.trim() || 'Julian';

  const triggerCopied = (mode) => {
    setCopiedState(mode);
    soundEngine.playSoftTick();
    setTimeout(() => {
      setCopiedState((prev) => (prev === mode ? null : prev));
    }, 2200);
  };

  const handleCopyText = async () => {
    const fullWish = `${tone.salutation(cleanTo)}\n\n${tone.message(
      cleanTo
    )}\n\n${tone.closing}\n${cleanFrom}`;
    try {
      await navigator.clipboard.writeText(fullWish);
      triggerCopied('text');
    } catch {
      triggerCopied('text');
    }
  };

  const handleCopyLink = async () => {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set('to', cleanTo);
    url.searchParams.set('from', cleanFrom);
    url.searchParams.set('tone', toneId);
    try {
      await navigator.clipboard.writeText(url.toString());
      triggerCopied('link');
    } catch {
      triggerCopied('link');
    }
  };

  return (
    <div className="sanctuary-card mx-auto flex h-[520px] w-full max-w-[600px] flex-col justify-between rounded-3xl px-6 py-6 text-center sm:h-[505px] sm:px-10 sm:py-7">
      <div>
        <p className="tracking-optical text-[9.5px] font-bold uppercase text-gold">
          SHARE SEASON’S GREETINGS · DECEMBER 25
        </p>

        <h2 className="mt-1 px-2 font-script text-4xl leading-[1.16] text-pine sm:text-5xl">
          Send a Christmas Card
        </h2>
      </div>

      {/* Clean Aligned Form Inputs */}
      <div className="grid grid-cols-2 gap-4 text-left">
        <div>
          <label
            htmlFor="share-to"
            className="block text-[9.5px] font-bold uppercase tracking-[0.2em] text-pine/65"
          >
            To (Recipient)
          </label>
          <input
            id="share-to"
            type="text"
            maxLength={38}
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Clara"
            className="mt-1 w-full border-b border-gold/55 bg-transparent pb-1 font-serif text-base text-pine placeholder:text-pine/35 focus:border-pine focus:outline-none sm:text-lg"
          />
        </div>

        <div>
          <label
            htmlFor="share-from"
            className="block text-[9.5px] font-bold uppercase tracking-[0.2em] text-pine/65"
          >
            From (Your Name)
          </label>
          <input
            id="share-from"
            type="text"
            maxLength={38}
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="Julian"
            className="mt-1 w-full border-b border-gold/55 bg-transparent pb-1 font-serif text-base text-pine placeholder:text-pine/35 focus:border-pine focus:outline-none sm:text-lg"
          />
        </div>
      </div>

      {/* Tone Pills & Preview */}
      <div>
        <div className="flex items-center justify-center gap-2">
          {Object.values(SHARE_CARD_TONES).map((item) => {
            const active = toneId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setToneId(item.id);
                  soundEngine.playSoftTick();
                }}
                className={`luxury-btn rounded-full px-4 py-1 text-[11px] font-semibold ${
                  active ? 'btn-fixed-crimson shadow-sm' : 'btn-fixed-muted'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-xl border border-gold/30 bg-ivory/80 px-4 py-2.5 text-center">
          <p className="font-serif text-sm italic text-crimson">
            {tone.salutation(cleanTo)}
          </p>
          <p className="mt-0.5 line-clamp-2 font-serif text-xs leading-relaxed text-pine/85 sm:text-sm">
            {tone.message(cleanTo)}
          </p>
        </div>
      </div>

      {/* Actions & Sign-off */}
      <div>
        <div className="flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="luxury-btn btn-fixed-crimson inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] shadow-md"
          >
            {copiedState === 'link' ? <Check size={12} /> : <Link2 size={12} />}
            <span>{copiedState === 'link' ? 'PERSONAL LINK COPIED' : 'COPY PERSONAL LINK'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            className="luxury-btn btn-fixed-pine inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] shadow-md"
          >
            {copiedState === 'text' ? <Check size={12} /> : <Copy size={12} />}
            <span>{copiedState === 'text' ? 'WISH COPIED' : 'COPY TEXT'}</span>
          </button>
        </div>

        <div className="mt-3 flex items-center justify-center">
          <button
            type="button"
            onClick={() =>
              recipient.trim() || sender.trim()
                ? onReplayDoorsWithCard({ to: cleanTo, from: cleanFrom, tone: toneId })
                : onReplayDoors()
            }
            className="luxury-btn btn-fixed-gold inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[10px] font-bold shadow-sm"
          >
            <RotateCcw size={11} />
            <span>Close &amp; Replay Christmas Doors</span>
          </button>
        </div>
      </div>
    </div>
  );
}
