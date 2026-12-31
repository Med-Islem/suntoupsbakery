import { useState } from 'react';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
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
  const { t, isDark } = useAppPreferences();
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
      aria-label={t.ofTotal(filled, total)}
    >
      <div className="mb-1 flex items-center justify-between px-1">
        <span className={`font-display text-sm sm:text-base font-semibold text-[#4A2F27] dark:text-[#D8DCE6] ${chaotic ? '-rotate-1' : ''}`}>
          {chaotic ? t.chaoticBakingTray : t.bakingTray}
        </span>
        <span className="text-sm sm:text-base font-bold text-[#6C4B40] dark:text-[#94A0B8] tabular-nums">
          {t.ofTotal(filled, total)}
        </span>
      </div>

      {/* Metal baking tray rim (single compact row even on mobile so answers stay on screen) */}
      <div
        className={`relative rounded-2xl border-[2.5px] sm:border-[3px] border-[#4A2F27] p-1 sm:p-1.5 shadow-bakery-sm transition-transform duration-300 dark:border-[#556788] ${
          chaotic ? 'bg-[#E3B59B] dark:bg-[#2B2030] -rotate-[0.5deg]' : 'bg-[#D8C1A1] dark:bg-[#1A2233]'
        }`}
      >
        <div
          className={`grid grid-cols-[repeat(16,minmax(0,1fr))] gap-0.5 sm:gap-1 rounded-xl border-2 px-1 py-1.5 sm:px-2 sm:py-2 place-items-center ${
            chaotic
              ? 'bg-[#FFF7EA] border-[#C89477] dark:bg-[#16121C] dark:border-[#5C445D]'
              : 'bg-[#FFFBF2] border-[#C8B08E] dark:bg-[#0E1320] dark:border-[#2E3A54]'
          }`}
        >
          {Array.from({ length: total }).map((_, idx) => {
            const hasCookie = idx < filled;
            const isNewest = idx === filled - 1;
            const squishKey = squishCounts[idx] ?? 0;
            const tiltDeg = chaotic ? CHAOTIC_TILTS[idx % CHAOTIC_TILTS.length] : 0;
            const isNightStarCookie = isDark && idx % 4 === 3;
            const cookieFill = isDark
              ? isNightStarCookie
                ? chaotic
                  ? '#8B6B8A'
                  : '#8FA2C4'
                : chaotic && idx % 3 === 0
                  ? '#9B7888'
                  : '#A69278'
              : chaotic && idx % 3 === 0
                ? '#E69F7B'
                : '#D99A5B';
            const cookieStroke = isDark ? '#141A29' : '#4A2F27';
            const chipFill = isDark ? (chaotic ? '#241A2B' : '#1E2538') : '#4A2F27';

            return (
              <div
                key={idx}
                className={`relative flex h-4 w-4 sm:h-5.5 sm:w-5.5 items-center justify-center rounded-full border border-dashed sm:border-2 ${
                  chaotic
                    ? 'border-[#D6A58C] dark:border-[#5C445D]/70'
                    : 'border-[#D6BE9C] dark:border-[#2E3A54]'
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
                        fill={cookieFill}
                        stroke={cookieStroke}
                        strokeWidth="2.4"
                      />
                      {isNightStarCookie ? (
                        <>
                          <path
                            d="M14 7.2 L15.9 12.1 L20.8 14 L15.9 15.9 L14 20.8 L12.1 15.9 L7.2 14 L12.1 12.1 Z"
                            fill={chaotic ? '#B8A88D' : '#E8DFC8'}
                            stroke={cookieStroke}
                            strokeWidth="1.2"
                            strokeLinejoin="round"
                          />
                        </>
                      ) : (
                        <>
                          <circle cx="10" cy="10.5" r="1.9" fill={chipFill} />
                          <circle cx="17.5" cy="10" r="1.7" fill={chipFill} />
                          <circle cx="14" cy="16.5" r="2" fill={chipFill} />
                          <circle cx="9.5" cy="17.5" r="1.4" fill={chipFill} />
                          {isDark && (
                            <circle cx="10.2" cy="7.2" r="1.1" fill="#E8DFC8" opacity="0.55" />
                          )}
                        </>
                      )}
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
