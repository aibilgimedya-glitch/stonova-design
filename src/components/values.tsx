"use client";

import { values, localizedValue } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";

export function Values() {
  const { lang } = useLang();
  return (
    <section id="hakkimizda" className="border-y border-border bg-card py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const loc = localizedValue(v, lang);
            return (
              <div
                key={v.title}
                className="bg-card p-8 transition-colors hover:bg-secondary/40"
              >
                <span className="text-sm font-semibold text-accent">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {loc.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {loc.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
