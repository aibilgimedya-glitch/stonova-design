import { brand, products } from "@/lib/site-data";
import { faq } from "@/lib/pages-data";

const SITE_URL = "https://www.stonova.design";
const DEFAULT_OG = `${SITE_URL}/products/fasetali-saksi-lifestyle.jpg`;

/** Tek <script type="application/ld+json"> üretici — server component içinde güvenli. */
function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // schema.org JSON-LD — statik veri, XSS riski yok (site-data tek kaynak)
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Ana sayfa: Organization + LocalBusiness + WebSite + FAQ. */
export function OrganizationJsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: brand.name,
    alternateName: brand.short,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo.png`,
    image: DEFAULT_OG,
    description:
      "El dökümü beton şezlong, masa, saksı, lavabo ve fasetalı mimari paneller. Dış mekanda sessiz lüks.",
    slogan: brand.tagline,
    email: brand.email,
    telephone: brand.phone,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Hacıaliler Mah. Aksu Caddesi No: 36/1",
      addressLocality: "Aksu",
      addressRegion: "Antalya",
      addressCountry: "TR",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
    sameAs: [brand.social.instagram],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: brand.name,
    inLanguage: ["tr-TR", "en", "ru"],
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item: { q: string; a: string }) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLdScript data={organization} />
      <JsonLdScript data={website} />
      <JsonLdScript data={faqPage} />
    </>
  );
}

/** Ürün detay sayfası: Product schema (marka + teklif modeli). */
export function ProductJsonLd({
  slug,
}: {
  slug: string;
}) {
  const p = products.find((x) => x.slug === slug);
  if (!p) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.blurb,
    image: `${SITE_URL}${p.image}`,
    category: p.category,
    url: `${SITE_URL}/urun/${p.slug}`,
    brand: { "@type": "Brand", name: brand.name },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "TRY",
      url: `${SITE_URL}/urun/${p.slug}`,
      seller: { "@type": "Organization", name: brand.name },
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Ürünler",
        item: `${SITE_URL}/#urunler`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: p.name,
        item: `${SITE_URL}/urun/${p.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLdScript data={data} />
      <JsonLdScript data={breadcrumb} />
    </>
  );
}
