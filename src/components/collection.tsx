"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  collection,
  localizedCollection,
  type CollectionItem,
} from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import { dict, catBadge } from "@/lib/dict";

// Üzerine gelince 3D eğilme açısı (derece) — premium, abartısız his
const MAX_TILT = 7;

// Koleksiyon kartları da kategori sırasına göre dizilir (ürünlerle tutarlı)
const CATEGORY_ORDER = [
  "Duvar Paneli",
  "Beton Mobilya",
  "Beton Zemin",
  "Beton Saksı",
  "Beton Lavabo",
];
const catRank = (c: string) => {
  const i = CATEGORY_ORDER.indexOf(c);
  return i < 0 ? 99 : i;
};

export function Collection() {
  const { lang } = useLang();
  const tr = dict[lang].collection;
  const sorted = [...collection].sort(
    (a, b) => catRank(a.category) - catRank(b.category),
  );
  return (
    <section id="koleksiyon" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <header className="mb-14 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-architect text-accent">
            {tr.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-medium text-foreground">
            {tr.title}
          </h2>
          <p className="mt-4 text-muted-foreground">
            {tr.desc}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sorted.map((item) => (
            <CollectionCard key={item.code} item={item} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionCard({
  item,
  lang,
}: {
  item: CollectionItem;
  lang: import("@/lib/i18n").Lang;
}) {
  const loc = localizedCollection(item, lang);
  const hasHover = item.imageHover !== item.image;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  // Mobil/dokunmatik: kart ekran ortasına gelince close-up'ı göster (hover taklidi)
  const cardRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!hasHover) return;
    // Sadece hover desteklemeyen (dokunmatik) cihazlarda çalışsın
    if (window.matchMedia("(hover: hover)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasHover]);

  function handleMove(e: React.MouseEvent<HTMLElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * MAX_TILT, ry: px * MAX_TILT, active: true });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0, active: false });
  }

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.active
          ? "transform 0.08s ease-out"
          : "transform 0.5s ease-out",
        transformStyle: "preserve-3d",
      }}
      className="group relative overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border/60 transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={item.image}
          alt={`${loc.name} — ${item.category}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-all duration-700 ease-out ${
            hasHover
              ? `group-hover:opacity-0 ${inView ? "opacity-0" : ""}`
              : "group-hover:scale-[1.05]"
          }`}
        />
        {hasHover && (
          <Image
            src={item.imageHover}
            alt={`${loc.name} — detay`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-cover transition-all duration-700 ease-out group-hover:scale-[1.05] group-hover:opacity-100 ${
              inView ? "scale-[1.05] opacity-100" : "opacity-0"
            }`}
          />
        )}

        <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-foreground backdrop-blur">
          {catBadge(lang, item.category)}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-foreground/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-background backdrop-blur">
          {item.code}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-medium text-foreground">{loc.name}</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {loc.blurb}
        </p>
      </div>
    </article>
  );
}
