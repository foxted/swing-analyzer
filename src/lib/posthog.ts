/**
 * Client PostHog options for sending events to Roundr's US-cloud project.
 * The project API key lives in NEXT_PUBLIC_POSTHOG_KEY; never hardcode it.
 *
 * This app has no auth, so every visitor is anonymous. persistence: "memory"
 * keeps distinct_id in RAM for the tab only: no PostHog cookie and no
 * localStorage write. Super property `app` is registered after init so Roundr
 * events are not stamped as swing-analyzer.
 */

export const POSTHOG_APP = "swing-analyzer";

export const posthogInitOptions = {
  api_host: "/ingest",
  ui_host: "https://us.posthog.com",
  defaults: "2025-05-24" as const,
  capture_exceptions: true,
  persistence: "memory" as const,
};

/** False when the browser sends Global Privacy Control; PostHog must not load. */
export function shouldCapturePostHog(signals: object | null | undefined): boolean {
  return signals == null || Reflect.get(signals, "globalPrivacyControl") !== true;
}

export function isPostHogStorageKey(key: string): boolean {
  return key.startsWith("ph_");
}

/**
 * Drops leftover ph_ cookies / storage from the old localStorage+cookie setup
 * (including the parent-domain cookie on .roundr.golf). Safe to call when
 * storage is blocked.
 */
export function clearPostHogBrowserStorage(): void {
  if (typeof document === "undefined") return;

  const expire = "Thu, 01 Jan 1970 00:00:00 GMT";
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0]?.trim() ?? "";
    if (!isPostHogStorageKey(name)) continue;
    document.cookie = `${name}=; expires=${expire}; path=/`;
    document.cookie = `${name}=; expires=${expire}; path=/; domain=.roundr.golf`;
  }

  for (const storage of [localStorage, sessionStorage]) {
    try {
      const keys: string[] = [];
      for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (key && isPostHogStorageKey(key)) keys.push(key);
      }
      for (const key of keys) storage.removeItem(key);
    } catch {
      // private mode / storage blocked
    }
  }
}
