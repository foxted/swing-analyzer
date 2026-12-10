/**
 * Client PostHog options for sending events to Roundr's US-cloud project and sharing the
 * anonymous distinct_id with roundr.golf. The project API key lives in NEXT_PUBLIC_POSTHOG_KEY;
 * never hardcode it.
 *
 * persistence + cross_subdomain_cookie write ph_<token>_posthog on .roundr.golf. Super
 * properties stay in this origin's localStorage (app is not in cookie_persisted_properties),
 * so Roundr events are not stamped as swing-analyzer.
 */
export const POSTHOG_APP = "swing-analyzer";

export const posthogInitOptions = {
  api_host: "/ingest",
  ui_host: "https://us.posthog.com",
  defaults: "2025-05-24" as const,
  capture_exceptions: true,
  persistence: "localStorage+cookie" as const,
  cross_subdomain_cookie: true,
  cookieWinsOnConflict: true,
};
