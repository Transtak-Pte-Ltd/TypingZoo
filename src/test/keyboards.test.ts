import { describe, it, expect } from 'vitest';
import { EN_CHAR_TO_CODE } from '@/lib/keyboards/en-qwerty';
import { MYANMAR_CHAR_TO_CODE } from '@/lib/keyboards/myanmar3';

describe('EN keyboard char-to-code map', () => {
  it('maps lowercase letters', () => {
    expect(EN_CHAR_TO_CODE['a']).toBe('KeyA');
    expect(EN_CHAR_TO_CODE['z']).toBe('KeyZ');
    expect(EN_CHAR_TO_CODE['m']).toBe('KeyM');
  });

  it('maps space', () => {
    expect(EN_CHAR_TO_CODE[' ']).toBe('Space');
  });
});

describe('Myanmar3 char-to-code map', () => {
  it('maps Myanmar consonant က to KeyA', () => {
    expect(MYANMAR_CHAR_TO_CODE['က']).toBe('KeyA');
  });

  it('maps space', () => {
    expect(MYANMAR_CHAR_TO_CODE[' ']).toBe('Space');
  });
});
