"use client";

import Image from "next/image";
import { brand, nav } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import { dict } from "@/lib/dict";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SiteFooter() {
  const { lang } = useLang();
  const tr = dict[lang].footer;
  const trNav = dict[lang].nav;
  const corp = [
    { label: tr.corporateLinks.about, href: "/sayfa/hakkimizda" },
    { label: tr.corporateLinks.faq, href: "/sss" },
    { label: tr.corporateLinks.kvkk, href: "/sayfa/kvkk" },
    { label: tr.corporateLinks.privacy, href: "/sayfa/gizlilik" },
    { label: tr.corporateLinks.cookies, href: "/sayfa/cerez-politikasi" },
  ];
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1.1fr]">
          <div>
            <div className="relative h-8 w-40 brightness-0 invert">
              <Image
                src="/brand/logo.png"
                alt={brand.name}
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/65">
              {tr.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-architect text-primary-foreground/50">
              {tr.explore}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {trNav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-architect text-primary-foreground/50">
              {tr.contact}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
              <li>
                <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="hover:text-accent">
                  {brand.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className="hover:text-accent">
                  {brand.email}
                </a>
              </li>
              <li className="max-w-[15rem] text-primary-foreground/65">{brand.address}</li>
              <li className="pt-2">
                <a
                  href={brand.social.instagram}
                  className="inline-flex items-center gap-2 text-primary-foreground/80 transition-colors hover:text-accent"
                >
                  <InstagramIcon size={18} /> @stonovadesign
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-architect text-primary-foreground/50">
              {tr.corporate}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {corp.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/15 pt-7 text-xs text-primary-foreground/50">
          <span>© 2026 {brand.name}. {tr.rights}</span>
          <span className="tracking-architect">{tr.badge}</span>
        </div>
      </div>
    </footer>
  );
}
