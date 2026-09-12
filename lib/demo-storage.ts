"use client";

import { useEffect, useState, useCallback } from "react";

export const STORAGE_PREFIX = "pantry-foundry:";

export function readOverride<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function writeOverride<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // ignore quota/serialization errors in this demo
  }
}

export function clearAllOverrides() {
  if (typeof window === "undefined") return;
  try {
    const toRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) toRemove.push(k);
    }
    toRemove.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // ignore
  }
}

/**
 * Hook that starts at `seed`, then — only after mount, never during SSR —
 * hydrates from localStorage if a demo override was saved. Avoids hydration
 * mismatches by never reading localStorage on the server render pass.
 */
export function useDemoOverride<T>(key: string, seed: T): [T, (value: T) => void, () => void] {
  const [value, setValueState] = useState<T>(seed);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = readOverride<T>(key);
    if (stored !== null) setValueState(stored);
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const setValue = useCallback(
    (next: T) => {
      setValueState(next);
      if (hydrated) writeOverride(key, next);
    },
    [key, hydrated]
  );

  const reset = useCallback(() => {
    setValueState(seed);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_PREFIX + key);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, setValue, reset];
}
