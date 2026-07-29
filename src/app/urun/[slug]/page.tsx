import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Check } from "lucide-react";
import { products, brand } from "@/lib/site-data";
import { productSeo } from "@/lib/product-seo";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProductJsonLd } from "@/components/json-ld";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return { title: "Ürün bulunamadı" };
  const canonical = `/urun/${p.slug}`;
  return {
    title: p.name,
    description: p.blurb,
    keywords: [p.name, p.category, brand.name, "el dökümü beton"],
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: `https://www.stonova.design${canonical}`,
      siteName: brand.name,
      title: `${p.name} | ${brand.name}`,
      description: p.blurb,
      images: [{ url: p.image, alt: p.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.name} | ${brand.name}`,
      description: p.blurb,
      images: [p.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const seoText = productSeo[slug];
  const related = products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <ProductJsonLd slug={slug} />
      <SiteHeader />
      <main className="flex-1 pt-24">
        <div className="mx-auto max-w-7xl px-6">
          <Link
            href="/#urunler"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft size={16} /> Tüm ürünler
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <div className="godray-top relative aspect-[4/5] overflow-hidden rounded-3xl bg-secondary">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-sm font-semibold uppercase tracking-architect text-accent">
                {product.category}
              </p>
              <h1 className="mt-3 text-4xl font-light text-foreground sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {product.blurb}
              </p>

              <ul className="mt-8 space-y-3">
                {(product.features ?? [
                  "El dökümü, çelik takviyeli beton",
                  "Dış mekana dayanıklı — donma ve UV korumalı",
                  "Projeye özel ölçü ve doku",
                  "Tutarlı tek renk yüzey",
                ]).map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                    <span className="text-foreground/85">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href={`/#iletisim`}
                  className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
                >
                  Bu ürün için teklif al
                </Link>
                <a
                  href={brand.social.whatsapp}
                  className="rounded-full border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  WhatsApp&apos;tan sor
                </a>
              </div>
            </div>
          </div>

          {/* Ürün açıklaması — SEO zengin içerik */}
          {seoText && (
            <div className="mt-20 border-t border-border pt-14">
              <div className="max-w-3xl">
                <h2 className="mb-5 text-2xl font-light text-foreground">
                  {product.name} hakkında
                </h2>
                <p className="text-base leading-loose text-muted-foreground">
                  {seoText}
                </p>
              </div>
            </div>
          )}

          {/* İlgili ürünler */}
          <div className="mt-24 border-t border-border pt-16">
            <h2 className="mb-8 text-2xl font-semibold text-foreground">
              Benzer parçalar
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/urun/${p.slug}`}
                  className="group overflow-hidden rounded-2xl bg-card transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-muted-foreground">{p.category}</p>
                    <h3 className="mt-1 font-semibold text-foreground">
                      {p.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
