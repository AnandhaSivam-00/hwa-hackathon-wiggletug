'use client'

import { useSyncExternalStore } from 'react'

// Session-level cache so the generated number stays stable across re-renders and remounts
let cachedOrderNumber: string | null = null;

/** The order number never changes, so there is nothing to subscribe to */
const subscribe = () => () => {};

/**
 * Returns a six-digit order number generated only on the client.
 * Keeps SSR and hydration output identical by serving a placeholder on the server.
 * @returns The order number, or a placeholder during server rendering and hydration
 */
export function useOrderNumber(): string {
    return useSyncExternalStore(
        subscribe,
        getOrderNumber,
        () => '000000'
    );
}

/**
 * Lazily creates and caches the random order number for the current browser session
 * @returns The cached six-digit order number
 */
function getOrderNumber(): string {
    if(cachedOrderNumber === null) {
        cachedOrderNumber = String(Math.floor(100000 + Math.random() * 900000));
    }

    return cachedOrderNumber;
}
