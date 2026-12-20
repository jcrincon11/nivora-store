"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False during SSR and the first client render, true afterwards. Guards values read from localStorage. */
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
