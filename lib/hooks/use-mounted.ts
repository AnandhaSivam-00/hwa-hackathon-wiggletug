import { useSyncExternalStore } from 'react'

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * Tells whether the component is rendering on the client after hydration.
 * Use it to defer browser-only state, such as a persisted store, that the server cannot know about.
 * @returns False during server rendering and hydration, true afterwards
 */
export function useMounted(): boolean {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}