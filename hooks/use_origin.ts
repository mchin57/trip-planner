import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

export default function useOrigin() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => "",
  );
}
