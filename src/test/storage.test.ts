import { describe, it, expect, beforeEach } from 'vitest';
import {
  createProfile,
  getAllProfiles,
  getProfileById,
  deleteProfile,
  recordLessonResult,
  getBestResult,
  setActiveProfileId,
  getActiveProfileId,
  clearActiveProfileId,
} from '@/lib/storage/profiles';

// jsdom provides localStorage
beforeEach(() => {
  localStorage.clear();
});

describe('Profile storage', () => {
  it('creates and retrieves a profile', () => {
    const p = createProfile('Zara', '🐱');
    expect(p.name).toBe('Zara');
    expect(p.avatar).toBe('🐱');
    const found = getProfileById(p.id);
    expect(found).toBeDefined();
    expect(found?.name).toBe('Zara');
  });

  it('lists all profiles', () => {
    createProfile('A', '🐶');
    createProfile('B', '🐸');
    expect(getAllProfiles()).toHaveLength(2);
  });

  it('deletes a profile', () => {
    const p = createProfile('X', '🦊');
    deleteProfile(p.id);
    expect(getProfileById(p.id)).toBeUndefined();
  });

  it('records lesson result and retrieves best', () => {
    const p = createProfile('Maya', '🐼');
    recordLessonResult(p.id, {
      lessonId: 'en-home-1',
      completedAt: new Date().toISOString(),
      wpm: 20,
      accuracy: 85,
      stars: 2,
    });
    const best = getBestResult(p.id, 'en-home-1');
    expect(best?.wpm).toBe(20);
    expect(best?.stars).toBe(2);
  });

  it('keeps the best result when a higher star result is recorded', () => {
    const p = createProfile('Leo', '🦁');
    recordLessonResult(p.id, { lessonId: 'en-home-1', completedAt: '', wpm: 10, accuracy: 60, stars: 1 });
    recordLessonResult(p.id, { lessonId: 'en-home-1', completedAt: '', wpm: 40, accuracy: 95, stars: 3 });
    const best = getBestResult(p.id, 'en-home-1');
    expect(best?.stars).toBe(3);
  });

  it('does not downgrade a result with fewer stars', () => {
    const p = createProfile('Kai', '🐯');
    recordLessonResult(p.id, { lessonId: 'en-home-1', completedAt: '', wpm: 40, accuracy: 95, stars: 3 });
    recordLessonResult(p.id, { lessonId: 'en-home-1', completedAt: '', wpm: 10, accuracy: 50, stars: 1 });
    const best = getBestResult(p.id, 'en-home-1');
    expect(best?.stars).toBe(3);
  });
});

describe('Active profile persistence', () => {
  it('sets and gets active profile id', () => {
    setActiveProfileId('abc123');
    expect(getActiveProfileId()).toBe('abc123');
  });

  it('clears active profile id', () => {
    setActiveProfileId('abc123');
    clearActiveProfileId();
    expect(getActiveProfileId()).toBeNull();
  });
});
