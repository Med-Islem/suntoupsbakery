/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Languages, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { BakingScreen } from './components/BakingScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { ResultScreen } from './components/ResultScreen';
import { SprinklesBackground } from './components/SprinklesBackground';
import { WelcomeScreen } from './components/WelcomeScreen';
import { useAppPreferences } from './i18n/AppPreferencesContext';
import { bakeryAudio } from './utils/bakeryAudio';
import { parseRestoredResultFromUrl } from './utils/inAppBrowser';
import { loadSelectedHat, type HatId } from './utils/stickerBook';
import {
  CHAOTIC_QUESTIONS,
  QUIZ_QUESTIONS,
  calculateDessertOutcome,
  getDessertBySlug,
  shuffleOptions,
  type Dessert,
  type DessertId,
  type QuizMode,
  type QuizQuestion,
} from './data/quizData';

type Screen = 'welcome' | 'quiz' | 'baking' | 'result';

function buildShuffledOptionIds(questions: QuizQuestion[]): Record<number, string[]> {
  const map: Record<number, string[]> = {};
  for (const question of questions) {
    map[question.id] = shuffleOptions(question.options).map((o) => o.id);
  }
  return map;
}

export default function App() {
  const { isDark, toggleTheme, toggleLang, t, getQuestions } = useAppPreferences();
  const [restoredResult] = useState(() => parseRestoredResultFromUrl());
  const [screen, setScreen] = useState<Screen>(() => (restoredResult ? 'result' : 'welcome'));
  const [mode, setMode] = useState<QuizMode>(() => restoredResult?.mode ?? 'cozy');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, DessertId>>({});
  const answersRef = useRef<Record<number, DessertId>>({});
  const [optionOrder, setOptionOrder] = useState<Record<number, string[]>>(
    () => buildShuffledOptionIds(QUIZ_QUESTIONS)
  );
  const [resultId, setResultId] = useState<DessertId | null>(
    () => restoredResult?.dessertId ?? null
  );
  const [secondaryId, setSecondaryId] = useState<DessertId | null>(
    () => restoredResult?.secondaryId ?? null
  );
  const [soundOn, setSoundOn] = useState(false);
  const [selectedHat, setSelectedHat] = useState<HatId>(
    () => restoredResult?.hat ?? loadSelectedHat()
  );
  const skipUnloadWarningRef = useRef(false);
  const [challengerDessert] = useState<Dessert | null>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return getDessertBySlug(params.get('from'));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    bakeryAudio.setMode(mode);
    document.body.classList.toggle('chaotic-mode', mode === 'chaotic');
    return () => {
      document.body.classList.remove('chaotic-mode');
    };
  }, [mode]);

  useEffect(() => {
    bakeryAudio.setNightMode(isDark);
  }, [isDark]);

  const handleToggleSound = useCallback(() => {
    setSoundOn(bakeryAudio.toggle());
  }, []);

  const activeQuestions = getQuestions(mode);

  const startFreshQuiz = useCallback(() => {
    const questions = mode === 'chaotic' ? CHAOTIC_QUESTIONS : QUIZ_QUESTIONS;
    answersRef.current = {};
    setOptionOrder(buildShuffledOptionIds(questions));
    setAnswers({});
    setCurrentIndex(0);
    setResultId(null);
    setSecondaryId(null);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [mode]);

  const handleSelectAnswer = useCallback((questionId: number, dessertId: DessertId) => {
    const next = {
      ...answersRef.current,
      [questionId]: dessertId,
    };
    answersRef.current = next;
    setAnswers(next);
  }, []);

  const handleAdvanceComplete = useCallback(() => {
    const questions = mode === 'chaotic' ? CHAOTIC_QUESTIONS : QUIZ_QUESTIONS;
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const outcome = calculateDessertOutcome(answersRef.current, questions, mode);
      setResultId(outcome.dessert.id);
      setSecondaryId(outcome.secondaryId);
      setScreen('baking');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentIndex, mode]);

  const handleBack = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setScreen('welcome');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentIndex]);

  const handleBakingComplete = useCallback(() => {
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleHome = useCallback(() => {
    setScreen('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeQuestion = activeQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const isChaotic = mode === 'chaotic';

  // Warn before accidental page refresh/close when progress or result would be lost
  useEffect(() => {
    const hasProgressToProtect =
      (screen === 'quiz' && answeredCount > 0) ||
      screen === 'baking' ||
      screen === 'result';

    if (!hasProgressToProtect) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (skipUnloadWarningRef.current) return;
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [screen, answeredCount]);

  // Keep shuffled order stable even when user switches EN <-> AR mid-question!
  const orderedOptions = activeQuestion
    ? (optionOrder[activeQuestion.id]
        ? optionOrder[activeQuestion.id]
            .map((id) => activeQuestion.options.find((o) => o.id === id))
            .filter((o): o is NonNullable<typeof o> => Boolean(o))
        : activeQuestion.options)
    : [];

  return (
    <div className="relative min-h-dvh w-full text-[#4A2F27] dark:text-[#D8DCE6]">
      {(isChaotic || isDark) && screen !== 'welcome' && (
        <SprinklesBackground chaotic={isChaotic} dark={isDark} />
      )}

      {/* Compact floating controls: Language, Night mode, Sound */}
      <div className="fixed top-3.5 end-3.5 sm:top-4 sm:end-4 z-40 flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => {
            toggleLang();
            bakeryAudio.playPop();
          }}
          aria-label={t.langToggleAria}
          title={t.langToggleAria}
          className="jelly-btn inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border-[2.5px] border-[#4A2F27] bg-[#FFFBF2] px-3 py-1.5 font-display text-sm sm:text-base font-bold text-[#4A2F27] hover:bg-[#F8E7C4] dark:border-[#364461] dark:bg-[#131926] dark:text-[#D8DCE6] dark:hover:bg-[#1A2233] shadow-bakery-sm whitespace-nowrap shrink-0"
        >
          <Languages className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
          <span>{t.langToggleLabel}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            toggleTheme();
            bakeryAudio.playPop();
          }}
          aria-pressed={isDark}
          aria-label={isDark ? t.themeAriaToLight : t.themeAriaToDark}
          title={isDark ? t.themeAriaToLight : t.themeAriaToDark}
          className={`jelly-btn inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-full border-[2.5px] px-2.5 sm:px-3 py-1.5 font-display text-sm sm:text-base font-bold shadow-bakery-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
            isDark
              ? 'border-[#556788] bg-[#1A2233] text-[#C5D0E4] hover:bg-[#222C42]'
              : 'border-[#4A2F27] bg-[#FFFBF2] text-[#4A2F27] hover:bg-[#F8E7C4]'
          }`}
        >
          {isDark ? (
            <Sun className="h-4 w-4 sm:h-4.5 sm:w-4.5 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4 sm:h-4.5 sm:w-4.5 stroke-[2.5]" aria-hidden="true" />
          )}
          <span className="hidden md:inline">
            {isDark ? t.themeToLight : t.themeToDark}
          </span>
        </button>

        <button
          type="button"
          onClick={handleToggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? t.musicAriaOn : t.musicAriaOff}
          title={soundOn ? t.musicAriaOn : t.musicAriaOff}
          className={`jelly-btn inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-full border-[2.5px] px-2.5 sm:px-3 py-1.5 font-display text-sm sm:text-base font-bold shadow-bakery-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
            soundOn
              ? isChaotic
                ? 'border-[#4A2F27] bg-[#F2B8A8] text-[#4A2F27] hover:bg-[#F5C5B7] dark:border-[#7A5476] dark:bg-[#3D273B] dark:text-[#E6D6E3]'
                : 'border-[#4A2F27] bg-[#C7D6B0] text-[#4A2F27] hover:bg-[#D5E1C2] dark:border-[#496F66] dark:bg-[#233531] dark:text-[#CFE1DB]'
              : 'border-[#4A2F27] bg-[#FFFBF2] text-[#6C4B40] hover:bg-[#F8E7C4] hover:text-[#4A2F27] dark:border-[#364461] dark:bg-[#131926] dark:text-[#94A0B8] dark:hover:bg-[#1A2233] dark:hover:text-[#D8DCE6]'
          }`}
        >
          {soundOn ? (
            <Volume2 className="h-4 w-4 sm:h-4.5 sm:w-4.5 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 sm:h-4.5 sm:w-4.5 stroke-[2.5]" aria-hidden="true" />
          )}
          <span className="hidden lg:inline">
            {soundOn
              ? isChaotic
                ? t.musicOnChaos
                : isDark
                  ? t.musicOnLullaby
                  : t.musicOnCozy
              : t.musicOff}
          </span>
        </button>
      </div>

      {screen === 'welcome' && (
        <WelcomeScreen
          mode={mode}
          challengerDessert={challengerDessert}
          selectedHat={selectedHat}
          onHatChange={setSelectedHat}
          onModeChange={setMode}
          onStart={startFreshQuiz}
        />
      )}

      {screen === 'quiz' && activeQuestion && (
        <QuestionScreen
          question={activeQuestion}
          questionIndex={currentIndex}
          totalQuestions={activeQuestions.length}
          options={orderedOptions}
          selectedDessertId={answers[activeQuestion.id]}
          answeredCount={answeredCount}
          mode={mode}
          onSelect={handleSelectAnswer}
          onBack={handleBack}
          onAdvanceComplete={handleAdvanceComplete}
        />
      )}

      {screen === 'baking' && (
        <BakingScreen mode={mode} onComplete={handleBakingComplete} />
      )}

      {screen === 'result' && resultId !== null && (
        <ResultScreen
          dessertId={resultId}
          secondaryId={secondaryId}
          mode={mode}
          challengerDessertId={challengerDessert?.id ?? null}
          selectedHat={selectedHat}
          onHatChange={setSelectedHat}
          restoredResult={restoredResult}
          onBeforeExternalRedirect={() => {
            skipUnloadWarningRef.current = true;
            window.setTimeout(() => {
              skipUnloadWarningRef.current = false;
            }, 3000);
          }}
          onRestart={startFreshQuiz}
          onHome={handleHome}
        />
      )}
    </div>
  );
}
