"use client";

import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { dict } from "@/lib/dict";

export function AtelierStory() {
  const { lang } = useLang();
  const tr = dict[lang].atelier;
  return (
    <section id="atolye" className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="godray-top relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image
            src="/products/atelier/atolye-genis-yeni.jpg"
            alt="Stonova atölyesi — el dökümü beton"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="reveal-up">
          <p className="mb-4 text-sm font-semibold uppercase tracking-architect text-accent">
            {tr.eyebrow}
          </p>
          <h2 className="text-4xl font-light leading-tight text-foreground sm:text-5xl">
            {tr.titleLine1}
            <br />
            <span className="font-semibold">{tr.titleStrong}</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {tr.desc}
          </p>
          <ul className="mt-8 space-y-4">
            {tr.bullets.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="text-base text-foreground/85">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
