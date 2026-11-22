"use client";

import { Chip, Link, buttonVariants } from "@heroui/react";
import type { ReactNode } from "react";
import { statusLabel, type Status } from "@/lib/status";

/** Wide-tracked micro-label, the poster's "S T A Y  U N T A M E D" voice. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`t-eyebrow ${className}`}>{children}</p>;
}

/** A link styled as a HeroUI button (so it is a real anchor, and works with static export). */
export function ButtonLink({
  href, children, variant = "primary", size = "lg", className = "", external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "tertiary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${buttonVariants({ variant, size })} no-underline tracking-[0.12em] uppercase ${className}`}
    >
      {children}
    </Link>
  );
}

/** Status chip for provisional / to-be-announced facts. Renders nothing for confirmed ones. */
export function StatusChip({ status, label }: { status: Status; label?: string }) {
  const text = label ?? statusLabel[status];
  if (!text) return null;
  return (
    <Chip size="sm" variant="soft" color={status === "tbc" ? "accent" : "default"} className="tracking-[0.18em] uppercase">
      {text}
    </Chip>
  );
}

export function Section({
  id, children, className = "", tone = "plain",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  /** "veil" adds a soft translucent band behind the section. */
  tone?: "plain" | "veil";
}) {
  return (
    <section id={id} className={`relative scroll-mt-20 py-20 sm:py-28 ${tone === "veil" ? "bg-[#101a4a]/45" : ""} ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow, title, children, align = "left", id,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <header className={`mb-12 flex flex-col gap-4 ${align === "center" ? "items-center text-center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="t-display text-3xl sm:text-5xl">{title}</h2>
      {children && <div className="t-prose">{children}</div>}
    </header>
  );
}

/** Responsive <picture> from the pre-built AVIF/WebP sets in /media/heroes. */
export function HeroPicture({
  base, widths, alt = "", priority = false, className = "", sizes = "100vw",
}: {
  base: string;
  widths: readonly number[];
  alt?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const set = (ext: string) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");
  const mid = widths[Math.min(1, widths.length - 1)];
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${base}-${mid}.webp`}
        alt={alt}
        className={className}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        {...(priority ? { fetchPriority: "high" as const } : {})}
      />
    </picture>
  );
}

export const HERO_SETS = {
  artists: "/media/heroes/artists-ballroom-couples-975a310f",
  passes: "/media/heroes/passes-dancers-feet-f3e4cb6c",
} as const;

/** Page opening: a full-screen, untinted photograph with the page title over it. */
export function PageHero({
  eyebrow, title, standfirst, image, imageSrc, imageSrcMobile, children,
}: {
  eyebrow: string;
  title: ReactNode;
  standfirst?: ReactNode;
  image?: keyof typeof HERO_SETS;
  /** A single image file, for pages that use a photo outside the pre-built hero sets. */
  imageSrc?: string;
  /** Optional portrait crop served to phones (under 768px) in place of imageSrc. */
  imageSrcMobile?: string;
  children?: ReactNode;
}) {
  return (
    <header className="hero-screen relative isolate flex flex-col overflow-hidden border-b border-separator">
      <div className="smoke absolute inset-0 -z-10" aria-hidden="true" />
      {(image || imageSrc) && (
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          {image ? (
            <HeroPicture base={HERO_SETS[image]} widths={[828, 1280, 1920]} priority className="h-full w-full object-cover object-top" />
          ) : (
            <picture>
              {imageSrcMobile && <source media="(max-width: 767px)" srcSet={imageSrcMobile} />}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageSrc} alt="" className="h-full w-full object-cover object-top" decoding="async" />
            </picture>
          )}
          {/* Brand tint, 20%: just enough to keep the type readable. */}
          <div className="absolute inset-0 bg-[#5e1f5e]/20" />
        </div>
      )}
      <div className="on-photo mx-auto mt-auto flex w-full max-w-6xl flex-col gap-4 px-5 pb-12 pt-16 sm:px-8 sm:pb-16">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="t-display max-w-4xl text-4xl sm:text-6xl">{title}</h1>
        {standfirst && <p className="t-prose max-w-2xl text-base sm:text-lg">{standfirst}</p>}
        {children}
      </div>
    </header>
  );
}
