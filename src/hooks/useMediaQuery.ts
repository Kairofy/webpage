import { useSyncExternalStore } from 'react';

/**
 * Custom hook to detect media query matches using useSyncExternalStore
 * for better performance and to avoid linting issues with useEffect.
 * 
 * @param query CSS media query (e.g., '(max-width: 768px)')
 * @returns boolean indicating if the query matches
 */
export const useMediaQuery = (query: string): boolean => {
  return useSyncExternalStore(
    (callback) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', callback);
      return () => media.removeEventListener('change', callback);
    },
    () => window.matchMedia(query).matches,
    () => false // Fallback for server-side rendering
  );
};

/**
 * Specialized hook for mobile detection based on Tailwind's 'sm' breakpoint (640px)
 */
export const useIsMobile = () => useMediaQuery('(max-width: 639px)');
