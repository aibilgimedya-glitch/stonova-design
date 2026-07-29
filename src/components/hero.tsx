"use client";

import { useEffect, useRef } from "react";
import { brand } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import { dict } from "@/lib/dict";

export function Hero() {
  const { lang } = useLang();
  const tr = dict[lang].hero;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Akışkan açılış: scroll kilidi YOK. Video sessiz + loop ile arka planda oynar.
    // Düşük pil / autoplay engelinde poster kalır, kullanıcı yine de akıcı kaydırır.
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.play().catch(() => {});
    }
  }, []);

  return (
    <section className="godray-top relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Arka plan sinematik şömine videosu — mobil + masaüstü, loop, akışkan */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/products/catalog/hero-poster-flame.jpg"
        >
          <source src="/products/catalog/hero-fireplace.mp4" type="video/mp4" />
        </video>
        {/* Beton karartma — metin okunur kalsın ama görsel atmosferi nefes alsın */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6">
        <div className="max-w-2xl reveal-up">
          <p className="mb-5 text-sm font-semibold uppercase tracking-architect text-white/70">
            {brand.short} · {tr.eyebrow}
          </p>
          <h1 className="text-balance text-5xl font-light leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            {tr.title1}
            <br />
            <span className="font-semibold">{tr.title2}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
            {tr.desc}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#urunler"
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg shadow-black/20 transition-transform hover:scale-[1.03]"
            >
              {tr.ctaCollection}
            </a>
            <a
              href="#iletisim"
              className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              {tr.ctaQuote}
            </a>
          </div>
        </div>
      </div>

      {/* Kaydır ipucu */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-pulse text-xs uppercase tracking-architect text-white/50">
        {tr.scroll}
      </div>
    </section>
  );
}
