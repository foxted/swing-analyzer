"use client";

import { RoundrLink } from "./RoundrLink";

interface FooterProps {
  className?: string;
}

export function Footer({ className = "" }: FooterProps) {
  return (
    <footer className={`mt-auto shrink-0 border-t border-line px-5 py-3 text-center text-xs text-muted ${className}`}>
      Local swing analysis, a{" "}
      <RoundrLink campaign="footer" className="text-fg underline decoration-line underline-offset-2 hover:text-accent hover:decoration-accent">
        Roundr
      </RoundrLink>{" "}
      tool. Track your rounds at{" "}
      <RoundrLink campaign="footer" className="text-fg underline decoration-line underline-offset-2 hover:text-accent hover:decoration-accent">
        roundr.golf
      </RoundrLink>
      .
    </footer>
  );
}
