import { useCallback, useEffect, useRef, useState } from 'react';
import { Award, Flame, RotateCcw, Sparkles, X } from 'lucide-react';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
import { bakeryAudio } from '../utils/bakeryAudio';
import {
  recordMiniGameBake,
  type BonusToppingId,
  type MiniGameProgress,
} from '../utils/stickerBook';
import { ChefKittyArt } from './ChefKittyStamp';
import { ToppingArt } from './PairingArt';

interface BakeTreatModalProps {
  onClose: () => void;
  onUnlockChange?: (progress: MiniGameProgress, newlyUnlocked: BonusToppingId[]) => void;
}

type GamePhase = 'intro' | 'stir' | 'sprinkle' | 'oven' | 'done';
type BakeOutcome = 'golden' | 'early' | 'late';

interface DroppedSprinkle {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
}

const TOTAL_GAME_MS = 10000;
const STIR_GOAL = 6;
const SPRINKLE_GOAL = 5;
const SWEET_MIN = 52;
const SWEET_MAX = 76;
const SPRINKLE_COLORS = ['#F2B8A8', '#C7D6B0', '#E8BA7E', '#F8E7C4', '#9EB37E', '#DCBA87'];

export function BakeTreatModal({ onClose, onUnlockChange }: BakeTreatModalProps) {
  const { t, isDark, getToppingOptions } = useAppPreferences();
  const [phase, setPhase] = useState<GamePhase>('intro');
  const [stirCount, setStirCount] = useState(0);
  const [stirBurst, setStirBurst] = useState(0);
  const [sprinkles, setSprinkles] = useState<DroppedSprinkle[]>([]);
  const [sprinkleTaps, setSprinkleTaps] = useState(0);
  const [needlePos, setNeedlePos] = useState(10);
  const [remainingMs, setRemainingMs] = useState(TOTAL_GAME_MS);
  const [outcome, setOutcome] = useState<BakeOutcome>('golden');
  const [newlyUnlocked, setNewlyUnlocked] = useState<BonusToppingId[]>([]);
  const [goldenTotal, setGoldenTotal] = useState(0);

  const startedAtRef = useRef<number | null>(null);
  const ovenStartedAtRef = useRef<number | null>(null);
  const finishedRef = useRef(false);
  const sprinkleIdRef = useRef(0);
  const needlePosRef = useRef(10);
  const rafRef = useRef<number | null>(null);

  const toppingOptions = getToppingOptions();

  const finishGame = useCallback(
    (result: BakeOutcome) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      setOutcome(result);
      setPhase('done');

      const isGolden = result === 'golden';
      if (isGolden) {
        bakeryAudio.playGoldenWin();
      } else {
        bakeryAudio.playOvenDing();
      }

      const { progress, newlyUnlocked: fresh } = recordMiniGameBake(isGolden);
      setNewlyUnlocked(fresh);
      setGoldenTotal(progress.goldenCookies);
      onUnlockChange?.(progress, fresh);
    },
    [onUnlockChange]
  );

  const handleStart = useCallback(() => {
    finishedRef.current = false;
    startedAtRef.current = performance.now();
    ovenStartedAtRef.current = null;
    needlePosRef.current = 6;
    setStirCount(0);
    setStirBurst(0);
    setSprinkles([]);
    setSprinkleTaps(0);
    setNeedlePos(6);
    setRemainingMs(TOTAL_GAME_MS);
    setNewlyUnlocked([]);
    setPhase('stir');
    bakeryAudio.playPop();
  }, []);

  const handleStir = useCallback(() => {
    if (phase !== 'stir') return;
    setStirCount((prev) => {
      const next = prev + 1;
      setStirBurst((b) => b + 1);
      bakeryAudio.playStir(next);
      if (next >= STIR_GOAL) {
        window.setTimeout(() => {
          if (!finishedRef.current) {
            setPhase('sprinkle');
            bakeryAudio.playPop();
          }
        }, 180);
      }
      return next;
    });
  }, [phase]);

  const addSprinkleAt = useCallback(
    (normX: number, normY: number) => {
      if (phase !== 'sprinkle') return;
      const batch: DroppedSprinkle[] = Array.from({ length: 4 }).map((_, i) => {
        sprinkleIdRef.current += 1;
        const jx = (Math.random() - 0.5) * 18;
        const jy = (Math.random() - 0.5) * 18;
        return {
          id: sprinkleIdRef.current,
          x: Math.min(82, Math.max(18, normX + jx)),
          y: Math.min(80, Math.max(20, normY + jy)),
          rotate: Math.round(-75 + Math.random() * 150),
          color: SPRINKLE_COLORS[(sprinkleIdRef.current + i) % SPRINKLE_COLORS.length],
        };
      });
      setSprinkles((prev) => [...prev.slice(-28), ...batch]);
      bakeryAudio.playSprinkle();

      setSprinkleTaps((prev) => {
        const next = prev + 1;
        if (next >= SPRINKLE_GOAL) {
          window.setTimeout(() => {
            if (!finishedRef.current) {
              ovenStartedAtRef.current = performance.now();
              setPhase('oven');
              bakeryAudio.playPop();
            }
          }, 220);
        }
        return next;
      });
    },
    [phase]
  );

  const handleCookieClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 100;
    const ny = ((event.clientY - rect.top) / rect.height) * 100;
    addSprinkleAt(nx, ny);
  };

  const handlePullOven = useCallback(() => {
    if (phase !== 'oven') return;
    const pos = needlePosRef.current;
    if (pos >= SWEET_MIN && pos <= SWEET_MAX) {
      finishGame('golden');
    } else if (pos < SWEET_MIN) {
      finishGame('early');
    } else {
      finishGame('late');
    }
  }, [phase, finishGame]);

  // Smooth game loop driving 10-second timer + oven sweet-spot sweep
  useEffect(() => {
    if (phase !== 'stir' && phase !== 'sprinkle' && phase !== 'oven') return;

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const start = startedAtRef.current ?? now;
      const elapsed = now - start;
      const left = Math.max(0, TOTAL_GAME_MS - elapsed);
      setRemainingMs(left);

      if (phase === 'oven') {
        const oStart = ovenStartedAtRef.current ?? now;
        const oElapsed = now - oStart;
        // Smooth ping-pong sweep: reaches sweet spot right around 1.2s in!
        const cycle = (oElapsed / 1850) % 2;
        const pos = cycle <= 1 ? 6 + cycle * 88 : 6 + (2 - cycle) * 88;
        needlePosRef.current = pos;
        setNeedlePos(pos);
      }

      if (left <= 0) {
        if (phase === 'oven') {
          const pos = needlePosRef.current;
          finishGame(pos >= SWEET_MIN && pos <= SWEET_MAX ? 'golden' : pos < SWEET_MIN ? 'early' : 'late');
        } else {
          finishGame('late');
        }
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [phase, finishGame]);

  // Lock body scroll & keyboard shortcuts (Escape closes, Space/Enter plays!)
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === ' ' || event.key === 'Enter') {
        if ((event.target as HTMLElement | null)?.tagName === 'BUTTON') return;
        event.preventDefault();
        if (phase === 'intro') handleStart();
        else if (phase === 'stir') handleStir();
        else if (phase === 'sprinkle') addSprinkleAt(30 + Math.random() * 40, 30 + Math.random() * 40);
        else if (phase === 'oven') handlePullOven();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [phase, onClose, handleStart, handleStir, addSprinkleAt, handlePullOven]);

  const secondsLeft = (remainingMs / 1000).toFixed(1);
  const timerPct = Math.max(0, Math.min(100, (remainingMs / TOTAL_GAME_MS) * 100));
  const inSweetSpot = phase === 'oven' && needlePos >= SWEET_MIN && needlePos <= SWEET_MAX;

  const isPlaying = phase === 'stir' || phase === 'sprinkle' || phase === 'oven';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2F27]/50 dark:bg-[#050811]/80 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bake-treat-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="animate-card-pop relative w-full max-w-md overflow-hidden rounded-[2rem] border-[3.5px] border-[#4A2F27] bg-[#FFF6E9] p-5 sm:p-6 text-center shadow-bakery dark:border-[#364461] dark:bg-[#131926]">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="jelly-btn absolute end-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] text-[#4A2F27] hover:bg-[#E8BA7E] dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42]"
        >
          <X className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
        </button>

        {/* Top badge + title */}
        <p className="font-display text-xs sm:text-sm font-bold tracking-wider uppercase text-[#9B5E2A] dark:text-[#B8A88D]">
          {t.miniBadge}
        </p>
        <h2
          id="bake-treat-title"
          className="mt-0.5 font-display text-2xl sm:text-3xl font-bold text-[#4A2F27] dark:text-[#D8DCE6]"
        >
          {t.miniTitle}
        </h2>

        {/* 10-second gentle countdown strip during active play */}
        {isPlaying && (
          <div className="mt-3">
            <div className="mb-1 flex items-center justify-between px-1 text-xs font-bold text-[#6C4B40] dark:text-[#94A0B8]">
              <span className="font-display">
                {phase === 'stir'
                  ? t.miniStepLabel(1)
                  : phase === 'sprinkle'
                    ? t.miniStepLabel(2)
                    : t.miniStepLabel(3)}
              </span>
              <span className="font-display text-sm text-[#4A2F27] dark:text-[#B8A88D] tabular-nums">
                {secondsLeft}s
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full border-2 border-[#4A2F27]/30 bg-[#F8E7C4] dark:border-[#2E3A54] dark:bg-[#0B0F1A]">
              <div
                className="h-full rounded-full bg-[#D99A5B] dark:bg-[#4A6088] transition-[width] duration-75"
                style={{ width: `${timerPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Phase 0: Intro */}
        {phase === 'intro' && (
          <div className="mt-4 flex flex-col items-center">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border-[3px] border-dashed border-[#D99A5B] bg-[#FFFBF2] shadow-bakery-sm dark:border-[#556788] dark:bg-[#1A2233]">
              <ChefKittyArt size={108} blink sleepy={isDark} />
            </div>
            <p className="mt-4 max-w-xs text-base font-semibold leading-relaxed text-[#6C4B40] dark:text-[#94A0B8]">
              {t.miniIntro}
            </p>
            <div className="mt-3 flex items-center justify-center gap-2 text-xs font-bold text-[#9B5E2A] dark:text-[#B8A88D]">
              <ToppingArt id="goldenStar" size={28} />
              <span>{t.miniRewardPreview}</span>
              <ToppingArt id="honeyHeart" size={28} />
            </div>
            <button
              type="button"
              onClick={handleStart}
              className="jelly-btn shadow-bakery-press mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border-[3px] border-[#4A2F27] bg-[#D99A5B] px-8 py-3 font-display text-xl font-bold text-[#4A2F27] hover:bg-[#E0A467] dark:border-[#0B0F1A] dark:bg-[#3A4D6F] dark:hover:bg-[#465C82] dark:text-[#E8ECF5]"
            >
              <Sparkles className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              <span>{t.miniStartBtn}</span>
            </button>
          </div>
        )}

        {/* Phase 1: Stir the Batter */}
        {phase === 'stir' && (
          <div className="mt-4 flex flex-col items-center">
            <p className="font-display text-lg font-bold text-[#4A2F27] dark:text-[#D8DCE6]">
              {t.miniStirPrompt}
            </p>
            <button
              type="button"
              onClick={handleStir}
              aria-label={t.miniStirBtn}
              className="group relative mt-3 flex h-44 w-44 cursor-pointer items-center justify-center rounded-full focus-visible:outline-offset-4 active:scale-95 transition-transform"
            >
              <svg
                key={stirBurst}
                width="176"
                height="176"
                viewBox="0 0 176 176"
                fill="none"
                className={stirBurst > 0 ? 'animate-chosen-bounce' : ''}
                aria-hidden="true"
              >
                {/* Whisk handle */}
                <g transform={`rotate(${(stirCount % 2 === 0 ? -18 : 18)} 88 76)`}>
                  <rect
                    x="81"
                    y="10"
                    width="14"
                    height="56"
                    rx="7"
                    fill="#D99A5B"
                    stroke="#4A2F27"
                    strokeWidth="3.8"
                  />
                  <path
                    d="M84 62 Q70 78 76 92 Q88 100 100 92 Q106 78 92 62"
                    stroke="#4A2F27"
                    strokeWidth="3.4"
                    fill="none"
                  />
                </g>
                {/* Batter rim inside bowl */}
                <ellipse
                  cx="88"
                  cy="88"
                  rx="62"
                  ry="20"
                  fill={stirCount >= 4 ? '#F3D29C' : '#F8E7C4'}
                  stroke="#4A2F27"
                  strokeWidth="4"
                />
                {/* Swirl spiral growing fuller as you stir */}
                <path
                  d={`M58 88 C68 78 108 78 118 88 C108 98 72 98 66 88 C74 82 98 82 102 88`}
                  stroke={stirCount >= 3 ? '#D99A5B' : '#C8B08E'}
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Mixing bowl body */}
                <path
                  d="M26 88 C26 136 52 152 88 152 C124 152 150 136 150 88 Z"
                  fill={isDark ? '#5B6B82' : '#E5BE8A'}
                  stroke="#4A2F27"
                  strokeWidth="4.2"
                  strokeLinejoin="round"
                />
                {/* Cute face on the bowl */}
                <circle cx="72" cy="122" r="3.4" fill="#4A2F27" />
                <circle cx="104" cy="122" r="3.4" fill="#4A2F27" />
                <path
                  d="M83 125 Q88 131 93 125"
                  stroke="#4A2F27"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <ellipse cx="62" cy="128" rx="6" ry="3.2" fill="#F2B8A8" opacity="0.82" />
                <ellipse cx="114" cy="128" rx="6" ry="3.2" fill="#F2B8A8" opacity="0.82" />
              </svg>
            </button>

            <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: STIR_GOAL }).map((_, i) => (
                <span
                  key={i}
                  className={`h-3.5 w-3.5 rounded-full border-2 border-[#4A2F27] transition-all ${
                    i < stirCount
                      ? 'bg-[#D99A5B] scale-110 dark:bg-[#8FA2C4] dark:border-[#0B0F1A]'
                      : 'bg-[#FFFBF2] dark:bg-[#1A2233] dark:border-[#364461]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleStir}
              className="jelly-btn shadow-bakery-press mt-4 cursor-pointer rounded-full border-[3px] border-[#4A2F27] bg-[#E8BA7E] px-8 py-2.5 font-display text-lg font-bold text-[#4A2F27] hover:bg-[#EFC690] dark:border-[#0B0F1A] dark:bg-[#3A4D6F] dark:hover:bg-[#465C82] dark:text-[#E8ECF5]"
            >
              {t.miniStirBtn} ({Math.min(stirCount, STIR_GOAL)}/{STIR_GOAL})
            </button>
          </div>
        )}

        {/* Phase 2: Drop Sprinkles */}
        {phase === 'sprinkle' && (
          <div className="mt-4 flex flex-col items-center">
            <p className="font-display text-lg font-bold text-[#4A2F27] dark:text-[#D8DCE6]">
              {t.miniSprinklePrompt}
            </p>
            <button
              type="button"
              onClick={handleCookieClick}
              aria-label={t.miniSprinkleBtn}
              className="relative mt-3 flex h-44 w-44 cursor-pointer items-center justify-center rounded-full focus-visible:outline-offset-4 active:scale-97 transition-transform"
            >
              <svg
                width="176"
                height="176"
                viewBox="0 0 176 176"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="88"
                  cy="88"
                  r="66"
                  fill="#E8BA7E"
                  stroke="#4A2F27"
                  strokeWidth="4.5"
                />
                <circle cx="62" cy="70" r="6" fill="#4A2F27" />
                <circle cx="114" cy="70" r="6" fill="#4A2F27" />
                <circle cx="60" cy="68" r="2" fill="#FFFBF2" />
                <circle cx="112" cy="68" r="2" fill="#FFFBF2" />
                <path
                  d="M80 80 Q88 89 96 80"
                  stroke="#4A2F27"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <ellipse cx="52" cy="82" rx="7" ry="4" fill="#F2B8A8" opacity="0.72" />
                <ellipse cx="124" cy="82" rx="7" ry="4" fill="#F2B8A8" opacity="0.72" />
              </svg>

              {/* Placed sprinkles */}
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                {sprinkles.map((s) => (
                  <span
                    key={s.id}
                    className="animate-speech-pop absolute block h-2.5 w-5 rounded-full border border-[#4A2F27]/70"
                    style={{
                      left: `${s.x}%`,
                      top: `${s.y}%`,
                      backgroundColor: s.color,
                      transform: `translate(-50%, -50%) rotate(${s.rotate}deg)`,
                    }}
                  />
                ))}
              </div>
            </button>

            <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: SPRINKLE_GOAL }).map((_, i) => (
                <span
                  key={i}
                  className={`h-3.5 w-3.5 rounded-full border-2 border-[#4A2F27] transition-all ${
                    i < sprinkleTaps
                      ? 'bg-[#C7D6B0] scale-110 dark:bg-[#496F66] dark:border-[#0B0F1A]'
                      : 'bg-[#FFFBF2] dark:bg-[#1A2233] dark:border-[#364461]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => addSprinkleAt(28 + Math.random() * 44, 28 + Math.random() * 44)}
              className="jelly-btn shadow-bakery-press mt-4 cursor-pointer rounded-full border-[3px] border-[#4A2F27] bg-[#C7D6B0] px-8 py-2.5 font-display text-lg font-bold text-[#4A2F27] hover:bg-[#D5E1C2] dark:border-[#0B0F1A] dark:bg-[#2F433D] dark:hover:bg-[#39514A] dark:text-[#D1E3DC]"
            >
              {t.miniSprinkleBtn} ({Math.min(sprinkleTaps, SPRINKLE_GOAL)}/{SPRINKLE_GOAL})
            </button>
          </div>
        )}

        {/* Phase 3: Watch the Oven & Pull at the Sweet Spot */}
        {phase === 'oven' && (
          <div className="mt-4 flex flex-col items-center">
            <p className="font-display text-lg font-bold text-[#4A2F27] dark:text-[#D8DCE6]">
              {t.miniOvenPrompt}
            </p>

            {/* Glowing cozy oven window */}
            <div className="relative mt-3 flex h-36 w-56 items-center justify-center rounded-3xl border-[4px] border-[#4A2F27] bg-[#4C342B] p-3 shadow-bakery-sm dark:border-[#556788] dark:bg-[#1E2638]">
              <div
                className="flex h-full w-full items-center justify-center rounded-2xl border-2 border-[#4A2F27]/60 transition-colors"
                style={{
                  backgroundColor: inSweetSpot ? '#F7D388' : '#E5AE70',
                }}
              >
                <div className="relative h-24 w-24">
                  <svg width="96" height="96" viewBox="0 0 176 176" fill="none" aria-hidden="true">
                    <circle
                      cx="88"
                      cy="88"
                      r="66"
                      fill={needlePos > SWEET_MAX ? '#C78A52' : inSweetSpot ? '#E8BA7E' : '#F3DAB2'}
                      stroke="#4A2F27"
                      strokeWidth="6"
                    />
                    <circle cx="62" cy="70" r="7" fill="#4A2F27" />
                    <circle cx="114" cy="70" r="7" fill="#4A2F27" />
                    <path
                      d="M78 82 Q88 92 98 82"
                      stroke="#4A2F27"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    {sprinkles.slice(0, 14).map((s) => (
                      <span
                        key={s.id}
                        className="absolute block h-1.5 w-3 rounded-full border border-[#4A2F27]/60"
                        style={{
                          left: `${s.x}%`,
                          top: `${s.y}%`,
                          backgroundColor: s.color,
                          transform: `translate(-50%, -50%) rotate(${s.rotate}deg)`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              {inSweetSpot && (
                <span className="animate-speech-pop absolute -top-3 rounded-full border-2 border-[#4A2F27] bg-[#F2C87B] px-3 py-0.5 font-display text-xs font-bold text-[#4A2F27] shadow-bakery-sm">
                  {t.miniSweetSpot}
                </span>
              )}
            </div>

            {/* Sweet Spot horizontal timing gauge (forced LTR for predictable needle math) */}
            <div dir="ltr" className="mt-4 w-full max-w-xs">
              <div className="relative h-8 w-full overflow-hidden rounded-full border-[3px] border-[#4A2F27] bg-[#F8E7C4] shadow-bakery-sm dark:border-[#556788] dark:bg-[#0E1320]">
                {/* Golden sweet-spot band */}
                <div
                  className="absolute top-0 bottom-0 border-x-2 border-[#4A2F27]/50 bg-[#E8BA7E] dark:border-[#0B0F1A]/60 dark:bg-[#B8A88D]"
                  style={{ left: `${SWEET_MIN}%`, width: `${SWEET_MAX - SWEET_MIN}%` }}
                  aria-hidden="true"
                />
                {/* Moving oven marker */}
                <div
                  className="absolute top-0 bottom-0 w-3 -translate-x-1/2 rounded-full border-2 border-[#4A2F27] bg-[#FFFBF2] shadow-sm dark:border-[#0B0F1A] dark:bg-[#D8DCE6]"
                  style={{ left: `${needlePos}%` }}
                  aria-hidden="true"
                />
              </div>
              <div className="mt-1 flex items-center justify-between px-1 text-[11px] font-bold text-[#6C4B40] dark:text-[#94A0B8]">
                <span>{t.miniEarly}</span>
                <span className="font-display text-[#9B5E2A] dark:text-[#B8A88D]">
                  {t.miniSweetSpot}
                </span>
                <span>{t.miniLate}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePullOven}
              className="jelly-btn shadow-bakery-press mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border-[3px] border-[#4A2F27] bg-[#D99A5B] px-9 py-3 font-display text-xl font-bold text-[#4A2F27] hover:bg-[#E0A467] dark:border-[#0B0F1A] dark:bg-[#3A4D6F] dark:hover:bg-[#465C82] dark:text-[#E8ECF5]"
            >
              <Flame className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              <span>{t.miniPullBtn}</span>
            </button>
          </div>
        )}

        {/* Phase 4: Finished Cookie & Bonus Stamp Reward! */}
        {phase === 'done' && (
          <div className="mt-4 flex flex-col items-center">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-[3px] border-dashed border-[#D99A5B] bg-[#FFFBF2] shadow-bakery-sm dark:border-[#556788] dark:bg-[#232B3D]">
              <div className="animate-chosen-bounce relative h-28 w-28">
                <svg width="112" height="112" viewBox="0 0 176 176" fill="none" aria-hidden="true">
                  <circle
                    cx="88"
                    cy="88"
                    r="66"
                    fill={
                      outcome === 'golden'
                        ? '#E8BA7E'
                        : outcome === 'early'
                          ? '#F3DAB2'
                          : '#C98F59'
                    }
                    stroke="#4A2F27"
                    strokeWidth="5.5"
                  />
                  <circle cx="62" cy="70" r="6.5" fill="#4A2F27" />
                  <circle cx="114" cy="70" r="6.5" fill="#4A2F27" />
                  <path
                    d="M78 82 Q88 92 98 82"
                    stroke="#4A2F27"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <ellipse cx="52" cy="82" rx="7.5" ry="4.2" fill="#F2B8A8" opacity="0.78" />
                  <ellipse cx="124" cy="82" rx="7.5" ry="4.2" fill="#F2B8A8" opacity="0.78" />
                </svg>
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  {sprinkles.slice(0, 16).map((s) => (
                    <span
                      key={s.id}
                      className="absolute block h-2 w-3.5 rounded-full border border-[#4A2F27]/60"
                      style={{
                        left: `${s.x}%`,
                        top: `${s.y}%`,
                        backgroundColor: s.color,
                        transform: `translate(-50%, -50%) rotate(${s.rotate}deg)`,
                      }}
                    />
                  ))}
                </div>
              </div>
              {outcome === 'golden' && (
                <span className="animate-speech-pop absolute -top-2 -end-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#4A2F27] bg-[#F2C87B] text-[#4A2F27] shadow-bakery-sm">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-[#4A2F27] dark:text-[#B8A88D]">
              {outcome === 'golden'
                ? t.miniResultGoldenTitle
                : outcome === 'early'
                  ? t.miniResultEarlyTitle
                  : t.miniResultLateTitle}
            </h3>
            <p className="mt-1 max-w-xs text-sm sm:text-base font-semibold text-[#6C4B40] dark:text-[#94A0B8]">
              {outcome === 'golden'
                ? t.miniResultGoldenSub
                : outcome === 'early'
                  ? t.miniResultEarlySub
                  : t.miniResultLateSub}
            </p>

            {/* Unlocked bonus toppings callout */}
            {newlyUnlocked.length > 0 && (
              <div className="animate-speech-pop mt-3 flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#D99A5B] bg-[#F8E7C4] px-4 py-2.5 dark:border-[#556788] dark:bg-[#1A2233]">
                <span className="font-display text-sm font-bold text-[#4A2F27] dark:text-[#B8A88D]">
                  {t.miniUnlockedTopping}
                </span>
                {newlyUnlocked.map((id) => {
                  const opt = toppingOptions.find((o) => o.id === id);
                  return (
                    <span
                      key={id}
                      className="inline-flex items-center gap-1 rounded-full border border-[#4A2F27]/35 bg-[#FFFBF2] px-2.5 py-0.5 text-xs font-bold text-[#4A2F27] dark:border-[#364461] dark:bg-[#0E1320] dark:text-[#D8DCE6]"
                    >
                      <ToppingArt id={id} size={20} />
                      <span>{opt?.shortLabel ?? id}</span>
                    </span>
                  );
                })}
              </div>
            )}

            {goldenTotal > 0 && (
              <p className="mt-2.5 text-xs font-bold text-[#9B5E2A] dark:text-[#B8A88D] tabular-nums">
                {t.miniGoldenCount(goldenTotal)}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleStart}
                className="jelly-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] px-5 py-2 font-display text-base font-bold text-[#4A2F27] hover:bg-[#FBF0D9] dark:border-[#364461] dark:bg-[#1A2233] dark:text-[#D8DCE6] dark:hover:bg-[#222C42] shadow-bakery-sm"
              >
                <RotateCcw className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                <span>{t.miniPlayAgain}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="jelly-btn cursor-pointer rounded-full border-[2.5px] border-[#4A2F27] bg-[#C7D6B0] px-6 py-2 font-display text-base font-bold text-[#4A2F27] hover:bg-[#D5E1C2] dark:border-[#0B0F1A] dark:bg-[#2F433D] dark:hover:bg-[#39514A] dark:text-[#D1E3DC] shadow-bakery-sm"
              >
                {t.miniDoneBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
