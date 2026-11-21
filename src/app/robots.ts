import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/survey/", "/guest-dancers.html", "/model.html"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
