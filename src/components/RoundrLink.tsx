"use client";

import { track } from "@/lib/analytics";
import { CAMPAIGN_PLACEMENT, RoundrCampaign, RoundrPlacement, roundrHref } from "@/lib/roundr";

interface RoundrLinkProps {
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
  campaign?: RoundrCampaign;
  placement?: RoundrPlacement;
}

function campaignFor(placement: RoundrPlacement): RoundrCampaign | undefined {
  if (placement === "score_panel") return "score_cta";
  if (placement === "footer") return "footer";
  if (placement === "export") return "export";
  return undefined;
}

/** Outbound link to roundr.golf with UTM tags and a click event. */
export function RoundrLink({ campaign, placement, children, className, "aria-label": ariaLabel }: RoundrLinkProps) {
  const resolved = placement ?? (campaign ? CAMPAIGN_PLACEMENT[campaign] : "footer");
  const eventCampaign = campaign ?? campaignFor(resolved);
  return (
    <a
      href={roundrHref(resolved)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={() => track.ctaClicked({ placement: resolved, ...(eventCampaign ? { campaign: eventCampaign } : {}) })}
    >
      {children}
    </a>
  );
}
