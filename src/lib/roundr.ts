/**
 * Links from this app into Roundr, always tagged so we can tell which surface sent someone.
 */

export const ROUNDR_ORIGIN = "https://roundr.golf";
export const ROUNDR_PRIVACY_HREF = `${ROUNDR_ORIGIN}/privacy`;

export const UTM_SOURCE = "swing-analyzer";
export const UTM_MEDIUM = "app";
export const UTM_MEDIUM_END_CARD = "end-card";

export type RoundrCampaign = "score_cta" | "footer" | "export";
/** Surface the golfer clicked. Distinct from utm_campaign so the end-card can use utm_medium=end-card. */
export type RoundrPlacement = "score_panel" | "end-card" | "footer" | "export";

export const CAMPAIGN_PLACEMENT: Record<RoundrCampaign, RoundrPlacement> = {
  score_cta: "score_panel",
  footer: "footer",
  export: "export",
};

export const CTA_COPY = "Bring it to the course. Track your rounds free on Roundr.";
export const CTA_ACTION = "Track rounds free";

export function roundrHref(placement: RoundrPlacement): string {
  const u = new URL(ROUNDR_ORIGIN);
  u.searchParams.set("utm_source", UTM_SOURCE);
  if (placement === "end-card") {
    u.searchParams.set("utm_medium", UTM_MEDIUM_END_CARD);
    return u.toString();
  }
  u.searchParams.set("utm_medium", UTM_MEDIUM);
  u.searchParams.set("utm_campaign", placement === "score_panel" ? "score_cta" : placement);
  return u.toString();
}

/** Campaign-tagged URL for the original surfaces (score panel, footer, export toolbar). */
export function roundrUrl(campaign: RoundrCampaign): string {
  return roundrHref(CAMPAIGN_PLACEMENT[campaign]);
}
