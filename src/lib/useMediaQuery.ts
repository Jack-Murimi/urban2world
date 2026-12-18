'use client';

import { useCallback, useSyncExternalStore } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function useMediaQuerySnapshot(
  query: string,
  serverSnapshot: boolean
): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener('change', onStoreChange);
      return () => mediaQuery.removeEventListener('change', onStoreChange);
    },
    [query]
  );

  const getSnapshot = useCallback(
    () => window.matchMedia(query).matches,
    [query]
  );
  const getServerSnapshot = useCallback(
    () => serverSnapshot,
    [serverSnapshot]
  );

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useMediaQuery(query: string): boolean {
  return useMediaQuerySnapshot(query, false);
}

export function usePrefersReducedMotion(): boolean {
  // Content must remain visible in server HTML and when JavaScript is unavailable.
  return useMediaQuerySnapshot(REDUCED_MOTION_QUERY, true);
}
