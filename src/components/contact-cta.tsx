"use client";

import Image from "next/image";
import { Mail, MessageCircle, Clock, Phone, MapPin } from "lucide-react";
import { brand, brandHoursI18n } from "@/lib/site-data";
import { QuoteForm } from "@/components/quote-form";
import { useLang } from "@/lib/i18n";
import { dict } from "@/lib/dict";

export function ContactCta() {
  const { lang } = useLang();
  const tr = dict[lang].contact;
  return (
    <section
      id="iletisim"
      className="godray-top relative overflow-hidden py-24 sm:py-32"
    >
      <Image src="/products/panel-yildiz.jpg" alt="" fill className="object-cover" />
      <div className="absolute inset-0 bg-primary/90" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-architect text-accent">
            {tr.eyebrow}
          </p>
          <h2 className="text-balance text-4xl font-light text-primary-foreground sm:text-5xl">
            {tr.titleLine1}
            <br />
            <span className="font-semibold">{tr.titleStrong}</span>
          </h2>
          <p className="mt-5 max-w-md text-lg text-primary-foreground/75">
            {tr.desc}
          </p>

          <ul className="mt-8 space-y-4 text-primary-foreground/85">
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-accent" />
              <a href={`mailto:${brand.email}`} className="hover:text-accent">
                {brand.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-accent" />
              <a
                href={`tel:${brand.phone.replace(/\s/g, "")}`}
                className="hover:text-accent"
              >
                {brand.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MessageCircle size={20} className="text-accent" />
              <a href={brand.social.whatsapp} className="hover:text-accent">
                {tr.whatsappLink}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-accent" />
              <span>{brand.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock size={20} className="text-accent" />
              <span>{brandHoursI18n[lang]}</span>
            </li>
          </ul>
        </div>

        <QuoteForm />
      </div>
    </section>
  );
}
