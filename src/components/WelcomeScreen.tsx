import { useEffect, useState } from 'react';
import { BookOpen, Cookie, Sparkles } from 'lucide-react';
import { type Dessert, type DessertId, type QuizMode } from '../data/quizData';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
import { bakeryAudio } from '../utils/bakeryAudio';
import { countRegularUnlocked, loadUnlockedStickers, type HatId } from '../utils/stickerBook';
import { BakeTreatModal } from './BakeTreatModal';
import { ChefKittyStamp } from './ChefKittyStamp';
import { DessertArt } from './DessertArt';
import { DisplayCaseModal } from './DisplayCaseModal';
import { FortuneCookieModal } from './FortuneCookieModal';
import { SprinklesBackground } from './SprinklesBackground';

interface WelcomeScreenProps {
  mode: QuizMode;
  challengerDessert?: Dessert | null;
  selectedHat: HatId;
  onHatChange: (hat: HatId) => void;
  onModeChange: (mode: QuizMode) => void;
  onStart: () => void;
}

const MASCOT_ROTATION: DessertId[] = [1, 7, 13, 3, 14, 4, 15, 12, 16, 9];

export function WelcomeScreen({
  mode,
  challengerDessert = null,
  selectedHat,
  onHatChange,
  onModeChange,
  onStart,
}: WelcomeScreenProps) {
  const { isDark, t, getDessert } = useAppPreferences();
  const [mascotIndex, setMascotIndex] = useState(0);
  const [showStickers, setShowStickers] = useState(false);
  const [showFortune, setShowFortune] = useState(false);
  const [showMiniGame, setShowMiniGame] = useState(false);
  const [hasDodged, setHasDodged] = useState(false);
  const [isDodging, setIsDodging] = useState(false);
  const unlockedIds = loadUnlockedStickers();
  const regularCount = countRegularUnlocked(unlockedIds);
  const mascotId = MASCOT_ROTATION[mascotIndex];
  const mascotDessert = getDessert(mascotId);
  const localizedChallenger = challengerDessert ? getDessert(challengerDessert.id) : null;
  const isChaotic = mode === 'chaotic';
  const isSleepy = isDark && !isChaotic;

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
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center px-5 pt-20 pb-10 sm:py-12">
      <SprinklesBackground chaotic={isChaotic} dark={isDark} />

      <main className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Soft glowing mascot stage (sleepy moonlit glow & floating Zzz in dark mode!) */}
        <div className="relative mb-5 flex items-center justify-center">
          <div
            className="animate-soft-glow absolute h-48 w-48 sm:h-56 sm:w-56 rounded-full"
            style={{
              backgroundColor: isDark ? 'rgba(220, 186, 135, 0.22)' : mascotDessert.glowColor,
              filter: 'blur(26px)',
            }}
            aria-hidden="true"
          />

          {isSleepy && (
            <div className="pointer-events-none absolute -top-1 end-1 sm:end-0 z-20 flex flex-col items-center" aria-hidden="true">
              <span
                className="animate-sleepy-zzz font-display text-2xl sm:text-3xl font-bold text-[#DCBA87] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                style={{ ['--zdelay' as string]: '0s' }}
              >
                Z
              </span>
              <span
                className="animate-sleepy-zzz -mt-4 ms-6 font-display text-lg sm:text-xl font-bold text-[#C4AECE] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                style={{ ['--zdelay' as string]: '0.9s' }}
              >
                z
              </span>
              <span
                className="animate-sleepy-zzz -mt-3 ms-2 font-display text-sm font-bold text-[#BE8980] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                style={{ ['--zdelay' as string]: '1.8s' }}
              >
                z
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleMascotTap}
            className="group relative cursor-pointer rounded-full p-2 focus-visible:outline-offset-4"
            aria-label={mascotDessert.name}
            title={mascotDessert.name}
          >
            <div className="animate-mascot-breathe">
              <DessertArt
                key={mascotId}
                id={mascotId}
                size={210}
                blink
                sleepy={isSleepy}
                label={mascotDessert.altText}
                className={`h-44 w-44 sm:h-52 sm:w-52 drop-shadow-[0_10px_14px_rgba(74,47,39,0.16)] dark:drop-shadow-[0_14px_20px_rgba(10,6,14,0.55)] transition-transform duration-300 ${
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
              {t.chaoticBanner}
            </span>
          </div>
        )}

        {/* Challenge link banner when opened via ?from=<slug> */}
        {localizedChallenger && (
          <div className="animate-speech-pop mb-4 flex max-w-md items-center gap-3 rounded-3xl border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] px-4 py-2.5 text-start shadow-bakery-sm dark:border-[#C89D6C]/45 dark:bg-[#241D2A]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full dark:bg-[#E4D3BE]">
              <DessertArt id={localizedChallenger.id} size={46} sleepy={isSleepy} className="h-10 w-10 shrink-0" />
            </div>
            <p className="font-display text-sm sm:text-base font-bold leading-snug text-[#4A2F27] dark:text-[#EAE0D5]">
              {t.challengerLine(localizedChallenger.name)}
            </p>
          </div>
        )}

        {/* Title */}
        <h1
          className={`font-display text-[clamp(2.35rem,7vw,3.8rem)] font-bold leading-[1.1] tracking-tight text-[#4A2F27] dark:text-[#EAE0D5] transition-transform duration-300 ${
            isChaotic ? '-rotate-1' : ''
          }`}
        >
          {t.heroTitle}
        </h1>

        {/* Friendly short intro */}
        <p className="mt-4 max-w-md text-[17px] sm:text-lg font-semibold leading-relaxed text-[#6C4B40] dark:text-[#B8A49B]">
          {isChaotic ? t.heroIntroChaotic : isSleepy ? t.heroIntroSleepy : t.heroIntroCozy}
        </p>

        {/* Quiet unboxed metadata */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-base font-semibold text-[#6C4B40]/90 dark:text-[#B8A49B]/90">
          <span>{t.metaQuestions}</span>
          <span aria-hidden="true">·</span>
          <span>{t.metaDesserts}</span>
          <span aria-hidden="true">·</span>
          <span>{t.metaDuration}</span>
        </div>

        {/* Mode toggle: Cozy vs Chaotic */}
        <div
          className="mt-7 inline-flex items-center gap-1 rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] p-1 shadow-bakery-sm dark:border-[#C89D6C]/45 dark:bg-[#211926]"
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
                ? 'bg-[#FFFBF2] text-[#4A2F27] shadow-bakery-sm dark:bg-[#B87A48] dark:text-[#1A110E]'
                : 'text-[#6C4B40] hover:text-[#4A2F27] dark:text-[#B8A49B] dark:hover:text-[#EAE0D5]'
            }`}
          >
            {t.cozyMode}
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
                ? 'bg-[#F2B8A8] text-[#4A2F27] shadow-bakery-sm dark:bg-[#9E655E] dark:text-[#FAF0E8]'
                : 'text-[#6C4B40] hover:text-[#4A2F27] dark:text-[#B8A49B] dark:hover:text-[#EAE0D5]'
            }`}
          >
            {t.chaoticMode}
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
            className={`jelly-btn shadow-bakery-press cursor-pointer rounded-full border-[3px] border-[#4A2F27] px-9 py-4 font-display text-xl sm:text-2xl font-semibold text-[#4A2F27] dark:border-[#24160F] whitespace-nowrap transition-transform duration-200 ${
              isChaotic
                ? 'bg-[#E99A7D] hover:bg-[#EEAA90] dark:bg-[#9E655E] dark:hover:bg-[#AC736B] dark:text-[#FAF0E8]'
                : 'bg-[#D99A5B] hover:bg-[#E0A467] dark:bg-[#B87A48] dark:hover:bg-[#C68856] dark:text-[#1A110E]'
            }`}
          >
            {isChaotic ? t.ctaChaotic : t.ctaCozy}
          </button>

          {isChaotic && isDodging && (
            <span
              role="status"
              aria-live="polite"
              className="animate-speech-pop mt-2.5 rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-3 py-0.5 font-display text-sm font-bold text-[#4A2F27] shadow-bakery-sm dark:border-[#C89D6C]/50 dark:bg-[#2B2131] dark:text-[#EAE0D5]"
            >
              {t.dodgeHint}
            </span>
          )}
        </div>

        {/* Daily fortune cookie & returning sticker book shortcuts */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setShowFortune(true);
              bakeryAudio.playPop();
            }}
            className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A2F27] bg-[#F8E7C4] px-4 py-1.5 font-display text-base font-bold text-[#4A2F27] hover:bg-[#FBF0D9] dark:border-[#C89D6C]/45 dark:bg-[#241D2A] dark:text-[#EAE0D5] dark:hover:bg-[#322739] shadow-bakery-sm"
          >
            <Sparkles className="h-4 w-4 stroke-[2.5] text-[#9B5E2A] dark:text-[#DCBA87]" aria-hidden="true" />
            <span>{t.crackCookie}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowMiniGame(true);
              bakeryAudio.playPop();
            }}
            className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A2F27] bg-[#E8BA7E]/85 px-4 py-1.5 font-display text-base font-bold text-[#4A2F27] hover:bg-[#E8BA7E] dark:border-[#D5AF78]/55 dark:bg-[#3B2E26] dark:text-[#FAF0E4] dark:hover:bg-[#4A3A2F] shadow-bakery-sm"
          >
            <Cookie className="h-4 w-4 stroke-[2.5] text-[#6C4B40] dark:text-[#DCBA87]" aria-hidden="true" />
            <span>{t.bakeTreatBtn}</span>
          </button>

          {unlockedIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setShowStickers(true);
                bakeryAudio.playPop();
              }}
              className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A2F27]/45 bg-[#FFFBF2] px-4 py-1.5 text-base font-bold text-[#4A2F27] hover:border-[#4A2F27] hover:bg-[#C7D6B0] dark:border-[#C89D6C]/35 dark:bg-[#211926] dark:text-[#EAE0D5] dark:hover:border-[#6E845C] dark:hover:bg-[#293829] tabular-nums"
            >
              <BookOpen className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              <span>{t.stickerBook(regularCount)}</span>
            </button>
          )}
        </div>

        {/* Gentle interaction hint */}
        <p className="mt-5 text-base font-medium text-[#6C4B40]/85 dark:text-[#B8A49B]/90">
          {isChaotic
            ? t.mascotHintChaotic(mascotDessert.name)
            : isSleepy
              ? t.mascotHintSleepy(mascotDessert.name)
              : t.mascotHintCozy(mascotDessert.name)}
        </p>

        <ChefKittyStamp chaotic={isChaotic} sleepy={isSleepy} hat={selectedHat} />
      </main>

      {showStickers && (
        <DisplayCaseModal
          currentDessertId={unlockedIds[unlockedIds.length - 1] ?? 1}
          unlockedIds={unlockedIds}
          initialTab="stickers"
          selectedHat={selectedHat}
          onHatChange={onHatChange}
          onClose={() => setShowStickers(false)}
        />
      )}

      {showFortune && <FortuneCookieModal onClose={() => setShowFortune(false)} />}

      {showMiniGame && <BakeTreatModal onClose={() => setShowMiniGame(false)} />}
    </div>
  );
}
