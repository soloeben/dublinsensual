"use client";

import { Button } from "@heroui/react";
import { useState } from "react";

/**
 * Third-party embeds (3D tours, video, maps) load only when a visitor asks for them,
 * so the page sends nothing to those providers until then.
 */
export function LoadOnClick({
  src, title, provider, label, aspect = "aspect-video", allowFullScreen = true,
}: {
  src: string;
  title: string;
  provider: string;
  label: string;
  aspect?: string;
  allowFullScreen?: boolean;
}) {
  const [on, setOn] = useState(false);
  return (
    <div className={`smoke relative ${aspect} overflow-hidden rounded-3xl border border-white/10`}>
      {on ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          allowFullScreen={allowFullScreen}
          allow="fullscreen; xr-spatial-tracking"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="text-lg font-light">{label}</p>
          <Button variant="primary" onPress={() => setOn(true)}>Load {title.toLowerCase().includes("map") ? "map" : "content"}</Button>
          <p className="max-w-sm text-xs text-[#c3b9e0]">Loads content from {provider}. Nothing is sent to {provider} until you press the button.</p>
        </div>
      )}
    </div>
  );
}
