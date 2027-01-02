/* Keep controls that require JavaScript inactive until React attaches their handlers. */

import { useSyncExternalStore } from "react";

// Hydration is the only change. There is no ongoing subscription.
const subscribe = () => () => {};

export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
