"use client";

import Image from "next/image";
import { atelierShots, localizedAtelierShot, type AtelierShot } from "@/lib/site-data";
import { useLang, type Lang } from "@/lib/i18n";
import { dict } from "@/lib/dict";

export function Craft() {
  const { lang } = useLang();
  const tr = dict[lang].craft;
  const [hero, ...rest] = atelierShots;

  return (
    <section id="zanaat" className="bg-primary py-24 text-primary-foreground sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-architect text-primary-foreground/60">
            {tr.eyebrow}
          </p>
          <h2 className="text-4xl font-light leading-tight sm:text-5xl">
            {tr.titlePre}<span className="font-semibold">{tr.titleStrong}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-primary-foreground/70">
            {tr.desc}
          </p>
        </div>

        {/* Büyük sinematik hero kare */}
        <CraftShot
          shot={hero}
          lang={lang}
          className="aspect-[16/10] sm:aspect-[2/1]"
          priority
        />
        {/* Altında üretim kareleri */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((shot) => (
            <CraftShot key={shot.image} shot={shot} lang={lang} className="aspect-[4/5]" />
          ))}
        </div>
      </div>
    </section>
  );
}

function CraftShot({
  shot,
  lang,
  className = "",
  priority = false,
}: {
  shot: AtelierShot;
  lang: Lang;
  className?: string;
  priority?: boolean;
}) {
  const loc = localizedAtelierShot(shot, lang);
  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl ${className}`}
    >
      <Image
        src={shot.image}
        alt={loc.title}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        priority={priority}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="text-xl font-semibold text-white">{loc.title}</h3>
        <p className="mt-1 max-w-md text-sm leading-relaxed text-white/75">
          {loc.desc}
        </p>
      </figcaption>
    </figure>
  );
}
