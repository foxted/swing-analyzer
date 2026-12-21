import assert from "node:assert/strict";
import test from "node:test";
import { safeCapture } from "./capture.ts";

test("safeCapture sends the event when capture is available", () => {
  const calls: { event: string; properties: object | undefined }[] = [];
  safeCapture((event, properties) => calls.push({ event, properties }), "roundr_cta_clicked", { placement: "end-card" });
  assert.equal(calls.length, 1);
  assert.equal(calls[0]?.event, "roundr_cta_clicked");
  assert.deepEqual(calls[0]?.properties, { placement: "end-card" });
});

test("safeCapture is a no-op when capture is missing", () => {
  safeCapture(undefined, "roundr_cta_clicked", { placement: "score_panel" });
  safeCapture(null, "roundr_cta_clicked", { placement: "score_panel" });
});

test("safeCapture swallows throws from an uninitialized client", () => {
  assert.doesNotThrow(() => {
    safeCapture(() => {
      throw new Error("PostHog not loaded");
    }, "roundr_cta_clicked", { placement: "end-card" });
  });
});
