import { useState, useCallback, useRef } from 'react';
import type { ScoreState } from '@/types';

const INITIAL: ScoreState = {
  correctChars: 0,
  totalChars: 0,
  startedAt: null,
  wpm: 0,
  accuracy: 100,
};

export interface UseScoringReturn {
  score: ScoreState;
  recordKeystroke: (correct: boolean) => void;
  reset: () => void;
}

export function useScoring(): UseScoringReturn {
  const [score, setScore] = useState<ScoreState>(INITIAL);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const recordKeystroke = useCallback((correct: boolean) => {
    setScore((prev) => {
      const now = Date.now();
      const startedAt = prev.startedAt ?? now;
      const correctChars = prev.correctChars + (correct ? 1 : 0);
      const totalChars = prev.totalChars + 1;

      const elapsedMinutes = (now - startedAt) / 60_000;
      const wpm = elapsedMinutes > 0 ? Math.round(correctChars / 5 / elapsedMinutes) : 0;
      const accuracy = Math.round((correctChars / totalChars) * 100);

      return { correctChars, totalChars, startedAt, wpm, accuracy };
    });
  }, []);

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setScore(INITIAL);
  }, []);

  return { score, recordKeystroke, reset };
}

/** Compute star rating: 3 = ≥90% acc + ≥30 wpm, 2 = ≥70% acc, 1 = completed */
export function computeStars(accuracy: number, wpm: number): number {
  if (accuracy >= 90 && wpm >= 30) return 3;
  if (accuracy >= 70) return 2;
  return 1;
}
