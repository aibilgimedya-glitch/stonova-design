"use client";

import Image from "next/image";
import { categories, localizedCategory } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import { dict } from "@/lib/dict";

export function Categories() {
  const { lang } = useLang();
  const tr = dict[lang].categories;
  return (
    <section id="kategoriler" className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-architect text-accent">
            {tr.eyebrow}
          </p>
          <h2 className="text-4xl font-light text-foreground sm:text-5xl">
            {tr.titlePre}<span className="font-semibold">{tr.titleStrong}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {categories.map((c, i) => {
            const loc = localizedCategory(c, lang);
            return (
              <a
                key={c.title}
                href="#urunler"
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent("stonova:filter", { detail: c.match[0] })
                  );
                }}
                className={`group relative overflow-hidden rounded-2xl ${
                  i === 0 ? "md:col-span-2 md:aspect-[2.4/1]" : "aspect-[3/2]"
                }`}
              >
                <Image
                  src={c.image}
                  alt={loc.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-0 left-0 p-7">
                  <h3 className="text-2xl font-semibold text-white">{loc.title}</h3>
                  <p className="mt-1.5 text-sm text-white/80">{loc.desc}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
