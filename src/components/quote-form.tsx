"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { products, localizedProduct } from "@/lib/site-data";
import { useLang } from "@/lib/i18n";
import { dict } from "@/lib/dict";

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const WA_NUMBER = "905322906107";

export function QuoteForm() {
  const { lang } = useLang();
  const tr = dict[lang].form;
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ ad: "", telefon: "", urun: "", mesaj: "" });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.ad || !form.telefon) return;
    const text =
      `${tr.waPrefix}\n\n` +
      `👤 ${tr.waName}: ${form.ad}\n` +
      `📞 ${tr.waPhone}: ${form.telefon}` +
      (form.urun ? `\n📦 ${tr.waProduct}: ${form.urun}` : "") +
      (form.mesaj ? `\n💬 ${form.mesaj}` : "");
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
    );
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-card p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
          <Check size={28} />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-foreground">
          {tr.sentTitle}
        </h3>
        <p className="mt-2 max-w-xs text-sm text-muted-foreground">
          {tr.sentDesc}
        </p>
        <a
          href={`https://wa.me/${WA_NUMBER}`}
          target="_blank"
          rel="noopener"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
        >
          <WhatsAppIcon size={18} /> {tr.sentReopen}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl bg-card p-7 shadow-sm sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            {tr.nameLabel}
          </label>
          <input
            required
            value={form.ad}
            onChange={(e) => update("ad", e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
            placeholder={tr.namePlaceholder}
          />
        </div>
        <div className="sm:col-span-1">
          <label className="mb-1.5 block text-sm font-medium text-foreground">
            {tr.phoneLabel}
          </label>
          <input
            required
            value={form.telefon}
            onChange={(e) => update("telefon", e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
            placeholder={tr.phonePlaceholder}
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-sm font-medium text-foreground">
          {tr.productLabel}
        </label>
        <select
          value={form.urun}
          onChange={(e) => update("urun", e.target.value)}
          className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
        >
          <option value="">{tr.productPlaceholder}</option>
          {products.map((p) => {
            const name = localizedProduct(p, lang).name;
            return (
              <option key={p.slug} value={name}>
                {name}
              </option>
            );
          })}
          <option value={tr.productCustom}>{tr.productCustom}</option>
        </select>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-sm font-medium text-foreground">
          {tr.messageLabel}
        </label>
        <textarea
          rows={4}
          value={form.mesaj}
          onChange={(e) => update("mesaj", e.target.value)}
          className="w-full resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
          placeholder={tr.messagePlaceholder}
        />
      </div>

      <button
        type="submit"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        <WhatsAppIcon size={18} /> {tr.submit}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        {tr.note}
      </p>
    </form>
  );
}
