"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { nav, brand } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import { dict } from "@/lib/dict";
import { LangSwitcher } from "@/components/lang-switcher";

export function SiteHeader() {
  const { lang } = useLang();
  const tr = dict[lang];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label={brand.name}
          className="relative h-7 w-36 shrink-0"
        >
          <Image
            src="/brand/logo.png"
            alt={brand.name}
            fill
            priority
            className="object-contain object-left"
          />
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-foreground/75 transition-colors hover:text-accent"
            >
              {tr.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LangSwitcher />
          <a
            href="#iletisim"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {tr.header.quote}
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LangSwitcher />
          <button
            onClick={() => setOpen((v) => !v)}
            className="text-foreground"
            aria-label="Menü"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-base font-medium text-foreground/80"
              >
                {tr.nav[item.key]}
              </a>
            ))}
            <a
              href="#iletisim"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground"
            >
              {tr.header.quote}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
