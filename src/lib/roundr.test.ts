import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { ROUNDR_ORIGIN, ROUNDR_PRIVACY_HREF, UTM_MEDIUM, UTM_SOURCE, roundrUrl } from "./roundr.ts";
import { END_CARD_FADE, WORDMARK_ASPECT, endCardAlpha } from "./end-card.ts";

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

test("privacy link is Roundr's policy page with no UTM or contact details", () => {
  const u = new URL(ROUNDR_PRIVACY_HREF);
  assert.equal(u.origin, ROUNDR_ORIGIN);
  assert.equal(u.pathname, "/privacy");
  assert.equal([...u.searchParams].length, 0);
  assert.doesNotMatch(ROUNDR_PRIVACY_HREF, /@|mailto:/);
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

test("copied Roundr wordmark keeps official viewBox, flag color and letter currentColor", () => {
  const svg = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../../public/roundr-wordmark.svg"), "utf8");
  assert.match(svg, /viewBox="0 0 338 89"/);
  assert.match(svg, /fill="#D3542A"/);
  assert.match(svg, /fill="currentColor"/);
  assert.equal(Number(WORDMARK_ASPECT.toFixed(4)), Number((338 / 89).toFixed(4)));
});
