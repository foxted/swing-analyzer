import assert from "node:assert/strict";
import test from "node:test";
import { POSTHOG_APP, posthogInitOptions } from "./posthog.ts";

test("PostHog shares distinct_id across .roundr.golf and tags this app", () => {
  assert.equal(POSTHOG_APP, "swing-analyzer");
  assert.equal(posthogInitOptions.persistence, "localStorage+cookie");
  assert.equal(posthogInitOptions.cross_subdomain_cookie, true);
  assert.equal(posthogInitOptions.cookieWinsOnConflict, true);
  assert.equal("cookie_persisted_properties" in posthogInitOptions, false);
});
