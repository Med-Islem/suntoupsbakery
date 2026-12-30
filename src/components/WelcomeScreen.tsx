import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { DESSERTS, type DessertId, type QuizMode } from '../data/quizData';
import { bakeryAudio } from '../utils/bakeryAudio';
import { loadUnlockedStickers } from '../utils/stickerBook';
import { ChefKittyStamp } from './ChefKittyStamp';
import { DessertArt } from './DessertArt';
import { DisplayCaseModal } from './DisplayCaseModal';
import { SprinklesBackground } from './SprinklesBackground';

interface WelcomeScreenProps {
  mode: QuizMode;
  onModeChange: (mode: QuizMode) => void;
  onStart: () => void;
}

const MASCOT_ROTATION: DessertId[] = [1, 7, 3, 4, 12, 9];

export function WelcomeScreen({ mode, onModeChange, onStart }: WelcomeScreenProps) {
  const [mascotIndex, setMascotIndex] = useState(0);
  const [showStickers, setShowStickers] = useState(false);
  const [hasDodged, setHasDodged] = useState(false);
  const [isDodging, setIsDodging] = useState(false);
  const unlockedIds = loadUnlockedStickers();
  const mascotId = MASCOT_ROTATION[mascotIndex];
  const mascotDessert = DESSERTS[mascotId];
  const isChaotic = mode === 'chaotic';

  useEffect(() => {
    setHasDodged(false);
    setIsDodging(false);
  }, [mode]);

  const handleMascotTap = () => {
    setMascotIndex((prev) => (prev + 1) % MASCOT_ROTATION.length);
    bakeryAudio.playBounce();
  };

  const handleStartPointerEnter = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!isChaotic || hasDodged) return;
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setHasDodged(true);
    setIsDodging(true);
    bakeryAudio.playBounce();
  };

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center px-5 pt-16 pb-10 sm:py-10">
      <SprinklesBackground chaotic={isChaotic} />

      <main className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Soft glowing mascot stage */}
        <div className="relative mb-5 flex items-center justify-center">
          <div
            className="animate-soft-glow absolute h-48 w-48 sm:h-56 sm:w-56 rounded-full"
            style={{ backgroundColor: mascotDessert.glowColor, filter: 'blur(26px)' }}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={handleMascotTap}
            className="group relative cursor-pointer rounded-full p-2 focus-visible:outline-offset-4"
            aria-label={`Meet ${mascotDessert.name}. Click to say hi to another dessert mascot.`}
            title={isChaotic ? 'Hover to flip me upside down!' : 'Tap to meet another dessert!'}
          >
            <div className="animate-mascot-breathe">
              <DessertArt
                key={mascotId}
                id={mascotId}
                size={210}
                blink
                className={`h-44 w-44 sm:h-52 sm:w-52 drop-shadow-[0_10px_14px_rgba(74,47,39,0.16)] transition-transform duration-300 ${
                  isChaotic
                    ? 'rotate-6 group-hover:rotate-180 group-active:scale-95'
                    : 'group-hover:scale-105 group-active:scale-95'
                }`}
              />
            </div>
          </button>
        </div>

        {/* Cute crooked caution tape banner in Chaotic mode */}
        {isChaotic && (
          <div className="chaos-tape animate-speech-pop mb-3 -rotate-2 rounded-full px-4 py-1">
            <span className="font-display text-sm sm:text-base font-bold tracking-wide text-[#4A2F27]">
              ★ CHAOTIC KITCHEN ACTIVE ★
            </span>
          </div>
        )}

        {/* Title */}
        <h1
          className={`font-display text-[clamp(2.4rem,7vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-[#4A2F27] transition-transform duration-300 ${
            isChaotic ? '-rotate-1' : ''
          }`}
        >
          Which Dessert Are You?
        </h1>

        {/* Friendly short intro */}
        <p className="mt-4 max-w-md text-[17px] sm:text-lg font-semibold leading-relaxed text-[#6C4B40]">
          {isChaotic
            ? 'Fifteen extra-silly, slightly unhinged questions involving ducks, raccoons, and singing toasters.'
            : 'A silly, cozy 15-question personality quiz to find out which sweet treat matches your whole vibe.'}
        </p>

        {/* Quiet unboxed metadata */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-base font-semibold text-[#6C4B40]/90">
          <span>15 quick questions</span>
          <span aria-hidden="true">·</span>
          <span>12 desserts</span>
          <span aria-hidden="true">·</span>
          <span>About 3 minutes</span>
        </div>

        {/* Mode toggle: Cozy vs Chaotic */}
        <div
          className="mt-7 inline-flex items-center gap-1 rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] p-1 shadow-bakery-sm"
          role="group"
          aria-label="Quiz mode"
        >
          <button
            type="button"
            onClick={() => {
              onModeChange('cozy');
              bakeryAudio.playPop();
            }}
            aria-pressed={!isChaotic}
            className={`cursor-pointer rounded-full px-5 py-2 font-display text-base font-semibold transition-all duration-150 whitespace-nowrap ${
              !isChaotic
                ? 'bg-[#FFFBF2] text-[#4A2F27] shadow-bakery-sm'
                : 'text-[#6C4B40] hover:text-[#4A2F27]'
            }`}
          >
            Cozy mode
          </button>
          <button
            type="button"
            onClick={() => {
              onModeChange('chaotic');
              bakeryAudio.playPop();
            }}
            aria-pressed={isChaotic}
            className={`cursor-pointer rounded-full px-5 py-2 font-display text-base font-semibold transition-all duration-150 whitespace-nowrap ${
              isChaotic
                ? 'bg-[#F2B8A8] text-[#4A2F27] shadow-bakery-sm'
                : 'text-[#6C4B40] hover:text-[#4A2F27]'
            }`}
          >
            Chaotic mode
          </button>
        </div>

        {/* Primary CTA (playfully dodges once on desktop hover in Chaotic mode!) */}
        <div className="relative mt-6 flex flex-col items-center">
          <button
            type="button"
            onPointerEnter={handleStartPointerEnter}
            onClick={() => {
              bakeryAudio.playPop();
              onStart();
            }}
            style={
              isChaotic && isDodging
                ? { transform: 'translateX(30px) rotate(4deg)' }
                : isChaotic
                  ? { transform: 'rotate(-1.5deg)' }
                  : undefined
            }
            className={`jelly-btn shadow-bakery-press cursor-pointer rounded-full border-[3px] border-[#4A2F27] px-9 py-4 font-display text-xl sm:text-2xl font-semibold text-[#4A2F27] whitespace-nowrap transition-transform duration-200 ${
              isChaotic ? 'bg-[#E99A7D] hover:bg-[#EEAA90]' : 'bg-[#D99A5B] hover:bg-[#E0A467]'
            }`}
          >
            {isChaotic ? 'Unleash the oven!' : 'Bake my personality!'}
          </button>

          {isChaotic && isDodging && (
            <span
              role="status"
              aria-live="polite"
              className="animate-speech-pop mt-2.5 rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-3 py-0.5 font-display text-sm font-bold text-[#4A2F27] shadow-bakery-sm"
            >
              oops, missed me! okay click now
            </span>
          )}
        </div>

        {/* Returning visitor sticker book shortcut */}
        {unlockedIds.length > 0 && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                setShowStickers(true);
                bakeryAudio.playPop();
              }}
              className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A2F27]/45 bg-[#FFFBF2] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:border-[#4A2F27] hover:bg-[#C7D6B0] tabular-nums"
            >
              <BookOpen className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span>Sticker book ({unlockedIds.length}/12)</span>
            </button>
          </div>
        )}

        {/* Gentle interaction hint */}
        <p className="mt-5 text-base font-medium text-[#6C4B40]/85">
          {isChaotic
            ? `Hover the ${mascotDessert.name.toLowerCase()} to flip it upside down.`
            : `Psst: tap the ${mascotDessert.name.toLowerCase()} to meet more friends.`}
        </p>

        <ChefKittyStamp chaotic={isChaotic} />
      </main>

      {showStickers && (
        <DisplayCaseModal
          currentDessertId={unlockedIds[unlockedIds.length - 1] ?? 1}
          unlockedIds={unlockedIds}
          initialTab="stickers"
          onClose={() => setShowStickers(false)}
        />
      )}
    </div>
  );
}
