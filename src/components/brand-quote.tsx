"use client";

import { useLang } from "@/lib/i18n";
import { dict } from "@/lib/dict";

export function BrandQuote() {
  const { lang } = useLang();
  const tr = dict[lang].quote;
  return (
    <section className="bg-primary py-28 sm:py-36">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-4xl font-light leading-snug text-primary-foreground sm:text-5xl lg:text-6xl">
          {tr.line1}
          <br />
          <span className="font-semibold">{tr.line2}</span>
        </p>
        <p className="mt-7 text-sm tracking-architect text-primary-foreground/50 uppercase">
          {tr.sub}
        </p>
      </div>
    </section>
  );
}
