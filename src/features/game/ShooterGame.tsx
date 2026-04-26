// ─── Word Zapper — kids' typing shooter ──────────────────────────────────────
// Bright sky theme: bunny hero zaps falling monsters with typed words.
import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLayoutContext } from '@/app/contexts';
import { EN_LESSONS } from '@/lib/lessons/en-lessons';
import { MYANMAR3_LESSONS } from '@/lib/lessons/myanmar3-lessons';
import type { LayoutId } from '@/types';

// ─── Monster definitions ──────────────────────────────────────────────────────
const MONSTERS = [
  { emoji: '👾', bg: 'bg-purple-400', ring: 'ring-purple-200' },
  { emoji: '🐛', bg: 'bg-green-400',  ring: 'ring-green-200'  },
  { emoji: '🦕', bg: 'bg-yellow-400', ring: 'ring-yellow-200' },
  { emoji: '🐙', bg: 'bg-pink-400',   ring: 'ring-pink-200'   },
  { emoji: '🦎', bg: 'bg-emerald-400',ring: 'ring-emerald-200'},
  { emoji: '🐡', bg: 'bg-blue-400',   ring: 'ring-blue-200'   },
  { emoji: '🦋', bg: 'bg-orange-400', ring: 'ring-orange-200' },
];

const CHEER_MESSAGES = ['Great! 🎉', 'Wow! ⭐', 'Amazing! 🌟', 'Super! 💫', 'Nice! 🔥', 'Cool! 🌈'];

// ─── Constants ────────────────────────────────────────────────────────────────
const MAX_LIVES = 3;
const TICK_MS = 50;
const AREA_HEIGHT = 440;
const GROUND_H = 56;
const INITIAL_SPEED = 0.8;
const SPEED_STEP = 0.12;
const INITIAL_SPAWN_MS = 2600;
const MIN_SPAWN_MS = 800;

// ─── Types ────────────────────────────────────────────────────────────────────
interface FallingWord {
  id: number;
  text: string;
  x: number;
  y: number;
  speed: number;
  monsterIdx: number;
  exploding: boolean;
}

interface FloatText {
  id: number;
  text: string;
  x: number;
  y: number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function buildWordPool(layoutId: LayoutId): string[] {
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

// Decorative drifting cloud (purely visual, no interaction)
function Cloud({ style }: { style: React.CSSProperties }) {
  return (
    <div className="absolute pointer-events-none select-none" style={style}>
      <svg width="90" height="40" viewBox="0 0 90 40" fill="white" opacity="0.85">
        <ellipse cx="45" cy="28" rx="40" ry="14" />
        <ellipse cx="30" cy="22" rx="20" ry="14" />
        <ellipse cx="58" cy="20" rx="18" ry="13" />
      </svg>
    </div>
  );
}

let _nextId = 1;
let _floatId = 1;

// ─── Component ────────────────────────────────────────────────────────────────
export function ShooterGame() {
  const { layoutId } = useLayoutContext();
  const navigate = useNavigate();

  const wordPool = useRef<string[]>([]);
  const wordsRef = useRef<FallingWord[]>([]);
  const livesRef = useRef(MAX_LIVES);
  const destroyedRef = useRef(0);
  const streakRef = useRef(0);
  const spawnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const comboTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [words, setWords] = useState<FallingWord[]>([]);
  const [typed, setTyped] = useState('');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [wordsDestroyed, setWordsDestroyed] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [streak, setStreak] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'running' | 'over'>('idle');
  const [floatTexts, setFloatTexts] = useState<FloatText[]>([]);
  const [groundShaking, setGroundShaking] = useState(false);
  const [missPos, setMissPos] = useState<{ x: number; key: number } | null>(null);
  const [comboVisible, setComboVisible] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // Keep wordsRef in sync so handleInput can read latest without stale closure
  useEffect(() => { wordsRef.current = words; }, [words]);
  useEffect(() => { wordPool.current = buildWordPool(layoutId); }, [layoutId]);

  const stopTimers = useCallback(() => {
    if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null; }
    if (spawnTimerRef.current) { clearTimeout(spawnTimerRef.current); spawnTimerRef.current = null; }
  }, []);

  const spawnNextWord = useCallback(() => {
    if (wordPool.current.length === 0) return;
    const pool = wordPool.current;
    const text = pool[Math.floor(Math.random() * pool.length)]!;
    const speed = INITIAL_SPEED + Math.floor(destroyedRef.current / 5) * SPEED_STEP;
    const word: FallingWord = {
      id: _nextId++,
      text,
      x: 4 + Math.random() * 68,
      y: -70,
      speed,
      monsterIdx: Math.floor(Math.random() * MONSTERS.length),
      exploding: false,
    };
    setWords(prev => [...prev, word]);
    const delay = Math.max(MIN_SPAWN_MS, INITIAL_SPAWN_MS - destroyedRef.current * 30);
    spawnTimerRef.current = setTimeout(spawnNextWord, delay);
  }, []);

  const startGame = useCallback(() => {
    stopTimers();
    _nextId = 1;
    _floatId = 1;
    livesRef.current = MAX_LIVES;
    destroyedRef.current = 0;
    streakRef.current = 0;
    setWords([]);
    setFloatTexts([]);
    setTyped('');
    setScore(0);
    setLives(MAX_LIVES);
    setWordsDestroyed(0);
    setBestCombo(0);
    setStreak(0);
    setGroundShaking(false);
    setMissPos(null);
    setComboVisible(false);
    setPhase('running');
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [stopTimers]);

  // Game tick: move words down + detect misses
  useEffect(() => {
    if (phase !== 'running') return;

    tickRef.current = setInterval(() => {
      setWords(prev => {
        let livesLost = 0;
        const misses: number[] = [];
        const next = prev
          .filter(w => {
            if (w.exploding) return true;
            if (w.y > AREA_HEIGHT - GROUND_H) {
              livesLost++;
              misses.push(w.x);
              streakRef.current = 0;
              setStreak(0);
              return false;
            }
            return true;
          })
          .map(w => w.exploding ? w : { ...w, y: w.y + w.speed });

        if (livesLost > 0) {
          livesRef.current = Math.max(0, livesRef.current - livesLost);
          setLives(livesRef.current);
          setGroundShaking(true);
          setTimeout(() => setGroundShaking(false), 320);
          if (misses[0] !== undefined) {
            setMissPos({ x: misses[0], key: Date.now() });
          }
          if (livesRef.current <= 0) setPhase('over');
        }
        return next;
      });
    }, TICK_MS);

    spawnNextWord();
    return () => stopTimers();
  }, [phase, spawnNextWord, stopTimers]);

  useEffect(() => { if (phase === 'over') stopTimers(); }, [phase, stopTimers]);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTyped(val);

    const match = wordsRef.current.find(
      w => !w.exploding && w.text.toLowerCase() === val.toLowerCase()
    );
    if (!match) return;

    setWords(prev => prev.map(w => w.id === match.id ? { ...w, exploding: true } : w));

    const points = match.text.length * 10;
    setScore(s => s + points);

    // Streak / combo tracking
    streakRef.current += 1;
    const newStreak = streakRef.current;
    setStreak(newStreak);
    setBestCombo(prev => Math.max(prev, newStreak));

    if (newStreak >= 3) {
      setComboVisible(true);
      if (comboTimerRef.current) clearTimeout(comboTimerRef.current);
      comboTimerRef.current = setTimeout(() => setComboVisible(false), 1000);
    }

    destroyedRef.current += 1;
    setWordsDestroyed(destroyedRef.current);

    // Floating cheer message
    const cheer = CHEER_MESSAGES[Math.floor(Math.random() * CHEER_MESSAGES.length)]!;
    const fid = _floatId++;
    const approxX = Math.min((match.x / 100) * 580, 500);
    setFloatTexts(prev => [...prev, { id: fid, text: cheer, x: approxX, y: match.y }]);
    setTimeout(() => setFloatTexts(prev => prev.filter(f => f.id !== fid)), 720);

    setTimeout(() => {
      setWords(prev => prev.filter(w => w.id !== match.id));
      setTyped('');
    }, 380);
  }, []);

  const isMyanmar = layoutId === 'myanmar3';
  const level = Math.floor(destroyedRef.current / 5) + 1;
  const happyEnding = score >= 50;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-200 to-sky-100 flex flex-col">
      {/* ── Header ── */}
      <header className="flex items-center justify-between px-4 py-2 bg-white/60 backdrop-blur border-b border-sky-200 shadow-sm">
        <button
          onClick={() => { stopTimers(); navigate('/home'); }}
          className="text-sky-600 hover:text-sky-900 font-bold text-sm transition-colors"
          aria-label="Back to home"
        >
          ← Home
        </button>
        <div className="font-black text-2xl text-sky-700 tracking-wide">🐰 Word Zapper</div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-yellow-100 rounded-full px-3 py-0.5 border border-yellow-300">
            <span className="text-xl">⭐</span>
            <span className="font-black text-yellow-700 text-xl">{score}</span>
          </div>
          <div className="flex gap-0.5" aria-label={`${lives} lives remaining`}>
            {Array.from({ length: MAX_LIVES }).map((_, i) => (
              <span key={i} className={`text-xl transition-all duration-300 ${i < lives ? 'opacity-100' : 'opacity-20 grayscale'}`}>
                🥕
              </span>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center px-3 pt-3 pb-4 gap-3">
        {/* ── Arena ── */}
        <div
          className="relative w-full max-w-2xl rounded-3xl border-4 border-sky-300 bg-gradient-to-b from-sky-200 to-sky-100 overflow-hidden shadow-xl"
          style={{ height: AREA_HEIGHT }}
        >
          {/* Sun */}
          <div className="absolute top-3 left-4 text-4xl select-none pointer-events-none">☀️</div>

          {/* Drifting clouds */}
          <Cloud style={{ top: 18, left: -90, animationName: 'cloudDrift', animationDuration: '18s', animationTimingFunction: 'linear', animationIterationCount: 'infinite' }} />
          <Cloud style={{ top: 60, left: -90, animationName: 'cloudDrift', animationDuration: '25s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: '-9s' }} />
          <Cloud style={{ top: 14, left: -90, animationName: 'cloudDrift', animationDuration: '32s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: '-20s' }} />

          {/* Level badge */}
          {phase === 'running' && (
            <div className="absolute top-3 right-3 bg-white/80 rounded-full px-3 py-1 text-sm font-black text-sky-600 border border-sky-200">
              Lvl {level}
            </div>
          )}

          {/* Combo banner */}
          {comboVisible && (
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 z-20 pointer-events-none animate-bounce-in">
              <div className="bg-orange-400 text-white font-black text-xl px-6 py-2 rounded-full shadow-lg border-2 border-orange-200 whitespace-nowrap">
                🔥 Combo ×{streak}!
              </div>
            </div>
          )}

          {/* Falling monsters */}
          {words.map(word => {
            const monster = MONSTERS[word.monsterIdx]!;
            const matchLen = typed && !word.exploding
              ? word.text.toLowerCase().startsWith(typed.toLowerCase()) ? typed.length : 0
              : 0;
            const isTargeted = matchLen > 0;
            return (
              <div
                key={word.id}
                className={`absolute flex flex-col items-center select-none pointer-events-none ${
                  word.exploding ? 'animate-burst' : isTargeted ? 'animate-monster-wobble' : ''
                }`}
                style={{ left: `${word.x}%`, top: word.y, zIndex: 10 }}
              >
                <div className={`text-5xl leading-none ${word.exploding ? 'scale-150' : ''}`}>
                  {word.exploding ? '✨' : monster.emoji}
                </div>
                {!word.exploding && (
                  <div
                    className={`mt-1 px-3 py-1 rounded-full text-base font-black text-white shadow-md ${monster.bg} ${
                      isTargeted ? `ring-2 ${monster.ring} scale-110` : ''
                    }`}
                    style={{ fontFamily: isMyanmar ? "'Noto Sans Myanmar', sans-serif" : undefined }}
                  >
                    {isTargeted ? (
                      <>
                        <span className="text-yellow-100 underline underline-offset-1">{word.text.slice(0, matchLen)}</span>
                        {word.text.slice(matchLen)}
                      </>
                    ) : word.text}
                  </div>
                )}
                {word.exploding && <div className="text-4xl animate-burst">⭐</div>}
              </div>
            );
          })}

          {/* Floating cheer labels */}
          {floatTexts.map(ft => (
            <div
              key={ft.id}
              className="absolute font-black text-lg text-white drop-shadow-md pointer-events-none animate-float-up z-20 whitespace-nowrap"
              style={{ left: ft.x, top: ft.y + 20 }}
            >
              {ft.text}
            </div>
          ))}

          {/* Grass ground strip with bunny hero */}
          <div
            className={`absolute bottom-0 left-0 right-0 flex items-end justify-between px-4 pb-1 ${groundShaking ? 'animate-ground-shake' : ''}`}
            style={{ height: GROUND_H, background: 'linear-gradient(to bottom, #86efac, #4ade80)' }}
          >
            <span className="text-xl select-none pointer-events-none">🌸</span>
            <div className="flex flex-col items-center select-none pointer-events-none">
              <div className="text-3xl leading-none">🐰</div>
            </div>
            <span className="text-xl select-none pointer-events-none">🌼</span>
          </div>

          {/* Miss flash */}
          {missPos && (
            <div
              key={missPos.key}
              className="absolute font-black text-red-600 text-base animate-miss-flash pointer-events-none z-20"
              style={{ left: `${missPos.x}%`, bottom: GROUND_H + 4 }}
            >
              Miss! 💨
            </div>
          )}

          {/* ── Idle overlay ── */}
          {phase === 'idle' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-sky-50/80 rounded-3xl z-30">
              <div className="flex items-end gap-2 text-5xl select-none">
                <span>🐰</span>
                <span className="text-3xl">⚡</span>
                <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>👾</span>
                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🐛</span>
                <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>🦕</span>
              </div>
              <div className="text-center px-6">
                <p className="font-black text-sky-700 text-2xl">Monsters are stealing words!</p>
                <p className="text-sky-600 text-base mt-1">Type the word on each monster to zap it! 🌟</p>
              </div>
              <button
                onClick={startGame}
                className="rounded-full bg-gradient-to-r from-green-400 to-emerald-500 px-10 py-4 text-xl font-black text-white shadow-lg hover:scale-110 active:scale-95 transition-transform animate-bounce-in border-2 border-green-200"
              >
                Play! 🚀
              </button>
              <div className="flex gap-3 text-sm text-sky-500">
                <span>🥕 ×3 lives</span><span>•</span>
                <span>🔥 combos</span><span>•</span>
                <span>⭐ score</span>
              </div>
            </div>
          )}

          {/* ── Game Over overlay ── */}
          {phase === 'over' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-sky-50/90 rounded-3xl z-30">
              <div className="text-6xl select-none">{happyEnding ? '🎉' : '😢'}</div>
              <div className="font-black text-3xl text-sky-800">
                {happyEnding ? 'Amazing job!' : 'Try again!'}
              </div>
              <div className="grid grid-cols-3 gap-3 text-center bg-white/70 rounded-2xl px-6 py-3 border border-sky-200 shadow">
                <div>
                  <div className="text-3xl font-black text-yellow-500">⭐ {score}</div>
                  <div className="text-sm text-sky-600 font-semibold">Score</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-emerald-500">{wordsDestroyed}</div>
                  <div className="text-sm text-sky-600 font-semibold">Zapped</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-orange-500">🔥 {bestCombo}</div>
                  <div className="text-sm text-sky-600 font-semibold">Best Combo</div>
                </div>
              </div>
              <div className="flex gap-3 mt-1">
                <button
                  onClick={startGame}
                  className="rounded-full bg-gradient-to-r from-green-400 to-emerald-500 px-7 py-3 text-xl font-black text-white shadow-lg hover:scale-105 active:scale-95 transition-transform border-2 border-green-200"
                >
                  Play Again! 🚀
                </button>
                <button
                  onClick={() => navigate('/home')}
                  className="rounded-full border-2 border-sky-400 text-sky-600 px-5 py-3 text-xl font-bold hover:bg-sky-100 transition-colors"
                >
                  Home
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── Typing input ── */}
        {phase === 'running' && (
          <div className="w-full max-w-2xl flex flex-col items-center gap-1">
            <input
              ref={inputRef}
              value={typed}
              onChange={handleInput}
              placeholder="Type the monster's word…"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Type a falling word to zap the monster"
              className="w-full rounded-2xl bg-white border-2 border-sky-300 px-6 py-4 text-2xl text-center text-sky-900 placeholder-sky-300 focus:border-emerald-400 focus:outline-none transition-colors shadow font-semibold"
              style={{ fontFamily: isMyanmar ? "'Noto Sans Myanmar', sans-serif" : undefined }}
            />
            <p className="text-sky-400 text-xs">Type the exact word on a monster to zap it!</p>
          </div>
        )}
      </main>
    </div>
  );
}
