import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { seo, site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: seo.title, template: `%s | ${site.fullName}` },
  description: seo.description,
  openGraph: {
    type: "website",
    siteName: site.fullName,
    title: seo.title,
    description: seo.description,
    images: [{ url: "/media/poster-toxicat-edition.jpg", width: 665, height: 1180, alt: "Dublin Sensual, Toxicat Edition. 11–14 February 2028. CityNorth Hotel, Meath, Ireland." }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/brand/toxicat-mark-light.png" },
};

export const viewport: Viewport = { themeColor: "#0a0f26", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" data-theme="dark">
      <body>
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-[#d24fae] focus:px-4 focus:py-2 focus:text-white">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
