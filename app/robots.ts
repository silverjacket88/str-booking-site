import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/owner-deck"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
