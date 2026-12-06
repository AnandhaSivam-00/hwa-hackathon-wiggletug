import { useSyncExternalStore } from 'react'

/**
 * Tracks whether a CSS media query currently matches.
 * @param query - e.g. "(min-width: 48rem)"
 * @returns True when the query matches, false on the server
 */
export function useMediaQuery(query: string): boolean {
    return useSyncExternalStore(
        (onStoreChange) => {
            const media = window.matchMedia(query);
            media.addEventListener('change', onStoreChange);
            return () => media.removeEventListener('change', onStoreChange);
        },
        () => window.matchMedia(query).matches,
        () => false
    );
}
