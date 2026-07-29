import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { infoPages } from "@/lib/pages-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function generateStaticParams() {
  return infoPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = infoPages.find((x) => x.slug === slug);
  if (!p) return { title: "Sayfa" };
  const canonical = `/sayfa/${p.slug}`;
  return {
    title: p.title,
    description: p.intro,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "tr_TR",
      url: `https://www.stonova.design${canonical}`,
      siteName: "Stonova Design",
      title: `${p.title} | Stonova Design`,
      description: p.intro,
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.title} | Stonova Design`,
      description: p.intro,
    },
  };
}

export default async function InfoPageView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = infoPages.find((p) => p.slug === slug);
  if (!page) notFound();

  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-32">
        <article className="mx-auto max-w-3xl px-6 pb-24">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft size={16} /> Anasayfa
          </Link>
          <h1 className="mt-8 text-4xl font-light text-foreground sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {page.intro}
          </p>

          <div className="mt-12 space-y-10">
            {page.sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-xl font-semibold text-foreground">{s.h}</h2>
                <p className="mt-3 leading-relaxed text-foreground/80">{s.p}</p>
              </section>
            ))}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
