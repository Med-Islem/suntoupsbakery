/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useRef, useState } from 'react';
import { BakingScreen } from './components/BakingScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { ResultScreen } from './components/ResultScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import {
  CHAOTIC_QUESTIONS,
  QUIZ_QUESTIONS,
  calculateDessertResult,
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
      setResult(calculateDessertResult(answersRef.current, questions));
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

  return (
    <div className="min-h-dvh w-full">
      {screen === 'welcome' && (
        <WelcomeScreen
          mode={mode}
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
          onRestart={startFreshQuiz}
          onHome={handleHome}
        />
      )}
    </div>
  );
}
