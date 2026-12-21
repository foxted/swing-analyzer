"use client";

import { CTA_ACTION, CTA_COPY, RoundrPlacement } from "@/lib/roundr";
import { RoundrLink } from "./RoundrLink";
import { RoundrWordmark } from "./RoundrWordmark";

interface RoundrCtaProps {
  placement: RoundrPlacement;
  /** Short status above the invite, e.g. "Clip exported." */
  kicker?: string;
  /** `banner` is the slim post-export notice; `card` is the score-panel invite. */
  variant?: "card" | "banner";
  onDismiss?: () => void;
  className?: string;
}

/** Compact Roundr invite used after analysis and after export. */
export function RoundrCta({ placement, kicker, variant = "card", onDismiss, className = "" }: RoundrCtaProps) {
  if (variant === "banner") {
    return (
      <div className={`flex items-start gap-3 rounded-lg border border-line bg-panel-2 px-3.5 py-2.5 ${className}`}>
        <RoundrLink placement={placement} className="mt-0.5 inline-flex shrink-0 text-fg" aria-label="Roundr">
          <RoundrWordmark className="h-4 w-auto" aria-hidden />
        </RoundrLink>
        <p className="min-w-0 flex-1 text-sm leading-snug text-fg/90">
          {kicker ? `${kicker} ` : ""}
          {CTA_COPY}{" "}
          <RoundrLink placement={placement} className="font-medium text-accent hover:text-accent-hover">
            {CTA_ACTION}
          </RoundrLink>
        </p>
        {onDismiss && (
          <button
            type="button"
            className="shrink-0 rounded-md px-1 text-xs text-faint hover:text-muted"
            onClick={onDismiss}
            aria-label="Dismiss Roundr invite"
          >
            ×
          </button>
        )}
      </div>
    );
  }

  return (
    <section className={`relative rounded-lg border border-line bg-panel-2 px-3.5 py-3 ${className}`}>
      {onDismiss && (
        <button
          type="button"
          className="absolute right-2 top-2 rounded-md px-1.5 text-xs text-faint hover:text-muted"
          onClick={onDismiss}
          aria-label="Dismiss Roundr invite"
        >
          ×
        </button>
      )}
      <RoundrLink placement={placement} className="inline-flex text-fg" aria-label="Roundr">
        <RoundrWordmark className="h-5 w-auto" aria-hidden />
      </RoundrLink>
      <p className="mt-2 text-sm leading-snug text-fg/90">
        {kicker ? `${kicker} ` : ""}
        {CTA_COPY}
      </p>
      <RoundrLink placement={placement} className="mt-2 inline-block text-sm font-medium text-accent hover:text-accent-hover">
        {CTA_ACTION}
      </RoundrLink>
    </section>
  );
}
