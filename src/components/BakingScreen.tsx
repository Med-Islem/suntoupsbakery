import { useEffect, useState } from 'react';
import { type QuizMode } from '../data/quizData';
import { useAppPreferences } from '../i18n/AppPreferencesContext';
import { bakeryAudio } from '../utils/bakeryAudio';
import { BakeryOven } from './BakeryOven';

interface BakingScreenProps {
  mode: QuizMode;
  onComplete: () => void;
}

/**
 * 2.9-second playful baking transition with wobbling oven, steam puffs, and rotating fake disasters.
 */
export function BakingScreen({ mode, onComplete }: BakingScreenProps) {
  const { t, getBakingMessages } = useAppPreferences();
  const [messageIndex, setMessageIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const isChaotic = mode === 'chaotic';
  const messages = getBakingMessages(isChaotic);

  useEffect(() => {
    const msgTimer1 = window.setTimeout(() => setMessageIndex(1), 620);
    const msgTimer2 = window.setTimeout(() => setMessageIndex(2), 1240);
    const msgTimer3 = window.setTimeout(() => setMessageIndex(3), 1840);
    const dingTimer = window.setTimeout(() => {
      setIsDone(true);
      bakeryAudio.playOvenDing();
    }, 2380);
    const doneTimer = window.setTimeout(() => onComplete(), 2920);

    return () => {
      window.clearTimeout(msgTimer1);
      window.clearTimeout(msgTimer2);
      window.clearTimeout(msgTimer3);
      window.clearTimeout(dingTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const progressWidth = isDone
    ? '100%'
    : messageIndex === 0
      ? '24%'
      : messageIndex === 1
        ? '48%'
        : messageIndex === 2
          ? '72%'
          : '90%';

  return (
    <main className="animate-screen-enter relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-10 text-center">
      <div className="flex w-full max-w-md flex-col items-center">
        {isChaotic && !isDone && (
          <div className="chaos-tape mb-2 -rotate-2 rounded-full px-4 py-0.5">
            <span className="font-display text-sm font-bold tracking-wide text-[#4A2F27] dark:text-[#D8DCE6]">
              {t.bakingMaxChaos}
            </span>
          </div>
        )}

        <BakeryOven isDone={isDone} isChaotic={isChaotic} />

        <h1
          className={`mt-6 font-display text-[clamp(1.85rem,5vw,2.4rem)] font-bold text-[#4A2F27] dark:text-[#D8DCE6] ${
            isChaotic ? '-rotate-1' : ''
          }`}
        >
          {isDone
            ? isChaotic
              ? t.bakingDoneChaotic
              : t.bakingDoneCozy
            : isChaotic
              ? t.bakingTitleChaotic
              : t.bakingTitleCozy}
        </h1>

        <p
          key={isDone ? 'ready' : messageIndex}
          className="animate-fade-rise mt-3 min-h-[2rem] text-lg font-bold text-[#6C4B40] dark:text-[#94A0B8]"
          role="status"
          aria-live="polite"
        >
          {isDone ? t.bakingDoneSub : messages[messageIndex]}
        </p>

        {/* Cozy (or panicking) progress strip */}
        <div
          className="mt-6 h-3.5 w-56 overflow-hidden rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4] dark:border-[#364461] dark:bg-[#131926]"
          aria-hidden="true"
        >
          <div
            className={`h-full rounded-full transition-all ease-out ${
              isChaotic ? 'bg-[#E68A7B] dark:bg-[#6F4B6A]' : 'bg-[#D99A5B] dark:bg-[#4A6088]'
            }`}
            style={{
              width: progressWidth,
              transitionDuration: '520ms',
            }}
          />
        </div>
      </div>
    </main>
  );
}
