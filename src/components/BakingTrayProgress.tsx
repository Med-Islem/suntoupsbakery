import { useState } from 'react';
import { bakeryAudio } from '../utils/bakeryAudio';

interface BakingTrayProgressProps {
  total: number;
  filled: number;
}

/**
 * Progress bar shaped like a baking tray filling with cute squishy chocolate chip cookies.
 */
export function BakingTrayProgress({ total, filled }: BakingTrayProgressProps) {
  const [squishCounts, setSquishCounts] = useState<Record<number, number>>({});

  const handleCookieSquish = (idx: number) => {
    setSquishCounts((prev) => ({
      ...prev,
      [idx]: (prev[idx] ?? 0) + 1,
    }));
    bakeryAudio.playPop();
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
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="font-display text-base font-semibold text-[#4A2F27]">
          Baking tray
        </span>
        <span className="text-base font-bold text-[#6C4B40] tabular-nums">
          {filled} of {total}
        </span>
      </div>

      {/* Metal baking tray rim */}
      <div className="relative rounded-2xl bg-[#D8C1A1] border-[3px] border-[#4A2F27] p-2 shadow-bakery-sm">
        {/* Subtle parchment sheet inside */}
        <div className="grid grid-cols-5 sm:grid-cols-15 gap-1.5 rounded-xl bg-[#FFFBF2] border-2 border-[#C8B08E] px-2 py-2.5 place-items-center">
          {Array.from({ length: total }).map((_, idx) => {
            const hasCookie = idx < filled;
            const isNewest = idx === filled - 1;
            const squishKey = squishCounts[idx] ?? 0;

            return (
              <div
                key={idx}
                className="relative flex h-7 w-7 sm:h-6 sm:w-6 items-center justify-center rounded-full border-2 border-dashed border-[#D6BE9C]"
              >
                {hasCookie && (
                  <button
                    type="button"
                    onClick={() => handleCookieSquish(idx)}
                    aria-label={`Squish cookie ${idx + 1}`}
                    className="flex h-7 w-7 sm:h-6 sm:w-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-offset-2"
                  >
                    <svg
                      key={squishKey}
                      viewBox="0 0 28 28"
                      className={`h-6 w-6 sm:h-5.5 sm:w-5.5 transition-transform hover:scale-110 ${
                        squishKey > 0
                          ? 'animate-chosen-bounce'
                          : isNewest
                            ? 'animate-cookie-drop'
                            : ''
                      }`}
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="14" cy="14" r="11.5" fill="#D99A5B" stroke="#4A2F27" strokeWidth="2.4" />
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
