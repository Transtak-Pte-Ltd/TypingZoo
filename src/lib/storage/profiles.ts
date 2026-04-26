import type { UserProfile, LessonResult } from '@/types';

const PROFILES_KEY = 'tt_profiles';
const ACTIVE_PROFILE_KEY = 'tt_active_profile';

function readProfiles(): UserProfile[] {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as UserProfile[];
  } catch {
    return [];
  }
}

function writeProfiles(profiles: UserProfile[]): void {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

export function getAllProfiles(): UserProfile[] {
  return readProfiles();
}

export function getProfileById(id: string): UserProfile | undefined {
  return readProfiles().find((p) => p.id === id);
}

export function saveProfile(profile: UserProfile): void {
  const profiles = readProfiles();
  const idx = profiles.findIndex((p) => p.id === profile.id);
  if (idx >= 0) {
    profiles[idx] = profile;
  } else {
    profiles.push(profile);
  }
  writeProfiles(profiles);
}

export function deleteProfile(id: string): void {
  writeProfiles(readProfiles().filter((p) => p.id !== id));
  if (getActiveProfileId() === id) clearActiveProfileId();
}

export function getActiveProfileId(): string | null {
  return localStorage.getItem(ACTIVE_PROFILE_KEY);
}

export function setActiveProfileId(id: string): void {
  localStorage.setItem(ACTIVE_PROFILE_KEY, id);
}

export function clearActiveProfileId(): void {
  localStorage.removeItem(ACTIVE_PROFILE_KEY);
}

export function recordLessonResult(profileId: string, result: LessonResult): void {
  const profile = getProfileById(profileId);
  if (!profile) return;
  // Keep only the best result per lesson
  const existing = profile.results.findIndex((r) => r.lessonId === result.lessonId);
  if (existing >= 0) {
    if (result.stars >= profile.results[existing].stars) {
      profile.results[existing] = result;
    }
  } else {
    profile.results.push(result);
  }
  saveProfile(profile);
}

export function getBestResult(profileId: string, lessonId: string): LessonResult | undefined {
  return getProfileById(profileId)?.results.find((r) => r.lessonId === lessonId);
}

export function createProfile(name: string, avatar: string): UserProfile {
  const profile: UserProfile = {
    id: `profile_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name,
    avatar,
    createdAt: new Date().toISOString(),
    preferredLayout: 'en',
    results: [],
  };
  saveProfile(profile);
  return profile;
}
