"use client";

import { RouterProvider } from "@heroui/react";
import { usePathname, useRouter } from "next/navigation";
import { addTransitionType, startTransition, type ReactNode } from "react";
import { slideType } from "@/lib/transitions";

/**
 * Makes every HeroUI link and button-link use Next's client-side router, and tags each
 * navigation with a slide direction so the page transition (see template.tsx) knows which way to move.
 */
export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  return (
    <RouterProvider
      navigate={(href) => {
        const type = slideType(pathname, String(href));
        startTransition(() => {
          if (type) addTransitionType(type);
          router.push(String(href));
        });
      }}
    >
      {children}
    </RouterProvider>
  );
}
