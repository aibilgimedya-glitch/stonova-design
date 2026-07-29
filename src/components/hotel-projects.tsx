"use client";

import Image from "next/image";
import { hotelProjects, localizedHotelProject, type HotelProject } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n";

const copy: Record<Lang, { eyebrow: string; title: string; desc: string }> = {
  tr: {
    eyebrow: "Otel Projeleri",
    title: "Lüks otellerde Stonova.",
    desc: "El dökümü beton, butik otellerin karşılama, lounge ve geçiş alanlarında mimari bir imzaya dönüşüyor.",
  },
  en: {
    eyebrow: "Hotel Projects",
    title: "Stonova in luxury hotels.",
    desc: "Hand-cast concrete becomes an architectural signature in the reception, lounge and transition areas of boutique hotels.",
  },
  ru: {
    eyebrow: "Отельные проекты",
    title: "Stonova в люкс-отелях.",
    desc: "Литой бетон становится архитектурным акцентом в зонах ресепшн, лаундж и переходах бутик-отелей.",
  },
};

// Ürün etiketi çevirileri (chip'ler için)
const PRODUCT_I18N: Record<string, { en: string; ru: string }> = {
  "Wave Vertical Panel": { en: "Wave Vertical Panel", ru: "Панель Wave Vertical" },
  "Yuvarlak Beton Saksı": { en: "Round Concrete Planter", ru: "Круглое бетонное кашпо" },
  "Urban Grid Perde": { en: "Urban Grid Screen", ru: "Экран Urban Grid" },
  "Beton Sehpa": { en: "Concrete Table", ru: "Бетонный столик" },
  "Cobogó Perde Blok": { en: "Cobogó Breeze Block", ru: "Блок Кобого" },
};

function productLabel(name: string, lang: Lang): string {
  if (lang === "tr") return name;
  return PRODUCT_I18N[name]?.[lang] ?? name;
}

export function HotelProjects() {
  const { lang } = useLang();
  const tr = copy[lang];
  return (
    <section id="projeler" className="py-24 sm:py-32">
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

        <div className="space-y-8 sm:space-y-12">
          {hotelProjects.map((p, i) => (
            <ProjectRow key={p.scene} project={p} lang={lang} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({
  project,
  lang,
  reverse,
}: {
  project: HotelProject;
  lang: Lang;
  reverse: boolean;
}) {
  const loc = localizedHotelProject(project, lang);
  return (
    <article className="grid items-center gap-6 lg:grid-cols-5 lg:gap-10">
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-border/60 lg:col-span-3 ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={project.image}
          alt={`${loc.scene} — Stonova`}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-foreground backdrop-blur">
          {loc.scene}
        </span>
      </div>

      <div className={`lg:col-span-2 ${reverse ? "lg:order-1" : ""}`}>
        <h3 className="text-2xl font-medium text-foreground sm:text-3xl">{loc.title}</h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{loc.blurb}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.products.map((pr) => (
            <span
              key={pr}
              className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground"
            >
              {productLabel(pr, lang)}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
