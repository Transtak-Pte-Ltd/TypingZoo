import { createContext, useContext, type ReactNode } from 'react';
import type { UserProfile, LayoutId } from '@/types';
import { useProfile } from '@/hooks/useProfile';

interface ProfileContextValue {
  profiles: ReturnType<typeof useProfile>['profiles'];
  activeProfile: UserProfile | null;
  createProfile: ReturnType<typeof useProfile>['createProfile'];
  selectProfile: ReturnType<typeof useProfile>['selectProfile'];
  deleteProfile: ReturnType<typeof useProfile>['deleteProfile'];
  updateLayoutPreference: ReturnType<typeof useProfile>['updateLayoutPreference'];
  logout: ReturnType<typeof useProfile>['logout'];
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const value = useProfile();
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfileContext(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfileContext must be used inside ProfileProvider');
  return ctx;
}

// ─── Layout Context ──────────────────────────────────────────────────────────

interface LayoutContextValue {
  layoutId: LayoutId;
  setLayoutId: (id: LayoutId) => void;
}

const LayoutContext = createContext<LayoutContextValue | null>(null);

export function LayoutProvider({ children, layoutId, setLayoutId }: { children: ReactNode } & LayoutContextValue) {
  return (
    <LayoutContext.Provider value={{ layoutId, setLayoutId }}>
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayoutContext(): LayoutContextValue {
  const ctx = useContext(LayoutContext);
  if (!ctx) throw new Error('useLayoutContext must be used inside LayoutProvider');
  return ctx;
}
