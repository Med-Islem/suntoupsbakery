import { useEffect, useState } from 'react';
import {
  BAKING_MESSAGES,
  CHAOTIC_BAKING_MESSAGES,
  type QuizMode,
} from '../data/quizData';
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
  const [messageIndex, setMessageIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const messages = mode === 'chaotic' ? CHAOTIC_BAKING_MESSAGES : BAKING_MESSAGES;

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
    <main className="flex min-h-dvh w-full flex-col items-center justify-center px-5 py-10 text-center">
      <div className="flex w-full max-w-md flex-col items-center">
        <BakeryOven isDone={isDone} isChaotic={mode === 'chaotic'} />

        <h1 className="mt-6 font-display text-[clamp(1.85rem,5vw,2.4rem)] font-bold text-[#4A2F27]">
          {isDone
            ? 'Fresh out of the oven!'
            : mode === 'chaotic'
              ? 'Hold on, the oven is panicking...'
              : 'Baking your dessert...'}
        </h1>

        <p
          key={isDone ? 'ready' : messageIndex}
          className="animate-fade-rise mt-3 min-h-[2rem] text-lg font-bold text-[#6C4B40]"
          role="status"
          aria-live="polite"
        >
          {isDone ? 'Time to meet your sweet twin.' : messages[messageIndex]}
        </p>

        {/* Quiet cozy progress strip */}
        <div
          className="mt-6 h-3 w-56 overflow-hidden rounded-full border-[2.5px] border-[#4A2F27] bg-[#F8E7C4]"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-[#D99A5B] transition-all ease-out"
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
