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
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center px-4 pt-16 pb-7 sm:px-5 sm:py-10">
      <SprinklesBackground chaotic={isChaotic} dark={isDark} />

      <main className="animate-screen-enter relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Soft glowing mascot stage (sleepy moonlit glow & floating Zzz in dark mode!) */}
        <div className="relative mb-2 sm:mb-3 flex items-center justify-center">
          <div
            className="animate-soft-glow absolute h-40 w-40 sm:h-48 sm:w-48 rounded-full"
            style={{
              backgroundColor: isDark ? 'rgba(143, 162, 196, 0.16)' : mascotDessert.glowColor,
              filter: 'blur(26px)',
            }}
            aria-hidden="true"
          />

          {isSleepy && (
            <div className="pointer-events-none absolute -top-1 end-1 sm:end-0 z-20 flex flex-col items-center" aria-hidden="true">
              <span
                className="animate-sleepy-zzz font-display text-2xl sm:text-3xl font-bold text-[#B8A88D] drop-shadow-[0_2px_6px_rgba(3,6,14,0.65)]"
                style={{ ['--zdelay' as string]: '0s' }}
              >
                Z
              </span>
              <span
                className="animate-sleepy-zzz -mt-4 ms-6 font-display text-lg sm:text-xl font-bold text-[#94A0B8] drop-shadow-[0_2px_6px_rgba(3,6,14,0.65)]"
                style={{ ['--zdelay' as string]: '0.9s' }}
              >
                z
              </span>
              <span
                className="animate-sleepy-zzz -mt-3 ms-2 font-display text-sm font-bold text-[#887EA3] drop-shadow-[0_2px_6px_rgba(3,6,14,0.65)]"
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
                className={`h-36 w-36 sm:h-46 sm:w-46 drop-shadow-[0_10px_14px_rgba(74,47,39,0.16)] dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)] transition-transform duration-300 ${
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
            <span className="font-display text-sm sm:text-base font-bold tracking-wide text-[#4A2F27] dark:text-[#D8DCE6]">
              {t.chaoticBanner}
            </span>
          </div>
        )}

        {/* Challenge link banner when opened via ?from=<slug> */}
        {localizedChallenger && (
          <div className="animate-speech-pop mb-4 flex max-w-md items-center gap-3 rounded-3xl border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] px-4 py-2.5 text-start shadow-bakery-sm dark:border-[#556788] dark:bg-[#131926]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full dark:bg-[#232B3D] dark:ring-1 dark:ring-[#556788]/60">
              <DessertArt id={localizedChallenger.id} size={46} sleepy={isSleepy} className="h-10 w-10 shrink-0 dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)]" />
            </div>
            <p className="font-display text-sm sm:text-base font-bold leading-snug text-[#4A2F27] dark:text-[#D8DCE6]">
              {t.challengerLine(localizedChallenger.name)}
            </p>
          </div>
        )}

        {/* Title */}
        <h1
          className={`font-display text-[clamp(2.15rem,6.6vw,3.55rem)] font-bold leading-[1.08] tracking-tight text-[#4A2F27] dark:text-[#D8DCE6] transition-transform duration-300 ${
            isChaotic ? '-rotate-1' : ''
          }`}
        >
          {t.heroTitle}
        </h1>

        {/* Engaging concise intro */}
        <p className="mt-2.5 max-w-md text-[15.5px] sm:text-[17px] font-semibold leading-snug text-[#6C4B40] dark:text-[#94A0B8]">
          {isChaotic ? t.heroIntroChaotic : isSleepy ? t.heroIntroSleepy : t.heroIntroCozy}
        </p>

        {/* Quiet unboxed metadata */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-semibold text-[#6C4B40]/80 dark:text-[#94A0B8]/80">
          <span>{t.metaQuestions}</span>
          <span aria-hidden="true">·</span>
          <span>{t.metaDesserts}</span>
          <span aria-hidden="true">·</span>
          <span>{t.metaDuration}</span>
        </div>

        {/* Mode toggle: Cozy vs Chaotic */}
        <div
          className="mt-5 inline-flex items-center gap-1 rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] p-1 shadow-bakery-sm dark:border-[#364461] dark:bg-[#131926]"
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
                ? 'bg-[#FFFBF2] text-[#4A2F27] shadow-bakery-sm dark:bg-[#3A4D6F] dark:text-[#E8ECF5]'
                : 'text-[#6C4B40] hover:text-[#4A2F27] dark:text-[#94A0B8] dark:hover:text-[#D8DCE6]'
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
                ? 'bg-[#F2B8A8] text-[#4A2F27] shadow-bakery-sm dark:bg-[#4A3248] dark:text-[#E6D6E3]'
                : 'text-[#6C4B40] hover:text-[#4A2F27] dark:text-[#94A0B8] dark:hover:text-[#D8DCE6]'
            }`}
          >
            {t.chaoticMode}
          </button>
        </div>

        {/* Primary CTA (playfully dodges once on desktop hover in Chaotic mode!) */}
        <div className="relative mt-4 sm:mt-5 flex flex-col items-center">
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
            className={`jelly-btn shadow-bakery-press cursor-pointer rounded-full border-[3px] border-[#4A2F27] px-10 py-3.5 sm:px-11 sm:py-4 font-display text-xl sm:text-2xl font-bold text-[#4A2F27] dark:border-[#0B0F1A] whitespace-nowrap transition-transform duration-200 ${
              isChaotic
                ? 'bg-[#E99A7D] hover:bg-[#EEAA90] dark:bg-[#4A3248] dark:hover:bg-[#573B55] dark:text-[#E6D6E3]'
                : 'bg-[#D99A5B] hover:bg-[#E0A467] dark:bg-[#3A4D6F] dark:hover:bg-[#465C82] dark:text-[#E8ECF5]'
            }`}
          >
            {isChaotic ? t.ctaChaotic : t.ctaCozy}
          </button>

          {isChaotic && isDodging && (
            <span
              role="status"
              aria-live="polite"
              className="animate-speech-pop mt-2 rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] px-3 py-0.5 font-display text-sm font-bold text-[#4A2F27] shadow-bakery-sm dark:border-[#556788] dark:bg-[#1A2233] dark:text-[#D8DCE6]"
            >
              {t.dodgeHint}
            </span>
          )}
        </div>

        {/* Quiet secondary shortcuts so the primary CTA stays clearly dominant */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              setShowFortune(true);
              bakeryAudio.playPop();
            }}
            className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#4A2F27]/28 bg-[#FFFBF2]/75 px-3.5 py-1.5 text-sm font-semibold text-[#6C4B40] hover:border-[#4A2F27]/60 hover:bg-[#F8E7C4] hover:text-[#4A2F27] dark:border-[#364461] dark:bg-[#131926]/75 dark:text-[#94A0B8] dark:hover:border-[#556788] dark:hover:bg-[#1A2233] dark:hover:text-[#D8DCE6]"
          >
            <Sparkles className="h-3.5 w-3.5 stroke-[2.2] text-[#9B5E2A]/85 dark:text-[#B8A88D]" aria-hidden="true" />
            <span>{t.crackCookie}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowMiniGame(true);
              bakeryAudio.playPop();
            }}
            className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#4A2F27]/28 bg-[#FFFBF2]/75 px-3.5 py-1.5 text-sm font-semibold text-[#6C4B40] hover:border-[#4A2F27]/60 hover:bg-[#F8E7C4] hover:text-[#4A2F27] dark:border-[#364461] dark:bg-[#131926]/75 dark:text-[#94A0B8] dark:hover:border-[#556788] dark:hover:bg-[#1A2233] dark:hover:text-[#D8DCE6]"
          >
            <Cookie className="h-3.5 w-3.5 stroke-[2.2] text-[#6C4B40]/85 dark:text-[#B8A88D]" aria-hidden="true" />
            <span>{t.bakeTreatBtn}</span>
          </button>

          {unlockedIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setShowStickers(true);
                bakeryAudio.playPop();
              }}
              className="jelly-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#4A2F27]/28 bg-[#FFFBF2]/75 px-3.5 py-1.5 text-sm font-semibold text-[#6C4B40] hover:border-[#4A2F27]/60 hover:bg-[#DCE7CB] hover:text-[#4A2F27] dark:border-[#364461] dark:bg-[#131926]/75 dark:text-[#94A0B8] dark:hover:border-[#496F66] dark:hover:bg-[#233531] dark:hover:text-[#CFE1DB] tabular-nums"
            >
              <BookOpen className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
              <span>{t.stickerBook(regularCount)}</span>
            </button>
          )}
        </div>

        {/* Gentle interaction hint */}
        <p className="mt-3.5 text-xs sm:text-sm font-medium text-[#6C4B40]/75 dark:text-[#94A0B8]/75">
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
