"use client";

import { StatusChip } from "@/components/ui";

/**
 * A reserved frame: shows the shape of something not yet announced, never a fake person.
 * The Toxicat mark sits faintly behind the label.
 */
export function SealedFrame({
  label, role, aspect = "aspect-[4/5]", className = "",
}: {
  label: string;
  role?: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label}: reserved, not yet announced`}
      className={`smoke relative flex ${aspect} flex-col justify-between overflow-hidden rounded-3xl border border-white/10 p-5 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/toxicat-mark-light.png" alt="" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 w-2/5 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" />
      <StatusChip status="tbc" />
      <div className="relative">
        {role && <p className="t-eyebrow !text-[0.6rem]">{role}</p>}
        <p className="mt-1 text-xl font-light tracking-wide">{label}</p>
      </div>
    </div>
  );
}
