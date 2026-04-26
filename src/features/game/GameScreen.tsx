import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLayoutContext } from '@/app/contexts';
import { Mascot } from '@/components/Mascot';
import { ScoreDisplay } from '@/components/ScoreDisplay';
import { useScoring } from '@/hooks/useScoring';
import { EN_LESSONS } from '@/lib/lessons/en-lessons';
import { MYANMAR3_LESSONS } from '@/lib/lessons/myanmar3-lessons';

// Collect all words from lessons
function getWordPool(layoutId: 'en' | 'myanmar3'): string[] {
  const lessons = layoutId === 'en' ? EN_LESSONS : MYANMAR3_LESSONS;
  const words: string[] = [];
  for (const lesson of lessons) {
    for (const step of lesson.steps) {
      for (const w of step.chars.split(/\s+/)) {
        const clean = w.replace(/[.,!?]/g, '').trim();
        if (clean.length >= 2 && clean.length <= 8) words.push(clean);
      }
    }
  }
  return [...new Set(words)];
}

function pickRandom<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  const result: T[] = [];
  for (let i = 0; i < n && copy.length > 0; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    result.push(copy.splice(idx, 1)[0]!);
  }
  return result;
}

const GAME_DURATION = 60; // seconds

export function GameScreen() {
  const { layoutId } = useLayoutContext();
  const navigate = useNavigate();
  const { score, recordKeystroke, reset: resetScore } = useScoring();

  const wordPool = getWordPool(layoutId);
  const [targetWord, setTargetWord] = useState<string>(() => pickRandom(wordPool, 1)[0] ?? '');
  const [choices, setChoices] = useState<string[]>([]);
  const [typed, setTyped] = useState('');
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [isOver, setIsOver] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const nextWord = useCallback(() => {
    const next = pickRandom(wordPool, 1)[0] ?? 'cat';
    const distractors = pickRandom(wordPool.filter((w) => w !== next), 3);
    const all = pickRandom([next, ...distractors], 4);
    setTargetWord(next);
    setChoices(all);
    setTyped('');
    setFeedback(null);
  }, [wordPool]);

  useEffect(() => {
    nextWord();
  }, [layoutId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Countdown timer
  useEffect(() => {
    if (!isRunning) return;
    if (timeLeft <= 0) {
      setIsRunning(false);
      setIsOver(true);
      return;
    }
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [isRunning, timeLeft]);

  const startGame = () => {
    resetScore();
    setTimeLeft(GAME_DURATION);
    setIsOver(false);
    setIsRunning(true);
    nextWord();
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleChoice = (word: string) => {
    if (!isRunning) return;
    const correct = word === targetWord;
    recordKeystroke(correct);
    setFeedback(correct ? 'correct' : 'wrong');
    if (correct) {
      setTimeout(() => nextWord(), 300);
    } else {
      setTimeout(() => setFeedback(null), 500);
    }
  };

  const handleTypedInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isRunning) return;
    const val = e.target.value;
    setTyped(val);
    if (val.toLowerCase() === targetWord.toLowerCase()) {
      recordKeystroke(true);
      setFeedback('correct');
      setTimeout(() => nextWord(), 300);
    }
  };

  const isMyanmar = layoutId === 'myanmar3';

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 flex flex-col">
      <header className="flex items-center justify-between p-4 bg-white/80 shadow-sm backdrop-blur-sm">
        <button onClick={() => navigate('/home')} className="text-gray-500 hover:text-gray-700 font-bold">
          ← Back
        </button>
        <div className="font-black text-gray-800 text-lg">🎮 Word Match</div>
        <ScoreDisplay wpm={score.wpm} accuracy={score.accuracy} />
      </header>

      <main className="flex-1 flex flex-col items-center justify-center gap-6 p-4 max-w-lg mx-auto w-full">
        {!isRunning && !isOver && (
          <div className="flex flex-col items-center gap-6">
            <Mascot mood="idle" size={120} />
            <p className="text-gray-600 text-center text-lg font-bold">
              Type the word shown, or tap the matching word!
            </p>
            <p className="text-gray-500 text-center text-sm">
              You have {GAME_DURATION} seconds. Go as fast as you can!
            </p>
            <button
              onClick={startGame}
              className="rounded-full bg-gradient-to-r from-orange-400 to-pink-500 px-10 py-4 text-xl font-black text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
            >
              Start! 🚀
            </button>
          </div>
        )}

        {isRunning && (
          <>
            {/* Timer */}
            <div className={`text-5xl font-black ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-gray-700'}`}>
              {timeLeft}s
            </div>

            {/* Target word */}
            <div className="w-full rounded-3xl bg-white shadow-xl p-6 flex flex-col items-center gap-4">
              <p className="text-gray-500 text-sm font-semibold uppercase">Type this word:</p>
              <div
                className={`text-4xl font-black tracking-wide ${feedback === 'correct' ? 'text-green-500' : feedback === 'wrong' ? 'text-red-400' : 'text-gray-800'}`}
                style={{ fontFamily: isMyanmar ? "'Noto Sans Myanmar', sans-serif" : undefined }}
              >
                {targetWord}
              </div>

              {/* Typed input */}
              <input
                ref={inputRef}
                value={typed}
                onChange={handleTypedInput}
                placeholder="Type here..."
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                className="w-full rounded-xl border-2 border-purple-200 px-4 py-2 text-xl text-center focus:border-purple-500 focus:outline-none"
                style={{ fontFamily: isMyanmar ? "'Noto Sans Myanmar', sans-serif" : undefined }}
              />
            </div>

            {/* Word choice buttons */}
            <div className="grid grid-cols-2 gap-3 w-full">
              {choices.map((word) => (
                <button
                  key={word}
                  onClick={() => handleChoice(word)}
                  className="rounded-2xl bg-white hover:bg-purple-50 border-2 border-purple-200 hover:border-purple-400 py-4 text-xl font-bold text-gray-800 transition-all hover:scale-105 active:scale-95 shadow"
                  style={{ fontFamily: isMyanmar ? "'Noto Sans Myanmar', sans-serif" : undefined }}
                >
                  {word}
                </button>
              ))}
            </div>
          </>
        )}

        {isOver && (
          <div className="flex flex-col items-center gap-6">
            <Mascot mood="happy" size={120} />
            <h2 className="text-3xl font-black text-gray-800">Time's up!</h2>
            <div className="bg-white rounded-3xl shadow-xl px-10 py-6 flex flex-col items-center gap-2">
              <div className="text-5xl font-black text-blue-600">{score.wpm} <span className="text-xl text-gray-500">WPM</span></div>
              <div className="text-2xl font-black text-purple-600">{score.accuracy}% <span className="text-sm text-gray-500">accuracy</span></div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={startGame}
                className="rounded-full bg-gradient-to-r from-orange-400 to-pink-500 px-8 py-3 text-lg font-black text-white shadow hover:scale-105 active:scale-95 transition-transform"
              >
                Play Again!
              </button>
              <button
                onClick={() => navigate('/home')}
                className="rounded-full border-2 border-purple-400 text-purple-600 px-8 py-3 text-lg font-bold hover:bg-purple-50 transition-colors"
              >
                Home
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
