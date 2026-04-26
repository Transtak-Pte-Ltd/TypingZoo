import { useState, useEffect, useCallback } from 'react';
import type { UserProfile, LayoutId } from '@/types';
import {
  getAllProfiles,
  getActiveProfileId,
  setActiveProfileId,
  clearActiveProfileId,
  saveProfile,
  deleteProfile as storageDeleteProfile,
  createProfile as storageCreateProfile,
} from '@/lib/storage/profiles';

export interface UseProfileReturn {
  profiles: UserProfile[];
  activeProfile: UserProfile | null;
  createProfile: (name: string, avatar: string) => UserProfile;
  selectProfile: (id: string) => void;
  deleteProfile: (id: string) => void;
  updateLayoutPreference: (layoutId: LayoutId) => void;
  logout: () => void;
}

export function useProfile(): UseProfileReturn {
  const [profiles, setProfiles] = useState<UserProfile[]>(() => getAllProfiles());
  const [activeProfileId, setActiveProfileIdState] = useState<string | null>(() => getActiveProfileId());

  const activeProfile = profiles.find((p) => p.id === activeProfileId) ?? null;

  const refresh = useCallback(() => setProfiles(getAllProfiles()), []);

  const createProfile = useCallback((name: string, avatar: string): UserProfile => {
    const profile = storageCreateProfile(name, avatar);
    refresh();
    return profile;
  }, [refresh]);

  const selectProfile = useCallback((id: string) => {
    setActiveProfileId(id);
    setActiveProfileIdState(id);
  }, []);

  const deleteProfile = useCallback((id: string) => {
    storageDeleteProfile(id);
    if (activeProfileId === id) setActiveProfileIdState(null);
    refresh();
  }, [activeProfileId, refresh]);

  const updateLayoutPreference = useCallback((layoutId: LayoutId) => {
    if (!activeProfile) return;
    const updated: UserProfile = { ...activeProfile, preferredLayout: layoutId };
    saveProfile(updated);
    refresh();
  }, [activeProfile, refresh]);

  const logout = useCallback(() => {
    clearActiveProfileId();
    setActiveProfileIdState(null);
  }, []);

  // Sync if localStorage changes in another tab
  useEffect(() => {
    const handler = () => {
      setProfiles(getAllProfiles());
      setActiveProfileIdState(getActiveProfileId());
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  return { profiles, activeProfile, createProfile, selectProfile, deleteProfile, updateLayoutPreference, logout };
}
