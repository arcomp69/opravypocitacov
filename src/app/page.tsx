import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { QuickLinks } from "@/components/site/quick-links";
import { Services } from "@/components/site/services";
import { Solutions } from "@/components/site/solutions";
import { Servers } from "@/components/site/servers";
import { Printers } from "@/components/site/printers";
import { WhyUs } from "@/components/site/why-us";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/site-footer";
import { StructuredData } from "@/components/site/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main id="obsah" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <QuickLinks />
        <Services />
        <Solutions />
        <Servers />
        <Printers />
        <WhyUs />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
