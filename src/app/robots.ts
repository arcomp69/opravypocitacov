import type { MetadataRoute } from "next";

/**
 * robots.txt: everything may be crawled, by search engines and AI assistants alike.
 * /podpora is deliberately not disallowed: crawlers must reach it to see its noindex.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.arcomp.sk/sitemap.xml",
  };
}
