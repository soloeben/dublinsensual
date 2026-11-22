"use client";

import { ViewTransition, type ReactNode } from "react";

/**
 * Re-mounts on every navigation, so the outgoing page exits and the incoming one enters.
 * Links tagged nav-forward / nav-back slide; anything else (browser back, a link from outside the
 * nav) gets a soft crossfade. The motion itself lives in globals.css.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "page-fade" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "page-fade" }}
      default="none"
    >
      {/* One wrapper so the whole page is a single moving layer, not one per section. */}
      <div>{children}</div>
    </ViewTransition>
  );
}
