"use client";

import { LANGS, useLang, type Lang } from "@/lib/i18n";

const LABELS: Record<Lang, string> = { tr: "TR", en: "EN", ru: "RU" };

export function LangSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      className={`inline-flex items-center rounded-full border border-foreground/15 p-0.5 ${className}`}
      role="group"
      aria-label="Dil seçimi"
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors ${
              active
                ? "bg-foreground text-background"
                : "text-foreground/55 hover:text-foreground"
            }`}
          >
            {LABELS[l]}
          </button>
        );
      })}
    </div>
  );
}
