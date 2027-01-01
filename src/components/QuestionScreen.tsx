import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import {
  type DessertId,
  type QuizMode,
  type QuizOption,
  type QuizQuestion,
} from '../data/quizData';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
import { bakeryAudio } from '../utils/bakeryAudio';
import { BakingTrayProgress } from './BakingTrayProgress';
import { ChefKittyArt } from './ChefKittyStamp';
import { DessertArt } from './DessertArt';

interface QuestionScreenProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  options: QuizOption[];
  selectedDessertId?: DessertId;
  answeredCount: number;
  mode: QuizMode;
  onSelect: (questionId: number, dessertId: DessertId) => void;
  onBack: () => void;
  onAdvanceComplete: () => void;
}

const HEARTS = [
  { x: '-36px', y: '-44px', r: '-18deg', color: '#E98F80', size: 16, delay: '0ms' },
  { x: '-14px', y: '-58px', r: '10deg', color: '#F2B8A8', size: 14, delay: '45ms' },
  { x: '8px', y: '-52px', r: '-8deg', color: '#D99A5B', size: 15, delay: '20ms' },
  { x: '34px', y: '-42px', r: '22deg', color: '#E98F80', size: 16, delay: '55ms' },
  { x: '20px', y: '-28px', r: '14deg', color: '#C7D6B0', size: 13, delay: '80ms' },
];

const CHAOTIC_CARD_TILTS = ['-1.9deg', '1.6deg', '1.3deg', '-1.7deg'];

export function QuestionScreen({
  question,
  questionIndex,
  totalQuestions,
  options,
  selectedDessertId,
  answeredCount,
  mode,
  onSelect,
  onBack,
  onAdvanceComplete,
}: QuestionScreenProps) {
  const {
    t,
    lang,
    optionLetters,
    getIdleWhispers,
    getMascotReaction,
    getSuntoupLines,
  } = useAppPreferences();
  const isChaotic = mode === 'chaotic';
  const idleWhispers = getIdleWhispers(isChaotic);
  const [animatingOptionId, setAnimatingOptionId] = useState<string | null>(null);
  const [lastPickedDessertId, setLastPickedDessertId] = useState<DessertId | null>(null);
  const [reactionKey, setReactionKey] = useState(0);
  const [peekingDessertId, setPeekingDessertId] = useState<DessertId>(isChaotic ? 7 : 1);
  const [suntoupHopKey, setSuntoupHopKey] = useState(0);
  const advanceTimerRef = useRef<number | null>(null);
  const isAdvancingRef = useRef(false);
  const showSuntoupCameo = isChaotic
    ? questionIndex === 1 || questionIndex === 4 || questionIndex === 7 || questionIndex === 10 || questionIndex === 13
    : questionIndex === 2 || questionIndex === 6 || questionIndex === 10 || questionIndex === 13;
  const suntoupPool = getSuntoupLines(isChaotic);
  const suntoupLine = suntoupPool[(questionIndex + suntoupHopKey) % suntoupPool.length];

  // Live localized reaction text updates instantly if user switches EN <-> AR!
  const reactionText =
    lastPickedDessertId !== null
      ? getMascotReaction(lastPickedDessertId)
      : idleWhispers[questionIndex % idleWhispers.length];

  // Reset transition lock when question changes
  useEffect(() => {
    setAnimatingOptionId(null);
    isAdvancingRef.current = false;
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
    };
  }, [question.id]);

  // Clear last reaction on language change so idle whispers feel fresh
  useEffect(() => {
    if (animatingOptionId === null) {
      setLastPickedDessertId(null);
    }
  }, [lang, animatingOptionId]);

  const handleOptionClick = (option: QuizOption) => {
    if (isAdvancingRef.current) return;
    isAdvancingRef.current = true;
    setAnimatingOptionId(option.id);
    setPeekingDessertId(option.dessertId);
    setLastPickedDessertId(option.dessertId);
    setReactionKey((k) => k + 1);
    bakeryAudio.playPop();
    onSelect(question.id, option.dessertId);

    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      onAdvanceComplete();
    }, 520);
  };

  const handleBackClick = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    isAdvancingRef.current = false;
    setAnimatingOptionId(null);
    onBack();
  };

  // Keyboard shortcuts: 1-4 selects an option, Backspace goes back
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key;
      if (key >= '1' && key <= '4') {
        const idx = Number(key) - 1;
        const target = options[idx];
        if (target) {
          event.preventDefault();
          handleOptionClick(target);
        }
      } else if (key === 'Backspace') {
        event.preventDefault();
        handleBackClick();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const trayFilled = Math.min(totalQuestions, answeredCount);

  return (
    <div className="animate-screen-enter relative z-10 flex min-h-dvh w-full flex-col items-center px-3.5 pt-15 pb-4 sm:px-6 sm:pt-18 lg:pt-5">
      <div className="flex w-full max-w-2xl flex-col gap-2.5 sm:gap-3.5">
        {/* Top bar: Back button + quiet title (or chaotic caution ribbon!) */}
        <header className="flex items-center justify-between gap-3 pe-0 lg:pe-0">
          <button
            type="button"
            onClick={handleBackClick}
            className="jelly-btn shadow-vanilla-btn inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#F8E7C4] border-[2.5px] border-[#4A2F27] px-3.5 py-1.5 text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#FBF0D9] dark:bg-[#1A2233] dark:border-[#364461] dark:text-[#D8DCE6] dark:hover:bg-[#222C42] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 rtl:rotate-180" aria-hidden="true" />
            <span>{t.back}</span>
          </button>

          {isChaotic ? (
            <span className="chaos-tape rotate-1 rounded-full px-3 py-0.5 font-display text-xs sm:text-sm font-bold text-[#4A2F27] dark:text-[#D8DCE6] truncate">
              {t.chaoticOrder}
            </span>
          ) : (
            <span className="font-display text-sm sm:text-base font-semibold text-[#6C4B40] dark:text-[#94A0B8] truncate">
              {t.heroTitle}
            </span>
          )}
        </header>

        {/* Compact single-row baking tray progress bar (cookies are squishy!) */}
        <BakingTrayProgress total={totalQuestions} filled={trayFilled} chaotic={isChaotic} />

        {/* Question prompt + peeking reacting mascot */}
        <main className="flex flex-col">
          {/* Tiny peeking mascot & live speech bubble */}
          <div className="flex items-center justify-center gap-2.5" aria-live="polite">
            <div
              key={`mascot-${peekingDessertId}-${reactionKey}`}
              className={`flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full dark:bg-[#232B3D] dark:ring-1 dark:ring-[#556788]/55 ${
                reactionKey > 0
                  ? isChaotic
                    ? 'animate-chaos-spin shrink-0'
                    : 'animate-chosen-bounce shrink-0'
                  : 'shrink-0'
              }`}
            >
              <DessertArt
                id={peekingDessertId}
                size={48}
                blink
                className={`h-9 w-9 sm:h-11 sm:w-11 dark:drop-shadow-[0_0_2px_rgba(216,220,230,0.38)] ${isChaotic ? '-rotate-12' : ''}`}
              />
            </div>

            <div
              key={`bubble-${reactionKey}-${lang}`}
              className={`animate-speech-pop relative rounded-2xl border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] px-3 py-1 sm:px-4 sm:py-1.5 shadow-bakery-sm dark:border-[#364461] dark:bg-[#131926] ${
                isChaotic ? 'rotate-1' : ''
              }`}
            >
              {/* Little speech pointer (flips automatically in RTL!) */}
              <span
                className="absolute -start-[8px] top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 border-s-[2.5px] border-b-[2.5px] border-[#4A2F27] bg-[#FFFBF2] dark:border-[#364461] dark:bg-[#131926] rtl:border-s-0 rtl:border-e-[2.5px] rtl:-rotate-45"
                aria-hidden="true"
              />
              <p className="relative font-display text-sm sm:text-base font-semibold text-[#4A2F27] dark:text-[#D8DCE6]">
                {reactionText}
              </p>
            </div>
          </div>

          <div key={`prompt-${question.id}`} className="animate-fade-rise relative text-center my-1.5 sm:my-2.5">
            {/* Counter + optional inline Suntoup cameo so answers never jump down */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <p className="text-sm sm:text-base font-bold text-[#6C4B40] dark:text-[#94A0B8]">
                {t.questionCounter(questionIndex + 1, totalQuestions)}
              </p>

              {showSuntoupCameo && (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSuntoupHopKey((k) => k + 1);
                      bakeryAudio.playPurr();
                    }}
                    aria-label="Tap Suntoup peeking into the quiz for a purr"
                    title="psst! tap Suntoup!"
                    className="cursor-pointer rounded-full transition-transform hover:scale-110 focus-visible:outline-offset-2"
                  >
                    <div key={suntoupHopKey} className={suntoupHopKey > 0 ? (isChaotic ? 'animate-chaos-spin' : 'animate-chosen-bounce') : ''}>
                      <ChefKittyArt size={32} blink chaotic={isChaotic} />
                    </div>
                  </button>
                  <span
                    className={`animate-speech-pop rounded-full border-2 border-[#4A2F27] px-2.5 py-0.5 font-display text-xs sm:text-sm font-bold text-[#4A2F27] shadow-bakery-sm dark:border-[#556788] ${
                      isChaotic
                        ? 'bg-[#F2B8A8] -rotate-2 dark:bg-[#3D273B] dark:text-[#E6D6E3] dark:border-[#7A5476]'
                        : 'bg-[#F8E7C4] dark:bg-[#1A2233] dark:text-[#C5D0E4]'
                    }`}
                  >
                    {suntoupLine}
                  </span>
                </div>
              )}
            </div>

            <h1
              className={`mt-1 font-display text-[clamp(1.35rem,4.2vw,2.05rem)] font-bold leading-[1.2] text-[#4A2F27] dark:text-[#D8DCE6] ${
                isChaotic ? (questionIndex % 2 === 0 ? '-rotate-[0.8deg]' : 'rotate-[0.8deg]') : ''
              }`}
            >
              {question.prompt}
            </h1>
          </div>

          <div
            className="mt-2 sm:mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3"
            role="group"
            aria-label={t.questionCounter(questionIndex + 1, totalQuestions)}
          >
            {options.map((option, idx) => {
              const isJustChosen = animatingOptionId === option.id;
              const isPreviouslySelected =
                animatingOptionId === null && selectedDessertId === option.dessertId;
              const isHighlighted = isJustChosen || isPreviouslySelected;
              const tilt = isChaotic ? CHAOTIC_CARD_TILTS[(idx + questionIndex) % CHAOTIC_CARD_TILTS.length] : '0deg';

              return (
                <button
                  key={`${question.id}-${option.id}`}
                  type="button"
                  onClick={() => handleOptionClick(option)}
                  style={{
                    animationDelay: `${idx * 65}ms`,
                    ...(isChaotic ? { ['--chaos-tilt' as string]: tilt } : undefined),
                  }}
                  aria-pressed={isHighlighted}
                  className={`group relative flex min-h-[56px] sm:min-h-[82px] w-full cursor-pointer items-center gap-3 rounded-2xl sm:rounded-3xl border-[2.5px] sm:border-[3px] px-3.5 py-2 sm:px-4 sm:py-3 text-start transition-colors duration-150 ${
                    isChaotic ? 'chaos-card-tilt ' : ''
                  }${
                    isJustChosen
                      ? 'animate-chosen-bounce bg-[#E8BA7E] border-[#4A2F27] text-[#4A2F27] shadow-bakery dark:bg-[#2B3854] dark:border-[#8FA2C4] dark:text-[#E8ECF5]'
                      : isPreviouslySelected
                        ? 'animate-card-pop bg-[#F1D2A2] border-[#4A2F27] text-[#4A2F27] shadow-bakery-sm dark:bg-[#1E283D] dark:border-[#536687] dark:text-[#D8DCE6]'
                        : isChaotic
                          ? 'animate-card-pop bg-[#FCE9DC] border-[#4A2F27] text-[#4A2F27] shadow-bakery-press hover:bg-[#F8E7C4] dark:bg-[#241D2E] dark:border-[#6B506B] dark:text-[#D8DCE6] dark:hover:bg-[#32263C]'
                          : 'animate-card-pop bg-[#F8E7C4] border-[#4A2F27]/85 text-[#4A2F27] shadow-vanilla-btn hover:bg-[#FBF0D9] hover:border-[#4A2F27] dark:bg-[#1A2233] dark:border-[#364461] dark:text-[#D8DCE6] dark:hover:bg-[#222C42] dark:hover:border-[#556788]'
                  }`}
                >
                  {/* Bursting tiny hearts on chosen answer */}
                  {isJustChosen && (
                    <span
                      className="pointer-events-none absolute left-1/2 top-2 z-20"
                      aria-hidden="true"
                    >
                      {HEARTS.map((heart, hIdx) => (
                        <svg
                          key={hIdx}
                          viewBox="0 0 24 24"
                          width={heart.size}
                          height={heart.size}
                          className="animate-heart-burst absolute"
                          style={{
                            fill: heart.color,
                            stroke: '#4A2F27',
                            strokeWidth: '1.6',
                            animationDelay: heart.delay,
                            ['--hx' as string]: heart.x,
                            ['--hy' as string]: heart.y,
                            ['--hr' as string]: heart.r,
                          }}
                        >
                          <path d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.4 6.2 4.3 8.8 4.3C10.3 4.3 11.4 5.1 12 6.2C12.6 5.1 13.7 4.3 15.2 4.3C17.8 4.3 20 6.4 20 9.2C20 15.2 12 20.5 12 20.5Z" />
                        </svg>
                      ))}
                    </span>
                  )}

                  {/* Option badge (letter or check) */}
                  <span
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border-[2.5px] font-display text-base sm:text-lg font-bold transition-transform duration-150 group-hover:scale-105 ${
                      isJustChosen
                        ? 'bg-[#FFFBF2] border-[#4A2F27] text-[#4A2F27] dark:bg-[#8FA2C4] dark:border-[#0B0F1A] dark:text-[#0B0F1A]'
                        : isHighlighted
                          ? 'bg-[#FFFBF2] border-[#4A2F27] text-[#4A2F27] dark:bg-[#6A7F9E] dark:border-[#0B0F1A] dark:text-[#0B0F1A]'
                          : 'bg-[#FFF6E9] border-[#4A2F27] text-[#4A2F27] dark:bg-[#131926] dark:border-[#495B7A] dark:text-[#C5D0E4]'
                    }`}
                    aria-hidden="true"
                  >
                    {isHighlighted ? <Check className="h-4 w-4 sm:h-5 sm:w-5 stroke-[3]" /> : optionLetters[idx]}
                  </span>

                  {/* Answer text */}
                  <span className="text-[15px] sm:text-base font-bold leading-snug">
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-center text-sm sm:text-base font-medium text-[#6C4B40]/85 dark:text-[#94A0B8]/90">
            {t.trayHint}{' '}
            <span className="hidden sm:inline">{t.trayKeyHint}</span>
          </p>
        </main>
      </div>
    </div>
  );
}
