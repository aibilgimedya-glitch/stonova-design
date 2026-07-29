import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { LanguageProvider } from "@/lib/i18n";
import { OrganizationJsonLd } from "@/components/json-ld";
import "./globals.css";

const OG_IMAGE = "/products/fasetali-saksi-lifestyle.jpg";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.stonova.design"),
  title: {
    default: "Stonova Design — Beton Mobilya & Mimari Dış Mekan Tasarımı",
    template: "%s | Stonova Design",
  },
  description:
    "Stonova Design — el dökümü beton şezlong, masa, saksı ve fasetalı mimari paneller. Dış mekanda sessiz lüks. Villalar ve bahçeler için sürdürülebilir beton mobilya koleksiyonu.",
  keywords: [
    "beton mobilya",
    "beton şezlong",
    "beton masa",
    "beton saksı",
    "beton lavabo",
    "dış mekan mobilya",
    "mimari beton panel",
    "fasetalı beton panel",
    "el dökümü beton",
    "Stonova Design",
    "outdoor furniture",
    "concrete furniture",
  ],
  authors: [{ name: "Stonova Design", url: "https://www.stonova.design" }],
  creator: "Stonova Design",
  publisher: "Stonova Design",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_US", "ru_RU"],
    url: "https://www.stonova.design",
    siteName: "Stonova Design",
    title: "Stonova Design — Dış Mekanda Sessiz Lüks",
    description:
      "El dökümü beton şezlong, masa, saksı ve mimari paneller. Villalar ve bahçeler için premium dış mekan koleksiyonu.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Stonova Design — el dökümü beton mobilya ve mimari paneller",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stonova Design — Dış Mekanda Sessiz Lüks",
    description: "El dökümü beton mobilya & mimari dış mekan tasarımı.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <OrganizationJsonLd />
        <LanguageProvider>
          {children}
          <WhatsAppFloat />
        </LanguageProvider>
      </body>
    </html>
  );
}
