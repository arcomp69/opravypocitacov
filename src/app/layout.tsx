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

const description =
  "IT služby pre firmy v Trenčíne, Nitre a okolí od roku 2005. Servisné zmluvy, IT outsourcing, servery, siete, licencie Microsoft 365, ESET, Acronis a prenájom tlačiarní EPSON a Konica Minolta.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arcomp.sk"),
  title: "A & R s.r.o. | IT služby a správa počítačov Trenčín a Nitra",
  description,
  keywords: [
    "IT služby Trenčín",
    "IT služby Nitra",
    "správa počítačov",
    "IT outsourcing",
    "servisné zmluvy",
    "Microsoft 365",
    "Acronis",
    "ESET",
    "Kerio Control",
    "prenájom tlačiarní",
    "servis počítačov",
  ],
  openGraph: {
    title: "A & R s.r.o. | IT služby a správa počítačov Trenčín a Nitra",
    description,
    url: "/",
    siteName: "AR COMP",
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
