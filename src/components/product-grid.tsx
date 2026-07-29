"use client";

import { useEffect, useState } from "react";
import { products } from "@/lib/site-data";
import { ProductCard } from "@/components/product-card";
import { useLang } from "@/lib/i18n";
import { dict } from "@/lib/dict";

// Kategori sırası — üstte duvar paneli + mobilya, en altta lavabo
const CATEGORY_ORDER = [
  "Duvar Paneli",
  "Beton Mobilya",
  "Beton Zemin",
  "Beton Saksı",
  "Beton Lavabo",
] as const;

export function ProductGrid() {
  const { lang } = useLang();
  const tr = dict[lang].products;
  // null = Tümü; aksi halde ürün category değeri ("Duvar Paneli" vb.)
  const [active, setActive] = useState<string | null>(null);

  // Kategoriler bölümünden gelen filtre olayını dinle
  useEffect(() => {
    const onFilter = (e: Event) => {
      const detail = (e as CustomEvent).detail as string | null;
      setActive(detail ?? null);
    };
    window.addEventListener("stonova:filter", onFilter as EventListener);
    return () => window.removeEventListener("stonova:filter", onFilter as EventListener);
  }, []);

  const allGroups = CATEGORY_ORDER.map((cat) => ({
    cat,
    label: tr.categories[cat] ?? cat,
    items: products.filter((p) => p.category === cat),
  })).filter((g) => g.items.length > 0);

  const groups = active ? allGroups.filter((g) => g.cat === active) : allGroups;
  const allLabel = lang === "en" ? "All" : lang === "ru" ? "Все" : "Tümü";

  return (
    <section id="urunler" className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-architect text-accent">
            {tr.eyebrow}
          </p>
          <h2 className="text-4xl font-light text-foreground sm:text-5xl">
            {tr.titlePre}
            <span className="font-semibold">{tr.titleStrong}</span>
          </h2>
        </div>
        <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
          {tr.desc}
        </p>
      </div>

      {/* Kategori filtre çubuğu */}
      <div className="mb-14 flex flex-wrap gap-2.5">
        <button
          onClick={() => setActive(null)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
            active === null
              ? "border-foreground bg-foreground text-background"
              : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
          }`}
        >
          {allLabel}
        </button>
        {allGroups.map((g) => (
          <button
            key={g.cat}
            onClick={() => setActive(g.cat)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              active === g.cat
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="space-y-20">
        {groups.map((g) => (
          <div key={g.cat}>
            <div className="mb-8 flex items-center gap-5">
              <h3 className="text-2xl font-semibold text-foreground sm:text-3xl">
                {g.label}
              </h3>
              <span className="h-px flex-1 bg-border" />
              <span className="text-sm tracking-architect text-muted-foreground">
                {g.items.length.toString().padStart(2, "0")}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {g.items.map((p) => (
                <ProductCard key={p.slug} product={p} lang={lang} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
