import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import {
  CHAOTIC_IDLE_WHISPERS,
  SUNTOUP_CHAOTIC_LINES,
  SUNTOUP_QUIZ_LINES,
} from '../data/bakeryExtras';
import {
  IDLE_MASCOT_WHISPERS,
  MASCOT_REACTIONS,
  type DessertId,
  type QuizMode,
  type QuizOption,
  type QuizQuestion,
} from '../data/quizData';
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

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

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
  const isChaotic = mode === 'chaotic';
  const idleWhispers = isChaotic ? CHAOTIC_IDLE_WHISPERS : IDLE_MASCOT_WHISPERS;
  const [animatingOptionId, setAnimatingOptionId] = useState<string | null>(null);
  const [reactionText, setReactionText] = useState<string>(idleWhispers[0]);
  const [reactionKey, setReactionKey] = useState(0);
  const [peekingDessertId, setPeekingDessertId] = useState<DessertId>(isChaotic ? 7 : 1);
  const [suntoupHopKey, setSuntoupHopKey] = useState(0);
  const advanceTimerRef = useRef<number | null>(null);
  const isAdvancingRef = useRef(false);
  const showSuntoupCameo = isChaotic
    ? questionIndex === 1 || questionIndex === 4 || questionIndex === 7 || questionIndex === 10 || questionIndex === 13
    : questionIndex === 2 || questionIndex === 6 || questionIndex === 10 || questionIndex === 13;
  const suntoupPool = isChaotic ? SUNTOUP_CHAOTIC_LINES : SUNTOUP_QUIZ_LINES;
  const suntoupLine = suntoupPool[(questionIndex + suntoupHopKey) % suntoupPool.length];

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

  // Give a gentle rotating idle whisper when arriving on a new question without a fresh pick
  useEffect(() => {
    if (animatingOptionId === null && reactionKey === 0) {
      setReactionText(idleWhispers[questionIndex % idleWhispers.length]);
    }
  }, [questionIndex, animatingOptionId, reactionKey, idleWhispers]);

  const handleOptionClick = (option: QuizOption) => {
    if (isAdvancingRef.current) return;
    isAdvancingRef.current = true;
    setAnimatingOptionId(option.id);
    setPeekingDessertId(option.dessertId);
    setReactionText(MASCOT_REACTIONS[option.dessertId]);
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
    <div className="relative z-10 flex min-h-dvh w-full flex-col items-center px-3.5 py-3 sm:px-6 sm:py-4">
      <div className="flex w-full max-w-2xl flex-col gap-2.5 sm:gap-3.5">
        {/* Top bar: Back button + quiet title (or chaotic caution ribbon!) */}
        <header className="flex items-center justify-between gap-3 pr-14 sm:pr-44 lg:pr-0">
          <button
            type="button"
            onClick={handleBackClick}
            className="jelly-btn shadow-vanilla-btn inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#F8E7C4] border-[2.5px] border-[#4A2F27] px-3.5 py-1.5 text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#FBF0D9] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            <span>Back</span>
          </button>

          {isChaotic ? (
            <span className="chaos-tape rotate-1 rounded-full px-3 py-0.5 font-display text-xs sm:text-sm font-bold text-[#4A2F27] truncate">
              ★ CHAOTIC ORDER ★
            </span>
          ) : (
            <span className="font-display text-sm sm:text-base font-semibold text-[#6C4B40] truncate">
              Which Dessert Are You?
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
              className={
                reactionKey > 0
                  ? isChaotic
                    ? 'animate-chaos-spin shrink-0'
                    : 'animate-chosen-bounce shrink-0'
                  : 'shrink-0'
              }
            >
              <DessertArt
                id={peekingDessertId}
                size={48}
                blink
                className={`h-10 w-10 sm:h-12 sm:w-12 ${isChaotic ? '-rotate-12' : ''}`}
              />
            </div>

            <div
              key={`bubble-${reactionKey}`}
              className={`animate-speech-pop relative rounded-2xl border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] px-3 py-1 sm:px-4 sm:py-1.5 shadow-bakery-sm ${
                isChaotic ? 'rotate-1' : ''
              }`}
            >
              {/* Little speech pointer */}
              <span
                className="absolute -left-[8px] top-1/2 -translate-y-1/2 h-3 w-3 rotate-45 border-l-[2.5px] border-b-[2.5px] border-[#4A2F27] bg-[#FFFBF2]"
                aria-hidden="true"
              />
              <p className="relative font-display text-sm sm:text-base font-semibold text-[#4A2F27]">
                {reactionText}
              </p>
            </div>
          </div>

          <div key={`prompt-${question.id}`} className="animate-fade-rise relative text-center my-1.5 sm:my-2.5">
            {/* Counter + optional inline Suntoup cameo so answers never jump down */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <p className="text-sm sm:text-base font-bold text-[#6C4B40]">
                Question {questionIndex + 1} of {totalQuestions}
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
                    className={`animate-speech-pop rounded-full border-2 border-[#4A2F27] px-2.5 py-0.5 font-display text-xs sm:text-sm font-bold text-[#4A2F27] shadow-bakery-sm ${
                      isChaotic ? 'bg-[#F2B8A8] -rotate-2' : 'bg-[#F8E7C4]'
                    }`}
                  >
                    {suntoupLine}
                  </span>
                </div>
              )}
            </div>

            <h1
              className={`mt-1 font-display text-[clamp(1.35rem,4.2vw,2.05rem)] font-bold leading-[1.15] text-[#4A2F27] ${
                isChaotic ? (questionIndex % 2 === 0 ? '-rotate-[0.8deg]' : 'rotate-[0.8deg]') : ''
              }`}
            >
              {question.prompt}
            </h1>
          </div>

          <div
            className="mt-2 sm:mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3"
            role="group"
            aria-label={`Answer choices for question ${questionIndex + 1}`}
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
                  className={`group relative flex min-h-[62px] sm:min-h-[82px] w-full cursor-pointer items-center gap-3 rounded-2xl sm:rounded-3xl border-[2.5px] sm:border-[3px] px-3.5 py-2.5 sm:px-4 sm:py-3 text-left transition-colors duration-150 ${
                    isChaotic ? 'chaos-card-tilt ' : ''
                  }${
                    isJustChosen
                      ? 'animate-chosen-bounce bg-[#F2B8A8] border-[#4A2F27] shadow-bakery'
                      : isPreviouslySelected
                        ? 'animate-card-pop bg-[#F6D3C8] border-[#4A2F27] shadow-bakery-sm'
                        : isChaotic
                          ? 'animate-card-pop bg-[#FCE9DC] border-[#4A2F27] shadow-bakery-press hover:bg-[#F8E7C4]'
                          : 'animate-card-pop bg-[#F8E7C4] border-[#4A2F27]/85 shadow-vanilla-btn hover:bg-[#FBF0D9] hover:border-[#4A2F27]'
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
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border-[2.5px] border-[#4A2F27] font-display text-base sm:text-lg font-bold transition-transform duration-150 group-hover:scale-105 ${
                      isHighlighted
                        ? 'bg-[#FFFBF2] text-[#4A2F27]'
                        : 'bg-[#FFF6E9] text-[#4A2F27]'
                    }`}
                    aria-hidden="true"
                  >
                    {isHighlighted ? <Check className="h-4 w-4 sm:h-5 sm:w-5 stroke-[3]" /> : OPTION_LETTERS[idx]}
                  </span>

                  {/* Answer text */}
                  <span className="text-[15px] sm:text-base font-bold leading-snug text-[#4A2F27]">
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-center text-sm sm:text-base font-medium text-[#6C4B40]/85">
            Tap any cookie on the tray for a squish.{' '}
            <span className="hidden sm:inline">Keys 1–4 pick an answer.</span>
          </p>
        </main>
      </div>
    </div>
  );
}
