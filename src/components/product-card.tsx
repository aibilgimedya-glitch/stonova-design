"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localizedProduct, type Product } from "@/lib/site-data";
import { catBadge } from "@/lib/dict";
import type { Lang } from "@/lib/i18n";

// Maksimum eğilme açısı (derece). Düşük tutuldu — premium, abartısız his.
const MAX_TILT = 7;

export function ProductCard({
  product: p,
  lang = "tr",
}: {
  product: Product;
  lang?: Lang;
}) {
  const loc = localizedProduct(p, lang);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  // Mobil/dokunmatik: kart ekran ortasına gelince close-up'ı göster (hover taklidi)
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!p.imageHover) return;
    // Sadece dokunmatik (hover desteklemeyen) cihazlarda çalışsın
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (canHover) return;

    const el = cardRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      // Kart dikeyde ekranın orta bandındayken aktif olsun
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [p.imageHover]);

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    // -0.5 .. 0.5 normalize
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * MAX_TILT, // üst-alt → X ekseni
      ry: px * MAX_TILT, // sol-sağ → Y ekseni
      active: true,
    });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0, active: false });
  }

  return (
    <Link
      ref={cardRef}
      href={`/urun/${p.slug}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-card transition-shadow hover:shadow-xl hover:shadow-black/10"
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.active
          ? "transform 0.08s ease-out"
          : "transform 0.5s ease-out",
        transformStyle: "preserve-3d",
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={p.image}
          alt={loc.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {p.imageHover && (
          <Image
            src={p.imageHover}
            alt={loc.name + " detay"}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className={`absolute inset-0 object-cover transition-opacity duration-500 group-hover:opacity-100 ${
              inView ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-xs font-medium tracking-wide text-foreground backdrop-blur">
          {catBadge(lang, p.category)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-foreground">{loc.name}</h3>
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
          />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {loc.blurb}
        </p>
      </div>
    </Link>
  );
}
