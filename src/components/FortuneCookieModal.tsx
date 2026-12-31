import { useEffect, useState } from 'react';
import { RefreshCw, Sparkles, X } from 'lucide-react';
import { FORTUNE_COOKIES } from '../data/bakeryExtras';
import { bakeryAudio } from '../utils/bakeryAudio';

interface FortuneCookieModalProps {
  onClose: () => void;
}

function getDailyFortuneIndex(): number {
  const now = new Date();
  const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  return seed % FORTUNE_COOKIES.length;
}

export function FortuneCookieModal({ onClose }: FortuneCookieModalProps) {
  const [cracked, setCracked] = useState(false);
  const [fortuneIdx, setFortuneIdx] = useState<number>(() => getDailyFortuneIndex());
  const [isExtra, setIsExtra] = useState(false);
  const [popKey, setPopKey] = useState(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleCrack = () => {
    setCracked(true);
    setPopKey((k) => k + 1);
    bakeryAudio.playCrunch();
  };

  const handleExtra = () => {
    let next = Math.floor(Math.random() * FORTUNE_COOKIES.length);
    if (next === fortuneIdx) {
      next = (next + 1) % FORTUNE_COOKIES.length;
    }
    setFortuneIdx(next);
    setIsExtra(true);
    setCracked(true);
    setPopKey((k) => k + 1);
    bakeryAudio.playSprinkle();
  };

  const luckyNums = [
    ((fortuneIdx * 7 + 3) % 30) + 1,
    ((fortuneIdx * 11 + 14) % 45) + 12,
    ((fortuneIdx * 5 + 29) % 50) + 20,
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2F27]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fortune-cookie-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="animate-card-pop relative w-full max-w-md rounded-[2rem] border-[3.5px] border-[#4A2F27] bg-[#FFF6E9] p-6 sm:p-7 text-center shadow-bakery">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fortune cookie"
          className="jelly-btn absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] text-[#4A2F27] hover:bg-[#F2B8A8]"
        >
          <X className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
        </button>

        <p className="font-display text-sm font-bold uppercase tracking-wider text-[#9B5E2A]">
          {isExtra ? 'Bonus Bakery Treat' : 'Daily Bakery Treat'}
        </p>
        <h2 id="fortune-cookie-title" className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#4A2F27]">
          Fortune Cookie
        </h2>

        {/* Interactive animated fortune cookie SVG */}
        <div className="my-5 flex flex-col items-center justify-center">
          <button
            type="button"
            onClick={cracked ? handleExtra : handleCrack}
            className="group relative cursor-pointer rounded-full p-2 focus-visible:outline-offset-4"
            aria-label={cracked ? 'Crack another fortune cookie' : 'Tap to crack open today’s fortune cookie'}
          >
            <svg
              key={popKey}
              width="196"
              height="128"
              viewBox="0 0 196 128"
              fill="none"
              className={cracked ? 'animate-chosen-bounce h-28 w-44 sm:h-32 sm:w-48' : 'animate-mascot-breathe h-28 w-44 sm:h-32 sm:w-48'}
              aria-hidden="true"
            >
              <ellipse cx="98" cy="112" rx="68" ry="10" fill="#4A2F27" opacity="0.12" />

              {!cracked ? (
                /* Whole golden fortune cookie */
                <g>
                  <path
                    d="M28 76 C28 32 72 18 98 20 C124 18 168 32 168 76 C168 96 146 106 126 98 C110 92 106 72 98 70 C90 72 86 92 70 98 C50 106 28 96 28 76 Z"
                    fill="#E3A864"
                    stroke="#4A2F27"
                    strokeWidth="4.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M62 72 C74 52 122 52 134 72"
                    stroke="#B87638"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path d="M52 44 C66 34 86 30 102 31" stroke="#FFFBF2" strokeWidth="4" strokeLinecap="round" opacity="0.58" />
                  <circle cx="80" cy="64" r="3.4" fill="#4A2F27" />
                  <circle cx="116" cy="64" r="3.4" fill="#4A2F27" />
                  <ellipse cx="70" cy="70" rx="5.5" ry="3.2" fill="#F2B8A8" opacity="0.88" />
                  <ellipse cx="126" cy="70" rx="5.5" ry="3.2" fill="#F2B8A8" opacity="0.88" />
                  <path d="M93 66 Q98 71 103 66" stroke="#4A2F27" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                </g>
              ) : (
                /* Cracked open cookie halves with paper slip */
                <g>
                  {/* Paper fortune slip peeking out center */}
                  <rect
                    x="56"
                    y="16"
                    width="84"
                    height="56"
                    rx="6"
                    fill="#FFFBF2"
                    stroke="#4A2F27"
                    strokeWidth="3"
                    transform="rotate(-4 98 44)"
                  />
                  <line x1="70" y1="36" x2="124" y2="33" stroke="#E68A7B" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
                  <line x1="74" y1="48" x2="120" y2="45" stroke="#D99A5B" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />

                  {/* Left half */}
                  <g transform="rotate(-20 56 80)">
                    <path
                      d="M18 82 C18 46 56 38 78 58 C88 68 82 94 64 102 C44 108 18 100 18 82 Z"
                      fill="#E3A864"
                      stroke="#4A2F27"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                    <path d="M36 58 Q50 50 64 56" stroke="#FFFBF2" strokeWidth="3.2" strokeLinecap="round" opacity="0.55" />
                  </g>

                  {/* Right half */}
                  <g transform="rotate(20 140 80)">
                    <path
                      d="M178 82 C178 46 140 38 118 58 C108 68 114 94 132 102 C152 108 178 100 178 82 Z"
                      fill="#E3A864"
                      stroke="#4A2F27"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                    <path d="M132 56 Q146 50 160 58" stroke="#FFFBF2" strokeWidth="3.2" strokeLinecap="round" opacity="0.55" />
                  </g>

                  {/* Sparkle crumbs */}
                  <circle cx="96" cy="100" r="3.2" fill="#F2C87B" stroke="#4A2F27" strokeWidth="1.6" />
                  <circle cx="110" cy="106" r="2.6" fill="#E3A864" stroke="#4A2F27" strokeWidth="1.4" />
                  <circle cx="84" cy="107" r="2.2" fill="#F2B8A8" stroke="#4A2F27" strokeWidth="1.4" />
                </g>
              )}
            </svg>
          </button>

          {!cracked ? (
            <button
              type="button"
              onClick={handleCrack}
              className="jelly-btn shadow-bakery-press mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full border-[3px] border-[#4A2F27] bg-[#D99A5B] px-7 py-3 font-display text-lg font-bold text-[#4A2F27] hover:bg-[#E0A467]"
            >
              <Sparkles className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              <span>Crack it open!</span>
            </button>
          ) : (
            <div
              key={popKey}
              role="status"
              aria-live="polite"
              className="animate-speech-pop mt-2 w-full rounded-2xl border-[2.5px] border-dashed border-[#E68A7B] bg-[#FFFBF2] px-5 py-4 shadow-bakery-sm"
            >
              <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-[#4A2F27]">
                “{FORTUNE_COOKIES[fortuneIdx]}”
              </p>
              <p className="mt-2.5 text-sm font-bold text-[#9B5E2A] tabular-nums">
                Lucky crumbs: {luckyNums.join(' · ')}
              </p>
            </div>
          )}
        </div>

        {cracked && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleExtra}
              className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] px-5 py-2 font-display text-base font-bold text-[#4A2F27] hover:bg-[#FBF0D9] shadow-bakery-sm"
            >
              <RefreshCw className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span>Extra cookie</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="jelly-btn cursor-pointer rounded-full border-[2.5px] border-[#4A2F27] bg-[#C7D6B0] px-5 py-2 font-display text-base font-bold text-[#4A2F27] hover:bg-[#D5E1C2] shadow-bakery-sm"
            >
              Sweet, thanks!
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
