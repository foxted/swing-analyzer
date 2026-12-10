import assert from "node:assert/strict";
import test from "node:test";
import { ROUNDR_ORIGIN, UTM_MEDIUM, UTM_SOURCE, roundrUrl } from "./roundr.ts";
import { END_CARD_FADE, endCardAlpha } from "./end-card.ts";

test("roundrUrl tags source, medium and campaign", () => {
  for (const campaign of ["score_cta", "footer", "export"] as const) {
    const u = new URL(roundrUrl(campaign));
    assert.equal(u.origin, ROUNDR_ORIGIN);
    assert.equal(u.pathname, "/");
    assert.equal(u.searchParams.get("utm_source"), UTM_SOURCE);
    assert.equal(u.searchParams.get("utm_medium"), UTM_MEDIUM);
    assert.equal(u.searchParams.get("utm_campaign"), campaign);
  }
});

test("end card fades in then holds", () => {
  assert.equal(endCardAlpha(0), 0);
  assert.ok(endCardAlpha(END_CARD_FADE / 2) > 0);
  assert.ok(endCardAlpha(END_CARD_FADE / 2) < 1);
  assert.equal(endCardAlpha(END_CARD_FADE), 1);
  assert.equal(endCardAlpha(1), 1);
  assert.equal(endCardAlpha(-1), 0);
  assert.equal(endCardAlpha(2), 1);
});
