import { useState, useCallback, useRef } from 'react';
import type { LessonDefinition } from '@/types';

export interface LessonState {
  stepIndex: number;
  charIndex: number;
  currentChar: string;
  currentStep: string;
  totalChars: number;
  completedChars: number;
  isComplete: boolean;
  lastCorrect: boolean | null;
}

export interface UseLessonReturn extends LessonState {
  submitChar: (char: string) => void;
  reset: () => void;
}

function buildState(lesson: LessonDefinition, stepIndex: number, charIndex: number): LessonState {
  const allChars = lesson.steps.flatMap((s) => s.chars.split(''));
  const totalChars = allChars.length;

  let completedChars = 0;
  for (let s = 0; s < stepIndex; s++) {
    completedChars += lesson.steps[s].chars.length;
  }
  completedChars += charIndex;

  const currentStep = lesson.steps[stepIndex]?.chars ?? '';
  const currentChar = currentStep[charIndex] ?? '';

  return {
    stepIndex,
    charIndex,
    currentChar,
    currentStep,
    totalChars,
    completedChars,
    isComplete: stepIndex >= lesson.steps.length,
    lastCorrect: null,
  };
}

export function useLesson(lesson: LessonDefinition): UseLessonReturn {
  const [stepIndex, setStepIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const lessonRef = useRef(lesson);
  lessonRef.current = lesson;

  const baseState = buildState(lesson, stepIndex, charIndex);

  const submitChar = useCallback((char: string) => {
    const current = lessonRef.current;
    if (stepIndex >= current.steps.length) return;

    const step = current.steps[stepIndex].chars;
    const expected = step[charIndex];

    if (char === expected) {
      setLastCorrect(true);
      const nextCharIndex = charIndex + 1;
      if (nextCharIndex >= step.length) {
        // Advance to next step
        setStepIndex((s) => s + 1);
        setCharIndex(0);
      } else {
        setCharIndex(nextCharIndex);
      }
    } else {
      setLastCorrect(false);
    }
  }, [stepIndex, charIndex]);

  const reset = useCallback(() => {
    setStepIndex(0);
    setCharIndex(0);
    setLastCorrect(null);
  }, []);

  return { ...baseState, lastCorrect, submitChar, reset };
}
