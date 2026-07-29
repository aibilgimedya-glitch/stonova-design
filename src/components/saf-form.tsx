"use client";

import Image from "next/image";
import { safForm, localizedSafForm, type SafFormItem } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import { catBadge } from "@/lib/dict";
import type { Lang } from "@/lib/i18n";

const copy: Record<Lang, { eyebrow: string; title: string; desc: string }> = {
  tr: {
    eyebrow: "Saf Form",
    title: "Mekan yok — sadece form.",
    desc: "Stüdyo serisinde her parça çıplak beton olarak çekilir. Doku, geometri ve ışık; gerisi yok.",
  },
  en: {
    eyebrow: "Pure Form",
    title: "No setting — just form.",
    desc: "In the studio series each piece is shot as bare concrete. Texture, geometry and light; nothing else.",
  },
  ru: {
    eyebrow: "Чистая форма",
    title: "Без интерьера — только форма.",
    desc: "В студийной серии каждое изделие снято как чистый бетон. Фактура, геометрия и свет; ничего лишнего.",
  },
};

export function SafForm() {
  const { lang } = useLang();
  const tr = copy[lang];
  return (
    <section id="saf-form" className="bg-secondary/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <header className="mb-14 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-architect text-accent">
            {tr.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-medium text-foreground">
            {tr.title}
          </h2>
          <p className="mt-4 text-muted-foreground">{tr.desc}</p>
        </header>

        <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-3">
          {safForm.map((item) => (
            <SafFormCard key={item.name} item={item} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SafFormCard({ item, lang }: { item: SafFormItem; lang: Lang }) {
  const loc = localizedSafForm(item, lang);
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-card ring-1 ring-border/50 transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={item.image}
          alt={`${loc.name} — ${item.category}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
          className="object-cover transition-all duration-700 ease-out group-hover:opacity-0"
        />
        <Image
          src={item.imageHover}
          alt={`${loc.name} — detay`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
          className="object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-foreground backdrop-blur">
          {catBadge(lang, item.category)}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-medium text-foreground">{loc.name}</h3>
      </div>
    </article>
  );
}
