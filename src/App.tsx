/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { BakingScreen } from './components/BakingScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { ResultScreen } from './components/ResultScreen';
import { SprinklesBackground } from './components/SprinklesBackground';
import { WelcomeScreen } from './components/WelcomeScreen';
import { bakeryAudio } from './utils/bakeryAudio';
import { loadSelectedHat, type HatId } from './utils/stickerBook';
import {
  CHAOTIC_QUESTIONS,
  QUIZ_QUESTIONS,
  calculateDessertResult,
  getDessertBySlug,
  shuffleOptions,
  type Dessert,
  type DessertId,
  type QuizMode,
  type QuizOption,
  type QuizQuestion,
} from './data/quizData';

type Screen = 'welcome' | 'quiz' | 'baking' | 'result';

function buildShuffledOptionMap(questions: QuizQuestion[]): Record<number, QuizOption[]> {
  const map: Record<number, QuizOption[]> = {};
  for (const question of questions) {
    map[question.id] = shuffleOptions(question.options);
  }
  return map;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [mode, setMode] = useState<QuizMode>('cozy');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, DessertId>>({});
  const answersRef = useRef<Record<number, DessertId>>({});
  const [shuffledOptions, setShuffledOptions] = useState<Record<number, QuizOption[]>>(
    () => buildShuffledOptionMap(QUIZ_QUESTIONS)
  );
  const [result, setResult] = useState<Dessert | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [selectedHat, setSelectedHat] = useState<HatId>(() => loadSelectedHat());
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

  const handleToggleSound = useCallback(() => {
    setSoundOn(bakeryAudio.toggle());
  }, []);

  const activeQuestions = mode === 'chaotic' ? CHAOTIC_QUESTIONS : QUIZ_QUESTIONS;

  const startFreshQuiz = useCallback(() => {
    const questions = mode === 'chaotic' ? CHAOTIC_QUESTIONS : QUIZ_QUESTIONS;
    answersRef.current = {};
    setShuffledOptions(buildShuffledOptionMap(questions));
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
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
      setResult(calculateDessertResult(answersRef.current, questions, mode));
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

  return (
    <div className="relative min-h-dvh w-full">
      {isChaotic && screen !== 'welcome' && <SprinklesBackground chaotic />}

      {/* Gentle opt-in cozy music & sound effects toggle */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-pressed={soundOn}
        aria-label={soundOn ? 'Turn bakery music and sounds off' : 'Turn bakery music and sounds on'}
        title={soundOn ? 'Mute bakery sounds' : isChaotic ? 'Play chaotic bakery tunes' : 'Play cozy café music'}
        className={`jelly-btn fixed top-4 right-4 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full border-[2.5px] border-[#4A2F27] px-3.5 py-2 font-display text-base font-semibold shadow-bakery-sm transition-colors duration-150 ${
          soundOn
            ? isChaotic
              ? 'bg-[#F2B8A8] text-[#4A2F27] hover:bg-[#F5C5B7]'
              : 'bg-[#C7D6B0] text-[#4A2F27] hover:bg-[#D5E1C2]'
            : 'bg-[#FFFBF2] text-[#6C4B40] hover:bg-[#F8E7C4] hover:text-[#4A2F27]'
        }`}
      >
        {soundOn ? (
          <Volume2 className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">
          {soundOn ? (isChaotic ? 'Chaos music on' : 'Cozy music on') : 'Music off'}
        </span>
      </button>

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
          options={shuffledOptions[activeQuestion.id] ?? activeQuestion.options}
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

      {screen === 'result' && result && (
        <ResultScreen
          dessert={result}
          mode={mode}
          challengerDessert={challengerDessert}
          selectedHat={selectedHat}
          onHatChange={setSelectedHat}
          onRestart={startFreshQuiz}
          onHome={handleHome}
        />
      )}
    </div>
  );
}
