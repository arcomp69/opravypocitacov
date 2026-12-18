import type { MetadataRoute } from "next";

/** Date of the last real content change. Update it by hand when the copy changes. */
const LAST_CONTENT_CHANGE = "2026-12-18";

/** sitemap.xml: canonical, indexable URLs only (no /podpora, which is noindex). */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.arcomp.sk/", lastModified: LAST_CONTENT_CHANGE }];
}
