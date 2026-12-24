"use client";

import { ROUNDR_PRIVACY_HREF } from "@/lib/roundr";
import { RoundrLink } from "./RoundrLink";
import { RoundrWordmark } from "./RoundrWordmark";

interface FooterProps {
  className?: string;
}

export function Footer({ className = "" }: FooterProps) {
  return (
    <footer className={`mt-auto shrink-0 border-t border-line px-5 py-3 text-center text-xs text-muted ${className}`}>
      <RoundrLink campaign="footer" className="mb-1.5 inline-flex text-fg" aria-label="Roundr">
        <RoundrWordmark className="h-4 w-auto" aria-hidden />
      </RoundrLink>
      <p>
        Local swing analysis, a Roundr tool. Track your rounds at{" "}
        <RoundrLink campaign="footer" className="text-fg underline decoration-line underline-offset-2 hover:text-accent hover:decoration-accent">
          roundr.golf
        </RoundrLink>
        .{" "}
        <a
          href={ROUNDR_PRIVACY_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="text-fg underline decoration-line underline-offset-2 hover:text-accent hover:decoration-accent"
        >
          Privacy
        </a>
      </p>
    </footer>
  );
}
