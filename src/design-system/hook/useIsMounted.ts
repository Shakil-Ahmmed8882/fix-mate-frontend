"use client";

import { useSyncExternalStore } from "react";

// Mount state never changes after hydration, so the store is a constant:
// the server snapshot is `false`, the client snapshot is `true`.
const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * True once the component has hydrated on the client.
 *
 * Uses `useSyncExternalStore` rather than `useEffect` + `setState` so there is
 * no cascading render — React reads the correct snapshot per environment.
 */
export function useIsMounted(): boolean {
  return useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
}
