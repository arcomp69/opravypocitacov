import type { Metadata, Viewport } from "next";
import { Wix_Madefor_Display, Wix_Madefor_Text } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const wixDisplay = Wix_Madefor_Display({
  variable: "--font-wix-display",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const wixText = Wix_Madefor_Text({
  variable: "--font-wix-text",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const SITE_NAME = "AR COMP";
const title = "IT služby pre firmy – Trenčín, Nitra | AR COMP";
const description =
  "IT služby pre firmy v Trenčíne a Nitre od roku 2006: servisné zmluvy, správa PC a sietí, Microsoft 365, virtuálne servery od 40 € a prenájom tlačiarní od 45 €.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arcomp.sk"),
  // Child routes export a short title ("Vzdialená podpora"); the template adds the brand.
  title: { default: title, template: `%s | ${SITE_NAME}` },
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: SITE_NAME,
    locale: "sk_SK",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk" data-scroll-behavior="smooth" className={`${wixDisplay.variable} ${wixText.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white text-ink">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
