"use client";

import { track } from "@/lib/analytics";
import { RoundrCampaign, roundrUrl } from "@/lib/roundr";

interface RoundrLinkProps {
  campaign: RoundrCampaign;
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

/** Outbound link to roundr.golf with UTM tags and a click event. */
export function RoundrLink({ campaign, children, className, "aria-label": ariaLabel }: RoundrLinkProps) {
  return (
    <a
      href={roundrUrl(campaign)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={() => track.ctaClicked({ campaign })}
    >
      {children}
    </a>
  );
}
