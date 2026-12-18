import type { NextConfig } from "next";

/** Paths of the pre-2016 arcomp.sk site that may still be linked or indexed. */
const LEGACY_PAGES = [
  "/index.html",
  "/Home.html",
  "/Kontakt.html",
  "/Contact_Us.html",
  "/Services.html",
  "/Servis.html",
  "/software.html",
] as const;

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The production *.vercel.app alias would otherwise be a public duplicate of the site.
      {
        source: "/:path*",
        has: [{ type: "host", value: "site-phi-five-68\\.vercel\\.app" }],
        destination: "https://www.arcomp.sk/:path*",
        permanent: true,
      },
      ...LEGACY_PAGES.map((source) => ({ source, destination: "/", permanent: true })),
      { source: "/eshop/:path*", destination: "https://arcomp.techsaver.sk/", permanent: true },
    ];
  },
};

export default nextConfig;
