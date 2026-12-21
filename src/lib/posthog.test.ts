import assert from "node:assert/strict";
import test from "node:test";
import {
  POSTHOG_APP,
  isPostHogStorageKey,
  posthogInitOptions,
  shouldCapturePostHog,
} from "./posthog.ts";

test("PostHog tags this app and keeps anonymous identity in memory", () => {
  assert.equal(POSTHOG_APP, "swing-analyzer");
  assert.equal(posthogInitOptions.persistence, "memory");
  assert.equal("cross_subdomain_cookie" in posthogInitOptions, false);
  assert.equal("cookieWinsOnConflict" in posthogInitOptions, false);
  assert.equal("cookie_persisted_properties" in posthogInitOptions, false);
});

test("Global Privacy Control opts out of PostHog", () => {
  assert.equal(shouldCapturePostHog({ globalPrivacyControl: true }), false);
  assert.equal(shouldCapturePostHog({ globalPrivacyControl: false }), true);
  assert.equal(shouldCapturePostHog({}), true);
  assert.equal(shouldCapturePostHog(undefined), true);
  assert.equal(shouldCapturePostHog(null), true);
});

test("PostHog storage keys are the ph_ prefix only", () => {
  assert.equal(isPostHogStorageKey("ph_abc_posthog"), true);
  assert.equal(isPostHogStorageKey("theme"), false);
  assert.equal(isPostHogStorageKey(""), false);
});
