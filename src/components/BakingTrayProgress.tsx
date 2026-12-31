import { useState } from 'react';
import { bakeryAudio } from '../utils/bakeryAudio';

interface BakingTrayProgressProps {
  total: number;
  filled: number;
  chaotic?: boolean;
}

const CHAOTIC_TILTS = [-14, 11, -7, 16, -12, 9, -15, 13, -8, 15, -10, 12, -16, 8, -11];

/**
 * Compact single-row baking tray progress bar filling with squishy cookies.
 * Slightly tilted and extra-bouncy in Chaotic mode!
 */
export function BakingTrayProgress({ total, filled, chaotic = false }: BakingTrayProgressProps) {
  const [squishCounts, setSquishCounts] = useState<Record<number, number>>({});

  const handleCookieSquish = (idx: number) => {
    setSquishCounts((prev) => ({
      ...prev,
      [idx]: (prev[idx] ?? 0) + 1,
    }));
    if (chaotic) {
      bakeryAudio.playBounce();
    } else {
      bakeryAudio.playPop();
    }
  };

  return (
    <div
      className="w-full"
      role="progressbar"
      aria-valuenow={filled}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-label={`${filled} of ${total} questions answered`}
    >
      <div className="mb-1 flex items-center justify-between px-1">
        <span className={`font-display text-sm sm:text-base font-semibold text-[#4A2F27] ${chaotic ? '-rotate-1' : ''}`}>
          {chaotic ? 'Chaotic baking tray!' : 'Baking tray'}
        </span>
        <span className="text-sm sm:text-base font-bold text-[#6C4B40] tabular-nums">
          {filled} of {total}
        </span>
      </div>

      {/* Metal baking tray rim (single compact row even on mobile so answers stay on screen) */}
      <div
        className={`relative rounded-2xl border-[2.5px] sm:border-[3px] border-[#4A2F27] p-1 sm:p-1.5 shadow-bakery-sm transition-transform duration-300 ${
          chaotic ? 'bg-[#E3B59B] -rotate-[0.5deg]' : 'bg-[#D8C1A1]'
        }`}
      >
        <div
          className={`grid grid-cols-[repeat(16,minmax(0,1fr))] gap-0.5 sm:gap-1 rounded-xl border-2 px-1 py-1.5 sm:px-2 sm:py-2 place-items-center ${
            chaotic ? 'bg-[#FFF7EA] border-[#C89477]' : 'bg-[#FFFBF2] border-[#C8B08E]'
          }`}
        >
          {Array.from({ length: total }).map((_, idx) => {
            const hasCookie = idx < filled;
            const isNewest = idx === filled - 1;
            const squishKey = squishCounts[idx] ?? 0;
            const tiltDeg = chaotic ? CHAOTIC_TILTS[idx % CHAOTIC_TILTS.length] : 0;

            return (
              <div
                key={idx}
                className={`relative flex h-4 w-4 sm:h-5.5 sm:w-5.5 items-center justify-center rounded-full border border-dashed sm:border-2 ${
                  chaotic ? 'border-[#D6A58C]' : 'border-[#D6BE9C]'
                }`}
              >
                {hasCookie && (
                  <button
                    type="button"
                    onClick={() => handleCookieSquish(idx)}
                    aria-label={`Squish cookie ${idx + 1}`}
                    style={chaotic ? { transform: `rotate(${tiltDeg}deg)` } : undefined}
                    className="flex h-4 w-4 sm:h-5.5 sm:w-5.5 cursor-pointer items-center justify-center rounded-full focus-visible:outline-offset-2"
                  >
                    <svg
                      key={squishKey}
                      viewBox="0 0 28 28"
                      className={`h-3.5 w-3.5 sm:h-5 sm:w-5 transition-transform hover:scale-115 ${
                        squishKey > 0
                          ? chaotic
                            ? 'animate-chaos-spin'
                            : 'animate-chosen-bounce'
                          : isNewest
                            ? 'animate-cookie-drop'
                            : ''
                      }`}
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="14"
                        cy="14"
                        r="11.5"
                        fill={chaotic && idx % 3 === 0 ? '#E69F7B' : '#D99A5B'}
                        stroke="#4A2F27"
                        strokeWidth="2.4"
                      />
                      <circle cx="10" cy="10.5" r="1.9" fill="#4A2F27" />
                      <circle cx="17.5" cy="10" r="1.7" fill="#4A2F27" />
                      <circle cx="14" cy="16.5" r="2" fill="#4A2F27" />
                      <circle cx="9.5" cy="17.5" r="1.4" fill="#4A2F27" />
                    </svg>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
