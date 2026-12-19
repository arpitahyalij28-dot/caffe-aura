import { useState, useCallback } from 'react';
import { BRAND } from '../data/brand';
import { getInitialPrefersReducedMotion } from './usePrefersReducedMotion';

function readIntroSeen() {
  try {
    return window.sessionStorage.getItem(BRAND.introSessionKey) === 'true';
  } catch {
    return false;
  }
}

function writeIntroSeen() {
  try {
    window.sessionStorage.setItem(BRAND.introSessionKey, 'true');
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function useIntroSession() {
  const [shouldShowIntro, setShouldShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (getInitialPrefersReducedMotion()) return false;
    return !readIntroSeen();
  });

  const markIntroComplete = useCallback(() => {
    writeIntroSeen();
    setShouldShowIntro(false);
  }, []);

  return { shouldShowIntro, markIntroComplete };
}
