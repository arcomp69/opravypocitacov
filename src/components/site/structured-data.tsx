import { CONTACT } from "./ui";

const SITE = "https://www.arcomp.sk";
const ORG_ID = `${SITE}/#organization`;
const SHOP_ID = `${SITE}/#predajna`;
const TEL = CONTACT.phoneHref.replace("tel:", "");
/** Google Business Profile of the shop. */
const MAP_URL = CONTACT.mapsHref;

/** Nitra is served from Trenčín, so both are service areas, not addresses. */
const AREA_SERVED = [
  { "@type": "City", name: "Trenčín" },
  { "@type": "City", name: "Nitra" },
] as const;

/** The services the homepage lists; keep in step with services.tsx, servers.tsx and printers.tsx. */
const SERVICES: readonly string[] = [
  "Servisné zmluvy a IT outsourcing",
  "Správa pracovných staníc",
  "Sieťová infraštruktúra",
  "Správa serverov",
  "VPN a vzdialený prístup",
  "Kybernetická bezpečnosť",
  "E-mailové riešenia a Microsoft 365",
  "Kamerové systémy",
];

/** Only facts that are visible on the page or in the business register. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "AR COMP",
      legalName: CONTACT.company,
      alternateName: "ARcomp",
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", url: `${SITE}/logo.png`, width: 778, height: 263 },
      image: `${SITE}/logo.png`,
      description:
        "IT služby pre firmy v Trenčíne, Nitre a okolí. Servisné zmluvy, IT outsourcing, virtuálne servery (VPS), siete, licencie Microsoft 365, Sophos, ESET, Acronis a prenájom tlačiarní EPSON a Konica Minolta.",
      email: CONTACT.email,
      telephone: TEL,
      foundingDate: "2006-05-16",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Liptovská 2719/3",
        postalCode: "911 08",
        addressLocality: "Trenčín",
        addressCountry: "SK",
      },
      // ICD 0158 is the Slovak company number (IČO).
      iso6523Code: `0158:${CONTACT.ico.replaceAll(" ", "")}`,
      areaServed: AREA_SERVED,
      knowsAbout: [
        "IT outsourcing",
        "Správa počítačových sietí",
        "Správa serverov",
        "Virtuálne servery (VPS)",
        "VPN",
        "Kybernetická bezpečnosť",
        "Zálohovanie dát",
        "Microsoft 365",
        "Sophos Firewall",
        "Sophos Endpoint",
        "Sophos MDR",
        "ESET",
        "Acronis Cyber Protect Cloud",
        "Kerio Control",
        "Multifunkčné tlačiarne EPSON a Konica Minolta",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: TEL,
        email: CONTACT.email,
        areaServed: "SK",
        availableLanguage: "sk",
      },
      location: { "@id": SHOP_ID },
      sameAs: [MAP_URL],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "IT služby pre firmy",
        itemListElement: [
          ...SERVICES.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, provider: { "@id": ORG_ID } },
          })),
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Prenájom virtuálnych serverov (VPS) so správou",
              description:
                "Virtuálny server s licenciou Windows Server, dennými zálohami, monitoringom a VPN pre zamestnancov.",
              provider: { "@id": ORG_ID },
            },
            // The lowest price of the list in servers.tsx.
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              minPrice: 40,
              priceCurrency: "EUR",
              valueAddedTaxIncluded: false,
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Prenájom tlačiarní EPSON a Konica Minolta",
              provider: { "@id": ORG_ID },
            },
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              minPrice: 45,
              priceCurrency: "EUR",
              valueAddedTaxIncluded: false,
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
          },
        ],
      },
    },
    {
      "@type": "ComputerStore",
      "@id": SHOP_ID,
      name: "AR COMP",
      description: "Predajňa AR COMP v OC Južanka v Trenčíne.",
      url: `${SITE}/`,
      image: `${SITE}/logo.png`,
      telephone: TEL,
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Gen. Svobodu 1",
        postalCode: CONTACT.shopPostalCode,
        addressLocality: CONTACT.shopCity,
        addressCountry: "SK",
      },
      geo: { "@type": "GeoCoordinates", latitude: 48.8744305, longitude: 18.0442446 },
      hasMap: MAP_URL,
      containedInPlace: { "@type": "ShoppingCenter", name: "OC Južanka" },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      areaServed: AREA_SERVED,
      parentOrganization: { "@id": ORG_ID },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "AR COMP",
      alternateName: ["ARcomp", "A & R s.r.o."],
      url: `${SITE}/`,
      inLanguage: "sk-SK",
      publisher: { "@id": ORG_ID },
    },
  ],
};

/** JSON-LD for the homepage: the company, its shop and the website. */
export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
