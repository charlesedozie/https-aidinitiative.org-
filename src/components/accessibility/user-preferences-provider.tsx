"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";

export type ThemeMode = "light" | "dark" | "grey";
export type TextSize = "small" | "normal" | "large" | "larger" | "largest";
export type LineSpacing = "normal" | "relaxed" | "loose";

export interface UserPreferences {
  theme: ThemeMode;
  textSize: TextSize;
  lineSpacing: LineSpacing;
  highContrast: boolean;
  reducedMotion: boolean;
  readingWidth: "normal" | "wide";
  speechRate: number;
}

const defaults: UserPreferences = {
  theme: "light",
  textSize: "normal",
  lineSpacing: "relaxed",
  highContrast: false,
  reducedMotion: false,
  readingWidth: "normal",
  speechRate: 1
};

const STORAGE_KEY = "aisvip-user-preferences-v1";
const endpoint = process.env.NEXT_PUBLIC_USER_PREFERENCES_ENDPOINT;

interface PreferencesContextValue {
  preferences: UserPreferences;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  resetPreferences: () => void;
  persistence: "local" | "backend" | "loading";
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function normalizePreferences(value: Partial<UserPreferences> | null | undefined): UserPreferences {
  return {
    ...defaults,
    ...(value || {}),
    speechRate: Math.min(2, Math.max(0.7, Number(value?.speechRate ?? defaults.speechRate)))
  };
}

export function UserPreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(defaults);
  const [persistence, setPersistence] = useState<"local" | "backend" | "loading">("loading");

  useEffect(() => {
    let active = true;
    let local = defaults;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) local = normalizePreferences(JSON.parse(stored) as Partial<UserPreferences>);
    } catch {
      // Ignore malformed or unavailable local storage and use defaults.
    }
    if (active) setPreferences(local);

    async function loadBackendPreferences() {
      if (!endpoint) {
        if (active) setPersistence("local");
        return;
      }
      try {
        const response = await fetch(endpoint, { method: "GET", credentials: "include", headers: { Accept: "application/json" } });
        if (response.status === 401 || response.status === 403) {
          if (active) setPersistence("local");
          return;
        }
        if (!response.ok) throw new Error(`Preferences request failed (${response.status})`);
        const payload = await response.json() as { preferences?: Partial<UserPreferences> } & Partial<UserPreferences>;
        const serverPreferences = normalizePreferences(payload.preferences ?? payload);
        if (active) {
          setPreferences(serverPreferences);
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serverPreferences));
          setPersistence("backend");
        }
      } catch {
        if (active) setPersistence("local");
      }
    }
    void loadBackendPreferences();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = preferences.theme;
    root.dataset.contrast = preferences.highContrast ? "high" : "normal";
    root.dataset.motion = preferences.reducedMotion ? "reduced" : "normal";
    root.dataset.textSize = preferences.textSize;
    root.dataset.lineSpacing = preferences.lineSpacing;
    root.dataset.readingWidth = preferences.readingWidth;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences)); } catch { /* storage may be disabled */ }
  }, [preferences]);

  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    setPreferences(current => normalizePreferences({ ...current, ...patch }));
  }, []);

  const resetPreferences = useCallback(() => setPreferences(defaults), []);

  useEffect(() => {
    if (!endpoint || persistence !== "backend") return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        await fetch(endpoint, {
          method: "PUT",
          credentials: "include",
          signal: controller.signal,
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ preferences })
        });
      } catch {
        // Keep the local copy; a transient backend failure must not discard preferences.
      }
    }, 500);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [preferences, persistence]);

  const value = useMemo(() => ({ preferences, updatePreferences, resetPreferences, persistence }), [preferences, updatePreferences, resetPreferences, persistence]);
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function useUserPreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("useUserPreferences must be used within UserPreferencesProvider");
  return context;
}
