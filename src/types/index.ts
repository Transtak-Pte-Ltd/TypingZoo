// ─── Keyboard ───────────────────────────────────────────────────────────────

export type LayoutId = 'en' | 'myanmar3';

export type Finger =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky'
  | 'thumb';

export interface KeyDef {
  /** Physical key code, e.g. "KeyA" */
  code: string;
  /** Label shown on the key (unshifted) */
  label: string;
  /** Label shown when Shift is held */
  shiftLabel?: string;
  /** Myanmar3 character (unshifted) */
  myanmarLabel?: string;
  /** Myanmar3 character (shifted) */
  myanmarShiftLabel?: string;
  finger: Finger;
  /** Column position for layout rendering (0-based, supports fractional offsets) */
  col: number;
  /** Row index 0 = number row, 1 = QWERTY, 2 = ASDF, 3 = ZXCV, 4 = Space */
  row: number;
  /** Width relative to a standard key (1.0 = standard) */
  width?: number;
  isSpecial?: boolean;
}

export interface KeyboardLayout {
  id: LayoutId;
  name: string;
  keys: KeyDef[];
}

// ─── Lessons ─────────────────────────────────────────────────────────────────

export type LessonCategory =
  | 'home-row'
  | 'top-row'
  | 'bottom-row'
  | 'numbers'
  | 'words'
  | 'sentences'
  | 'myanmar-consonants'
  | 'myanmar-vowels'
  | 'myanmar-words';

export interface LessonStep {
  /** The sequence of characters to type */
  chars: string;
  hint?: string;
}

export interface LessonDefinition {
  id: string;
  layoutId: LayoutId;
  title: string;
  description: string;
  category: LessonCategory;
  steps: LessonStep[];
  /** Keys highlighted for this lesson (codes) */
  focusKeys: string[];
  /** Finger guidance label shown to user */
  fingerHint?: string;
  /** 1-based order within its category */
  order: number;
}

// ─── Progress & Profiles ─────────────────────────────────────────────────────

export interface LessonResult {
  lessonId: string;
  completedAt: string; // ISO date string
  wpm: number;
  accuracy: number; // 0–100
  stars: number; // 1–3
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string; // emoji character
  createdAt: string;
  preferredLayout: LayoutId;
  results: LessonResult[];
}

// ─── Game ────────────────────────────────────────────────────────────────────

export type GameMode = 'word-match';

// ─── Scoring ─────────────────────────────────────────────────────────────────

export interface ScoreState {
  correctChars: number;
  totalChars: number;
  startedAt: number | null; // Date.now() timestamp
  wpm: number;
  accuracy: number;
}
