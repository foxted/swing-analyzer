"use client";

import posthog from "posthog-js";
import { PostHogProvider as Provider } from "posthog-js/react";
import { useEffect } from "react";
import { POSTHOG_APP, posthogInitOptions } from "@/lib/posthog";

/**
 * Boots PostHog once on the client against Roundr's US-cloud project. Events go through
 * the /ingest rewrite in next.config.ts so ad blockers do not drop them. Without a key
 * (local dev without .env.local) nothing is sent.
 *
 * This app has no auth, so we never call identify() and send no PII. Visitors stay on the
 * anonymous distinct_id stored in the shared .roundr.golf cookie.
 */
export default function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    if (!key || posthog.__loaded) return;
    posthog.init(key, {
      ...posthogInitOptions,
      loaded: (ph) => {
        ph.register({ app: POSTHOG_APP });
      },
    });
  }, []);

  return <Provider client={posthog}>{children}</Provider>;
}
