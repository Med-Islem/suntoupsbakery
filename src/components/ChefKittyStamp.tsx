import { useEffect, useState } from 'react';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
import { bakeryAudio } from '../utils/bakeryAudio';
import { loadSelectedHat, type HatId } from '../utils/stickerBook';

interface ChefKittyArtProps {
  size?: number;
  blink?: boolean;
  chaotic?: boolean;
  sleepy?: boolean;
  hat?: HatId;
  className?: string;
}

/**
 * Suntoup: a tiny light orange chef kitty wearing a puffy baker's hat on a rolling pin.
 * Tilts its hat crooked and widens its eyes during Chaotic mode!
 */
export function ChefKittyArt({
  size = 56,
  blink = true,
  chaotic = false,
  sleepy = false,
  hat = 'classic',
  className = '',
}: ChefKittyArtProps) {
  const isGoldenHat = hat === 'golden';
  const isCrown = hat === 'crown';
  const isNightcap = hat === 'nightcap';
  const isSleepy = (sleepy || isNightcap) && !chaotic;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      role="img"
      aria-label="Suntoup, a light orange chef kitty wearing a tiny puffy baker hat"
      className={className}
    >
      {/* Subtle ground shadow */}
      <ellipse cx="44" cy="79" rx="28" ry="5" fill="#4A2F27" opacity="0.12" />

      {/* Mini rolling pin underneath paws */}
      <g>
        <rect x="8" y="68" width="12" height="7" rx="3.5" fill="#D99A5B" stroke="#4A2F27" strokeWidth="2.8" />
        <rect x="68" y="68" width="12" height="7" rx="3.5" fill="#D99A5B" stroke="#4A2F27" strokeWidth="2.8" />
        <rect x="18" y="65" width="52" height="13" rx="5" fill="#E9C393" stroke="#4A2F27" strokeWidth="3" />
        <line x1="25" y1="69" x2="62" y2="69" stroke="#FFFBF2" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* Curled ginger tail peeking gently on right */}
      <path
        d="M66 64 C77 62 79 49 71 46 C67 45 66 50 69 52"
        stroke="#4A2F27"
        strokeWidth="6.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M66 64 C77 62 79 49 71 46 C67 45 66 50 69 52"
        stroke="#F3B77B"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Kitty ears */}
      <path
        d="M24 41 L20 22 Q20 19 24 21 L36 31 Z"
        fill="#F3B77B"
        stroke="#4A2F27"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M25 36 L24 26 L31 32 Z" fill="#F2B8A8" />

      <path
        d="M64 41 L68 22 Q68 19 64 21 L52 31 Z"
        fill="#F3B77B"
        stroke="#4A2F27"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M63 36 L64 26 L57 32 Z" fill="#F2B8A8" />

      {/* Plump light orange head & cozy loaf body */}
      <path
        d="M20 54 C20 35 30 28 44 28 C58 28 68 35 68 54 C68 65 62 69 44 69 C26 69 20 65 20 54 Z"
        fill="#F3B77B"
        stroke="#4A2F27"
        strokeWidth="3.2"
      />

      {/* Soft cream muzzle/cheek patch */}
      <ellipse cx="44" cy="57" rx="14" ry="8.5" fill="#FFFBF2" opacity="0.92" />

      {/* Subtle light-ginger tabby stripes on forehead */}
      <path d="M39 30 V35" stroke="#D98B4E" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M44 29 V36" stroke="#D98B4E" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M49 30 V35" stroke="#D98B4E" strokeWidth="2.6" strokeLinecap="round" />

      {/* Hat / crown / sleepy nightcap accessory nestled cleanly between ears */}
      <g className={chaotic ? 'animate-chaos-hat' : undefined} transform={chaotic ? 'rotate(-13 44 27)' : undefined}>
        {isNightcap ? (
          <g>
            {/* Drooping cozy plum-navy nightcap with stars & fluffy pom-pom */}
            <path
              d="M26 30 C27 14 44 8 56 14 C65 18 70 25 71 33 C66 30 62 28 58 30 Z"
              fill="#463866"
              stroke="#241932"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <circle cx="40" cy="19" r="1.7" fill="#E8C98F" />
            <circle cx="51" cy="17" r="1.4" fill="#E8C98F" />
            <circle cx="58" cy="23" r="1.3" fill="#DDD0EE" />
            {/* Folded soft cream brim */}
            <rect
              x="25"
              y="26"
              width="36"
              height="7"
              rx="3.5"
              fill="#EAE0D5"
              stroke="#241932"
              strokeWidth="2.5"
            />
            {/* Fluffy pom-pom dangling at tip */}
            <circle cx="71" cy="34" r="4.6" fill="#EAE0D5" stroke="#241932" strokeWidth="2.4" />
            <circle cx="69.5" cy="32.5" r="1.4" fill="#FFFBF2" opacity="0.8" />
          </g>
        ) : isCrown ? (
          <g>
            {/* Dainty Strawberry Crown */}
            <path
              d="M28 29 L29 14 L38 22 L44 10 L50 22 L59 14 L60 29 Z"
              fill="#E67A6F"
              stroke="#4A2F27"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <circle cx="44" cy="11" r="2.6" fill="#9EB37E" stroke="#4A2F27" strokeWidth="1.8" />
            <circle cx="38" cy="24" r="1.4" fill="#FFFBF2" />
            <circle cx="50" cy="24" r="1.4" fill="#FFFBF2" />
            <rect x="30" y="25" width="28" height="5.5" rx="2.75" fill="#F8E7C4" stroke="#4A2F27" strokeWidth="2.4" />
          </g>
        ) : (
          <g>
            <path
              d="M31 28 C26 24 27 16 34 15 C36 9 43 8 44 12 C45 8 52 9 54 15 C61 16 62 24 57 28 Z"
              fill={isGoldenHat ? '#F2C87B' : '#FFFBF2'}
              stroke="#4A2F27"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <rect
              x="33"
              y="25"
              width="22"
              height="6"
              rx="3"
              fill={isGoldenHat ? '#D99A5B' : chaotic ? '#F2B8A8' : '#F8E7C4'}
              stroke="#4A2F27"
              strokeWidth="2.6"
            />
            {isGoldenHat && (
              <path d="M40 16 L43 13 L46 16" stroke="#FFFBF2" strokeWidth="2" strokeLinecap="round" fill="none" />
            )}
          </g>
        )}
      </g>

      {/* Tiny cartoon sweat drop & spark when Suntoup panics in chaotic mode */}
      {chaotic && (
        <>
          <path
            d="M66 36 C69.5 41.5 69.5 44.5 66 44.5 C62.5 44.5 62.5 41.5 66 36 Z"
            fill="#C7D6B0"
            stroke="#4A2F27"
            strokeWidth="1.8"
          />
          <path d="M13 18 L17 24 M19 14 L20 21" stroke="#B85A43" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}

      {/* Rosy cheeks */}
      <ellipse cx="27" cy="54" rx="5.2" ry="3.2" fill="#F2B8A8" opacity="0.9" />
      <ellipse cx="61" cy="54" rx="5.2" ry="3.2" fill="#F2B8A8" opacity="0.9" />

      {/* Eyes (wide startled in chaotic mode, cozy closed in sleepy dark mode!) */}
      {chaotic ? (
        <>
          <circle cx="34" cy="48" r="5" fill="#FFFBF2" stroke="#4A2F27" strokeWidth="2.4" />
          <circle cx="34" cy="48" r="2" fill="#4A2F27" />
          <circle cx="54" cy="48" r="5" fill="#FFFBF2" stroke="#4A2F27" strokeWidth="2.4" />
          <circle cx="54" cy="48" r="2" fill="#4A2F27" />
        </>
      ) : isSleepy ? (
        <>
          <path d="M29.5 48.5 Q34 52 38.5 48.5" stroke="#4A2F27" strokeWidth="2.7" strokeLinecap="round" fill="none" />
          <path d="M49.5 48.5 Q54 52 58.5 48.5" stroke="#4A2F27" strokeWidth="2.7" strokeLinecap="round" fill="none" />
          {/* Tiny golden sleepy moon sticker beside hat */}
          <path
            d="M68 22 A8 8 0 1 0 72 34 A6 6 0 1 1 68 22 Z"
            fill="#F6DFAA"
            stroke="#4A2F27"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <g className={blink ? 'mascot-eye' : undefined}>
            <circle cx="34" cy="48" r="3.4" fill="#4A2F27" />
            <circle cx="32.9" cy="46.9" r="1.2" fill="#FFFBF2" />
          </g>
          <g className={blink ? 'mascot-eye' : undefined}>
            <circle cx="54" cy="48" r="3.4" fill="#4A2F27" />
            <circle cx="52.9" cy="46.9" r="1.2" fill="#FFFBF2" />
          </g>
        </>
      )}

      {/* Tiny pink nose + sweet w mouth (or tiny startled o mouth!) */}
      <path d="M42.2 53 L45.8 53 L44 55.2 Z" fill="#E68A7B" stroke="#4A2F27" strokeWidth="1.2" strokeLinejoin="round" />
      {chaotic ? (
        <ellipse cx="44" cy="59" rx="3.2" ry="3.6" fill="#4A2F27" />
      ) : (
        <path
          d="M39.5 57.5 Q42 60.5 44 57.5 Q46 60.5 48.5 57.5"
          fill="none"
          stroke="#4A2F27"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Tiny whiskers */}
      <g stroke="#4A2F27" strokeWidth="1.6" strokeLinecap="round" opacity="0.58">
        <line x1="20" y1="51" x2="14" y2="49.5" />
        <line x1="20" y1="54.5" x2="14" y2="55.5" />
        <line x1="68" y1="51" x2="74" y2="49.5" />
        <line x1="68" y1="54.5" x2="74" y2="55.5" />
      </g>

      {/* Tiny sunglasses hat-shop accessory */}
      {hat === 'sunglasses' && (
        <g>
          <rect x="26" y="42" width="14" height="10" rx="4" fill="#4A2F27" stroke="#4A2F27" strokeWidth="1.5" />
          <rect x="48" y="42" width="14" height="10" rx="4" fill="#4A2F27" stroke="#4A2F27" strokeWidth="1.5" />
          <line x1="40" y1="45" x2="48" y2="45" stroke="#4A2F27" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="29" y1="45" x2="34" y2="49" stroke="#FFFBF2" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
          <line x1="51" y1="45" x2="56" y2="49" stroke="#FFFBF2" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
        </g>
      )}

      {/* Tiny cute party bowtie accessory */}
      {hat === 'bowtie' && (
        <g>
          <path d="M44 63 L34 58 L34 68 Z" fill="#E68A7B" stroke="#4A2F27" strokeWidth="2" strokeLinejoin="round" />
          <path d="M44 63 L54 58 L54 68 Z" fill="#E68A7B" stroke="#4A2F27" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="44" cy="63" r="3" fill="#FFFBF2" stroke="#4A2F27" strokeWidth="1.8" />
        </g>
      )}

      {/* Little paws resting cleanly on the rolling pin */}
      <ellipse cx="32" cy="67" rx="5.5" ry="4" fill="#FFFBF2" stroke="#4A2F27" strokeWidth="2.6" />
      <ellipse cx="56" cy="67" rx="5.5" ry="4" fill="#FFFBF2" stroke="#4A2F27" strokeWidth="2.6" />
    </svg>
  );
}

/**
 * Cozy footer stamp featuring Suntoup the chef kitty and M&M rights.
 * Tapping Suntoup makes it wiggle and purr!
 */
export function ChefKittyStamp({
  chaotic = false,
  sleepy = false,
  hat,
}: {
  chaotic?: boolean;
  sleepy?: boolean;
  hat?: HatId;
}) {
  const { t, isDark, getPurrLines } = useAppPreferences();
  const [tapCount, setTapCount] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const resolvedHat = hat ?? loadSelectedHat();
  const isSleepy = (sleepy || isDark) && !chaotic;

  useEffect(() => {
    if (!showBubble) return;
    const timer = window.setTimeout(() => setShowBubble(false), 1800);
    return () => window.clearTimeout(timer);
  }, [showBubble, tapCount]);

  const handleTap = () => {
    setTapCount((c) => c + 1);
    setShowBubble(true);
    bakeryAudio.playPurr();
  };

  const lines = getPurrLines(chaotic, isSleepy);
  const bubbleText = lines[(tapCount - 1 + lines.length) % lines.length];

  return (
    <footer className="relative z-10 mt-8 flex flex-col items-center justify-center pb-2 text-center">
      <div
        className={`relative inline-flex items-center gap-3 rounded-full border-2 px-4 py-1.5 shadow-bakery-sm transition-colors duration-200 ${
          chaotic
            ? 'border-[#4A2F27]/40 bg-[#FFFBF2]/92 text-[#4A2F27] dark:border-[#C89D6C]/35 dark:bg-[#271C28]/92 dark:text-[#EAE0D5] -rotate-1'
            : 'border-[#4A2F27]/18 bg-[#FFFBF2]/85 text-[#4A2F27] dark:border-[#C89D6C]/22 dark:bg-[#211926]/90 dark:text-[#EAE0D5]'
        }`}
      >
        {/* Cute floating purr bubble */}
        {showBubble && (
          <div
            key={tapCount}
            role="status"
            aria-live="polite"
            className="animate-speech-pop pointer-events-none absolute -top-10 start-3 z-20 whitespace-nowrap rounded-xl border-2 border-[#4A2F27] bg-[#FFFBF2] px-3 py-1 font-display text-sm font-semibold text-[#4A2F27] dark:border-[#C89D6C]/70 dark:bg-[#2B2131] dark:text-[#EAE0D5] shadow-bakery-sm"
          >
            {bubbleText}
            <span
              className="absolute -bottom-[6px] start-5 h-2.5 w-2.5 rotate-45 border-e-2 border-b-2 border-[#4A2F27] bg-[#FFFBF2] dark:border-[#C89D6C]/70 dark:bg-[#2B2131]"
              aria-hidden="true"
            />
          </div>
        )}

        <button
          type="button"
          onClick={handleTap}
          aria-label="Tap Suntoup the chef kitty for a purr"
          title="Tap Suntoup!"
          className="relative cursor-pointer rounded-full p-0.5 transition-transform duration-150 hover:scale-110 focus-visible:outline-offset-2"
        >
          {isSleepy && (
            <span
              className="animate-sleepy-zzz pointer-events-none absolute -top-2 end-0 font-display text-xs font-bold text-[#DCBA87]"
              aria-hidden="true"
            >
              z
            </span>
          )}
          <div key={tapCount} className={tapCount > 0 ? (chaotic ? 'animate-chaos-spin' : 'animate-chosen-bounce') : ''}>
            <ChefKittyArt size={46} blink chaotic={chaotic} sleepy={isSleepy} hat={resolvedHat} />
          </div>
        </button>

        <div className="pe-1 text-start leading-snug">
          <p className="font-display text-base font-bold text-[#4A2F27] dark:text-[#EAE0D5]">
            © 2026 M&amp;M
          </p>
          <p className="text-base font-semibold text-[#6C4B40] dark:text-[#B8A49B]">
            {chaotic ? t.footerChaotic : isSleepy ? t.footerSleepy : t.footerCozy}
          </p>
        </div>
      </div>
    </footer>
  );
}
