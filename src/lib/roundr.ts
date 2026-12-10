/**
 * Links from this app into Roundr, always tagged so we can tell which surface sent someone.
 */

export const ROUNDR_ORIGIN = "https://roundr.golf";

export const UTM_SOURCE = "swing-analyzer";
export const UTM_MEDIUM = "app";

export type RoundrCampaign = "score_cta" | "footer" | "export";

export function roundrUrl(campaign: RoundrCampaign): string {
  const u = new URL(ROUNDR_ORIGIN);
  u.searchParams.set("utm_source", UTM_SOURCE);
  u.searchParams.set("utm_medium", UTM_MEDIUM);
  u.searchParams.set("utm_campaign", campaign);
  return u.toString();
}
