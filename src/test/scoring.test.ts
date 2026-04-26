import { describe, it, expect } from 'vitest';
import { computeStars } from '@/hooks/useScoring';

describe('computeStars', () => {
  it('returns 3 stars for high accuracy and speed', () => {
    expect(computeStars(95, 35)).toBe(3);
  });

  it('returns 2 stars for decent accuracy', () => {
    expect(computeStars(75, 20)).toBe(2);
  });

  it('returns 1 star for low accuracy', () => {
    expect(computeStars(50, 10)).toBe(1);
  });

  it('requires both accuracy ≥90 and wpm ≥30 for 3 stars', () => {
    expect(computeStars(95, 25)).toBe(2); // good accuracy, slow
    expect(computeStars(65, 40)).toBe(1); // fast, bad accuracy
  });
});
