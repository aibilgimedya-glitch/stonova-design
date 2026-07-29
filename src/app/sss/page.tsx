import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { faq } from "@/lib/pages-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Sıkça Sorulan Sorular",
  description:
    "Stonova beton mobilya, teslimat, özel üretim ve sipariş süreci hakkında sık sorulan sorular.",
  alternates: { canonical: "/sss" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.stonova.design/sss",
    siteName: "Stonova Design",
    title: "Sıkça Sorulan Sorular | Stonova Design",
    description:
      "Stonova beton mobilya, teslimat, özel üretim ve sipariş süreci hakkında sık sorulan sorular.",
  },
};

export default function SssPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-32">
        <div className="mx-auto max-w-3xl px-6 pb-24">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft size={16} /> Anasayfa
          </Link>
          <h1 className="mt-8 text-4xl font-light text-foreground sm:text-5xl">
            Sıkça Sorulan <span className="font-semibold">Sorular</span>
          </h1>

          <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
            {faq.map((item) => (
              <details key={item.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-medium text-foreground list-none">
                  {item.q}
                  <span className="text-accent transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-secondary/50 p-8 text-center">
            <p className="text-foreground/80">Sorunuz listede yok mu?</p>
            <Link
              href="/#iletisim"
              className="mt-4 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground"
            >
              Bize Sorun
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
