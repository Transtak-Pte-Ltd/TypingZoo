import { useEffect, useRef, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLesson } from '@/hooks/useLesson';
import { useKeyboard } from '@/hooks/useKeyboard';
import { useScoring, computeStars } from '@/hooks/useScoring';
import { useProfileContext, useLayoutContext } from '@/app/contexts';
import { KeyboardDisplay } from '@/components/KeyboardDisplay';
import { TypingArea } from '@/components/TypingArea';
import { ProgressBar } from '@/components/ProgressBar';
import { ScoreDisplay } from '@/components/ScoreDisplay';
import { CelebrationOverlay } from '@/components/CelebrationOverlay';
import { Mascot } from '@/components/Mascot';
import { EN_QWERTY_LAYOUT } from '@/lib/keyboards/en-qwerty';
import { MYANMAR3_LAYOUT } from '@/lib/keyboards/myanmar3';
import { EN_LESSONS } from '@/lib/lessons/en-lessons';
import { MYANMAR3_LESSONS } from '@/lib/lessons/myanmar3-lessons';
import { recordLessonResult } from '@/lib/storage/profiles';

export function LessonScreen() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { layoutId } = useLayoutContext();
  const { activeProfile } = useProfileContext();
  const navigate = useNavigate();

  const allLessons = [...EN_LESSONS, ...MYANMAR3_LESSONS];
  const lesson = allLessons.find((l) => l.id === lessonId);

  const lessonState = useLesson(lesson ?? EN_LESSONS[0]!);
  const { highlightCode } = useKeyboard(lesson?.layoutId ?? layoutId, lessonState.currentChar);
  const { score, recordKeystroke } = useScoring();

  const inputRef = useRef<HTMLInputElement>(null);
  const isMyanmar = (lesson?.layoutId ?? layoutId) === 'myanmar3';
  const layout = isMyanmar ? MYANMAR3_LAYOUT : EN_QWERTY_LAYOUT;

  // Save result when lesson completes
  const resultSavedRef = useRef(false);
  useEffect(() => {
    if (lessonState.isComplete && !resultSavedRef.current && lesson) {
      resultSavedRef.current = true;
      if (activeProfile) {
        recordLessonResult(activeProfile.id, {
          lessonId: lesson.id,
          completedAt: new Date().toISOString(),
          wpm: score.wpm,
          accuracy: score.accuracy,
          stars: computeStars(score.accuracy, score.wpm),
        });
      }
    }
  }, [lessonState.isComplete, lesson, activeProfile, score.wpm, score.accuracy]);

  // Focus hidden input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleInput = useCallback((e: React.FormEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const val = input.value;
    if (!val) return;

    // For Myanmar, we get composed characters; for EN, single chars
    for (const ch of val) {
      lessonState.submitChar(ch);
      recordKeystroke(ch === lessonState.currentChar);
    }
    input.value = '';
  }, [lessonState, recordKeystroke]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isMyanmar) return; // Let input event handle it
    if (e.key === ' ') {
      e.preventDefault();
      lessonState.submitChar(' ');
      recordKeystroke(' ' === lessonState.currentChar);
    }
  }, [isMyanmar, lessonState, recordKeystroke]);

  const handleCelebrationClose = () => {
    navigate('/home');
  };

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Lesson not found.</p>
          <button onClick={() => navigate('/home')} className="text-purple-500 font-bold">← Go home</button>
        </div>
      </div>
    );
  }

  const mascotMood = lessonState.isComplete ? 'happy' : lessonState.lastCorrect === false ? 'sad' : 'idle';
  const stars = computeStars(score.accuracy, score.wpm);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-white/80 shadow-sm backdrop-blur-sm">
        <button onClick={() => navigate('/home')} className="text-gray-500 hover:text-gray-700 font-bold">
          ← Back
        </button>
        <div className="flex flex-col items-center">
          <div className="font-black text-gray-800">{lesson.title}</div>
          {lesson.fingerHint && (
            <div className="text-xs text-gray-500">{lesson.fingerHint}</div>
          )}
        </div>
        <ScoreDisplay wpm={score.wpm} accuracy={score.accuracy} />
      </header>

      <main className="flex-1 flex flex-col items-center justify-center gap-6 p-4 max-w-3xl mx-auto w-full">
        {/* Mascot */}
        <Mascot mood={mascotMood} size={80} />

        {/* Progress */}
        <div className="w-full">
          <ProgressBar completed={lessonState.completedChars} total={lessonState.totalChars} />
        </div>

        {/* Step hint */}
        {lesson.steps[lessonState.stepIndex]?.hint && (
          <p className="text-gray-500 text-sm italic">{lesson.steps[lessonState.stepIndex].hint}</p>
        )}

        {/* Typing area */}
        <div className="w-full">
          <TypingArea
            currentStep={lessonState.currentStep}
            charIndex={lessonState.charIndex}
            lastCorrect={lessonState.lastCorrect}
            isMyanmar={isMyanmar}
          />
        </div>

        {/* Hidden input to capture keystrokes */}
        <input
          ref={inputRef}
          aria-label="Type here"
          className="opacity-0 absolute pointer-events-none w-0 h-0"
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />

        {/* Tap to focus */}
        <button
          onClick={() => inputRef.current?.focus()}
          className="text-xs text-gray-400 hover:text-gray-600"
        >
          Tap here to type →
        </button>

        {/* Keyboard Display */}
        <div className="w-full overflow-x-auto">
          <KeyboardDisplay
            layout={layout}
            highlightCode={highlightCode}
            useMyanmar={isMyanmar}
          />
        </div>
      </main>

      <CelebrationOverlay
        show={lessonState.isComplete}
        stars={stars}
        onClose={handleCelebrationClose}
      />
    </div>
  );
}
