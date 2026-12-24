type CaptureFn = (event: string, properties?: object) => void;

/**
 * posthog.capture is normally a no-op when PostHog was never initialised (local dev without a
 * key, GPC skip, preview). Still wrap it: a missing client or a throw must not break a click.
 */
export function safeCapture(capture: CaptureFn | null | undefined, event: string, properties?: object): void {
  if (typeof capture !== "function") return;
  try {
    capture(event, properties);
  } catch {
    // GPC, missing key, or a blocked ingest host.
  }
}
