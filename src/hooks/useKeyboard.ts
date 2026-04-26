import { useMemo } from 'react';
import type { LayoutId } from '@/types';
import { EN_CHAR_TO_CODE } from '@/lib/keyboards/en-qwerty';
import { MYANMAR_CHAR_TO_CODE } from '@/lib/keyboards/myanmar3';

export interface UseKeyboardReturn {
  /** The key code to highlight for the given target character */
  highlightCode: string | null;
}

export function useKeyboard(layoutId: LayoutId, targetChar: string): UseKeyboardReturn {
  const highlightCode = useMemo(() => {
    if (!targetChar) return null;
    if (layoutId === 'en') {
      return EN_CHAR_TO_CODE[targetChar.toLowerCase()] ?? null;
    }
    return MYANMAR_CHAR_TO_CODE[targetChar] ?? null;
  }, [layoutId, targetChar]);

  return { highlightCode };
}
