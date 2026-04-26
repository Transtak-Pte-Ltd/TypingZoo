/**
 * Myanmar3 keyboard layout mapping.
 *
 * Myanmar3 is the most widely used Myanmar keyboard layout on Windows.
 * Each physical key maps to a Myanmar Unicode character.
 *
 * Unicode block: U+1000–U+109F (Myanmar)
 * Reference: https://www.unicode.org/charts/PDF/U1000.pdf
 */
import type { KeyboardLayout, KeyDef } from '@/types';

// Row 1 (QWERTY row) — Myanmar3 unshifted / shifted
const row1: KeyDef[] = [
  { code: 'KeyQ', label: 'Q', shiftLabel: 'Q', myanmarLabel: 'ဆ', myanmarShiftLabel: 'ဈ', finger: 'left-pinky',   col: 1.5,  row: 1 },
  { code: 'KeyW', label: 'W', shiftLabel: 'W', myanmarLabel: 'တ', myanmarShiftLabel: 'ထ', finger: 'left-ring',    col: 2.5,  row: 1 },
  { code: 'KeyE', label: 'E', shiftLabel: 'E', myanmarLabel: 'န', myanmarShiftLabel: 'ဏ', finger: 'left-middle',  col: 3.5,  row: 1 },
  { code: 'KeyR', label: 'R', shiftLabel: 'R', myanmarLabel: 'မ', myanmarShiftLabel: 'ဣ', finger: 'left-index',   col: 4.5,  row: 1 },
  { code: 'KeyT', label: 'T', shiftLabel: 'T', myanmarLabel: 'အ', myanmarShiftLabel: 'ဤ', finger: 'left-index',   col: 5.5,  row: 1 },
  { code: 'KeyY', label: 'Y', shiftLabel: 'Y', myanmarLabel: 'ာ', myanmarShiftLabel: 'ဥ', finger: 'right-index',  col: 6.5,  row: 1 },
  { code: 'KeyU', label: 'U', shiftLabel: 'U', myanmarLabel: 'ိ', myanmarShiftLabel: 'ဦ', finger: 'right-index',  col: 7.5,  row: 1 },
  { code: 'KeyI', label: 'I', shiftLabel: 'I', myanmarLabel: 'ု', myanmarShiftLabel: 'ဧ', finger: 'right-middle', col: 8.5,  row: 1 },
  { code: 'KeyO', label: 'O', shiftLabel: 'O', myanmarLabel: 'ေ', myanmarShiftLabel: 'ဩ', finger: 'right-ring',   col: 9.5,  row: 1 },
  { code: 'KeyP', label: 'P', shiftLabel: 'P', myanmarLabel: 'ပ', myanmarShiftLabel: 'ဖ', finger: 'right-pinky',  col: 10.5, row: 1 },
  { code: 'BracketLeft',  label: '[', shiftLabel: '{', myanmarLabel: '၊', myanmarShiftLabel: '၌', finger: 'right-pinky', col: 11.5, row: 1 },
  { code: 'BracketRight', label: ']', shiftLabel: '}', myanmarLabel: '။', myanmarShiftLabel: '၍', finger: 'right-pinky', col: 12.5, row: 1 },
];

// Row 2 (ASDF home row) — Myanmar3 unshifted / shifted
const row2: KeyDef[] = [
  { code: 'KeyA', label: 'A', shiftLabel: 'A', myanmarLabel: 'က', myanmarShiftLabel: 'ကျ', finger: 'left-pinky',   col: 1.75, row: 2 },
  { code: 'KeyS', label: 'S', shiftLabel: 'S', myanmarLabel: 'သ', myanmarShiftLabel: 'ဿ', finger: 'left-ring',    col: 2.75, row: 2 },
  { code: 'KeyD', label: 'D', shiftLabel: 'D', myanmarLabel: 'ဒ', myanmarShiftLabel: 'ဍ', finger: 'left-middle',  col: 3.75, row: 2 },
  { code: 'KeyF', label: 'F', shiftLabel: 'F', myanmarLabel: 'ပ', myanmarShiftLabel: 'ဖ', finger: 'left-index',   col: 4.75, row: 2 },
  { code: 'KeyG', label: 'G', shiftLabel: 'G', myanmarLabel: 'ဂ', myanmarShiftLabel: 'ဃ', finger: 'left-index',   col: 5.75, row: 2 },
  { code: 'KeyH', label: 'H', shiftLabel: 'H', myanmarLabel: 'ျ', myanmarShiftLabel: 'ြ', finger: 'right-index',  col: 6.75, row: 2 },
  { code: 'KeyJ', label: 'J', shiftLabel: 'J', myanmarLabel: 'ာ', myanmarShiftLabel: 'ြာ', finger: 'right-index', col: 7.75, row: 2 },
  { code: 'KeyK', label: 'K', shiftLabel: 'K', myanmarLabel: 'ိ', myanmarShiftLabel: 'ိ', finger: 'right-middle', col: 8.75, row: 2 },
  { code: 'KeyL', label: 'L', shiftLabel: 'L', myanmarLabel: 'လ', myanmarShiftLabel: 'ဠ', finger: 'right-ring',   col: 9.75, row: 2 },
  { code: 'Semicolon', label: ';', shiftLabel: ':', myanmarLabel: '၎', myanmarShiftLabel: '႟', finger: 'right-pinky', col: 10.75, row: 2 },
  { code: 'Quote', label: "'", shiftLabel: '"', myanmarLabel: '်', myanmarShiftLabel: 'ာ', finger: 'right-pinky', col: 11.75, row: 2 },
];

// Row 3 (ZXCV bottom row) — Myanmar3 unshifted / shifted
const row3: KeyDef[] = [
  { code: 'KeyZ', label: 'Z', shiftLabel: 'Z', myanmarLabel: 'ဇ', myanmarShiftLabel: 'ဈ', finger: 'left-pinky',   col: 2.25, row: 3 },
  { code: 'KeyX', label: 'X', shiftLabel: 'X', myanmarLabel: 'စ', myanmarShiftLabel: 'ဆ', finger: 'left-ring',    col: 3.25, row: 3 },
  { code: 'KeyC', label: 'C', shiftLabel: 'C', myanmarLabel: 'ခ', myanmarShiftLabel: 'ဆ', finger: 'left-middle',  col: 4.25, row: 3 },
  { code: 'KeyV', label: 'V', shiftLabel: 'V', myanmarLabel: 'ဗ', myanmarShiftLabel: 'ဘ', finger: 'left-index',   col: 5.25, row: 3 },
  { code: 'KeyB', label: 'B', shiftLabel: 'B', myanmarLabel: 'ဘ', myanmarShiftLabel: 'ဗ', finger: 'left-index',   col: 6.25, row: 3 },
  { code: 'KeyN', label: 'N', shiftLabel: 'N', myanmarLabel: 'နှ', myanmarShiftLabel: 'ည', finger: 'right-index',  col: 7.25, row: 3 },
  { code: 'KeyM', label: 'M', shiftLabel: 'M', myanmarLabel: 'မ', myanmarShiftLabel: 'ရ', finger: 'right-index',  col: 8.25, row: 3 },
  { code: 'Comma',  label: ',', shiftLabel: '<', myanmarLabel: '၊', myanmarShiftLabel: '«', finger: 'right-middle', col: 9.25, row: 3 },
  { code: 'Period', label: '.', shiftLabel: '>', myanmarLabel: '။', myanmarShiftLabel: '»', finger: 'right-ring',   col: 10.25, row: 3 },
  { code: 'Slash',  label: '/', shiftLabel: '?', myanmarLabel: '/', myanmarShiftLabel: '?', finger: 'right-pinky',  col: 11.25, row: 3 },
];

const row4: KeyDef[] = [
  { code: 'Space', label: 'Space', myanmarLabel: ' ', finger: 'thumb', col: 3.75, row: 4, width: 7.5 },
];

// Special keys shared with EN layout
const specialKeys: KeyDef[] = [
  { code: 'Backspace', label: '⌫',    finger: 'right-pinky', col: 13,   row: 0, width: 2,    isSpecial: true },
  { code: 'Tab',       label: 'Tab',  finger: 'left-pinky',  col: 0,    row: 1, width: 1.5,  isSpecial: true },
  { code: 'CapsLock',  label: 'Caps', finger: 'left-pinky',  col: 0,    row: 2, width: 1.75, isSpecial: true },
  { code: 'Enter',     label: '↵',    finger: 'right-pinky', col: 12.75,row: 2, width: 2.25, isSpecial: true },
  { code: 'ShiftLeft', label: 'Shift',finger: 'left-pinky',  col: 0,    row: 3, width: 2.25, isSpecial: true },
  { code: 'ShiftRight',label: 'Shift',finger: 'right-pinky', col: 12.25,row: 3, width: 2.75, isSpecial: true },
];

export const MYANMAR3_LAYOUT: KeyboardLayout = {
  id: 'myanmar3',
  name: 'Myanmar3',
  keys: [...specialKeys, ...row1, ...row2, ...row3, ...row4],
};

/** Map from Myanmar character → key code (unshifted) */
export const MYANMAR_CHAR_TO_CODE: Record<string, string> = { ' ': 'Space' };
for (const key of MYANMAR3_LAYOUT.keys) {
  if (!key.isSpecial) {
    if (key.myanmarLabel) MYANMAR_CHAR_TO_CODE[key.myanmarLabel] = key.code;
  }
}
