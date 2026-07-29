# STONOVA SITE — Devir Notu
> Yeni conversation başlarken bunu oku

## Proje Konumu
`~/Desktop/stonova-site` (Next.js 16, shadcn/ui, TailwindCSS v4, TypeScript)
Preview: `npm run dev` → localhost:3007
Symlink: `~/kael-os/stonova-site` → aynı yer

## Site Durumu ✅ ÇALIŞIYOR
- **7 ürün** — duvar panelleri (3) + cobogó + fasetalı saksı + küp sehpa + rebar masa
- **Tüm sayfalar** — ana sayfa, /urun/[slug], /sss, /sayfa/[slug] (hakkımızda, kvkk, gizlilik, çerez)
- **Teklif formu API** — POST /api/teklif → Telegram bildirimi ✅
- **Sitemap + robots.txt** ✅

## Mevcut Dosyalar
| Dosya | İçerik |
|---|---|
| `src/lib/site-data.ts` | Tüm ürün, kategori, brand verisi (7 ürün, features listesi) |
| `src/lib/pages-data.ts` | Kurumsal sayfalar + SSS içerikleri |
| `src/components/product-grid.tsx` | Ürün grid — 4 col desktop |
| `src/components/hero.tsx` | Hero section |
| `src/app/api/teklif/route.ts` | Teklif API (Telegram) |
| `public/products/` | Mevcut ürün görselleri |
| `STONOVA_KONSEPT.md` | Marka konsept dokümanı |

## Eksik İletişim Bilgileri (site-data.ts'e işle)
```ts
brand.social.whatsapp = "https://wa.me/905XXXXXXXXX"  // kullanıcıdan al
brand.email = "info@stonovadesign.com"  // gerçek emaili al
brand.social.instagram = "https://instagram.com/stonovadesign"  // gerçek handle'ı al
```

## Görseller — ~/Downloads/'daki JPG'ler (UUID isimli)
Şu an `public/products/` içinde bazı placeholder/yanlış görseller var.
Bu JPG'leri oraya kopyala:

| Kaynak | Hedef | Kullanım |
|---|---|---|
| `~/Downloads/7aed9984-3c66-474d-8977-c6a411926c44.JPG` | `public/products/fasetali-saksi.jpg` | Fasetalı Saksı ürün görseli (GERÇEk atölye fotoğrafı) |
| `~/Downloads/a0e02a18-383d-44a1-aef0-0c1297ff8213.JPG` | `public/products/panel-elmas-closeup.jpg` | Elmas panel hover close-up |
| `~/Downloads/09ecdee0-f443-4d15-a7e2-0741ce042df7.JPG` | `public/products/mantar-sehpa.jpg` | Mantar sehpa (villa terası staged!) |
| `~/Downloads/81e389ce-d9d5-4aec-a8d5-0abc2f9421ef.JPG` | `public/products/rebar-masa.jpg` | Rebar Donatı Masası görseli |
| `~/Downloads/ccea2ca7-fc74-4f00-8e45-45183e118820.JPG` | `public/products/kup-sehpa.jpg` | Küp Beton Sehpa görseli |

Kopyalama komutu:
```bash
cp ~/Downloads/7aed9984-3c66-474d-8977-c6a411926c44.JPG ~/Desktop/stonova-site/public/products/fasetali-saksi.jpg
cp ~/Downloads/a0e02a18-383d-44a1-aef0-0c1297ff8213.JPG ~/Desktop/stonova-site/public/products/panel-elmas-closeup.jpg
cp ~/Downloads/09ecdee0-f443-4d15-a7e2-0741ce042df7.JPG ~/Desktop/stonova-site/public/products/mantar-sehpa.jpg
cp ~/Downloads/81e389ce-d9d5-4aec-a8d5-0abc2f9421ef.JPG ~/Desktop/stonova-site/public/products/rebar-masa.jpg
cp ~/Downloads/ccea2ca7-fc74-4f00-8e45-45183e118820.JPG ~/Desktop/stonova-site/public/products/kup-sehpa.jpg
```

## SIRADA YAPILACAKLAR (öncelik sırasıyla)

### 1. Görselleri kopyala (bash komutu yukarıda)
Ve site-data.ts'i güncelle:
- `fasetali-beton-saksi` → image: `/products/fasetali-saksi.jpg`
- `kup-beton-sehpa` → image: `/products/kup-sehpa.jpg`
- `rebar-beton-masa` → image: `/products/rebar-masa.jpg`
- `fasetali-panel-elmas` → imageHover: `/products/panel-elmas-closeup.jpg`

### 2. HOVER EFEKTİ — KALİF DESIGN TARZI
Kullanıcı: rakip sitede her ürün kartında 2 görsel var:
- Default: geniş açı (whole product)
- Hover: close-up (detay / doku)

**Uygulama planı:**
`site-data.ts`'e `imageHover?: string` ekle.
`product-grid.tsx`'te:
```tsx
// Kart içinde iki Image yükle, CSS opacity transition
<div className="relative aspect-[4/5] overflow-hidden">
  <Image src={p.image} ... className="object-cover transition-opacity duration-500 group-hover:opacity-0" />
  {p.imageHover && (
    <Image src={p.imageHover} ... className="absolute inset-0 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
  )}
</div>
```

### 3. YENİ ÜRÜN: Mantar Beton Sehpa
`09ecdee0.JPG` = villa terasında mantar sehpa — çok güzel sahneleme.
site-data.ts'e ekle:
```ts
{
  slug: "mantar-beton-sehpa",
  name: "Mantar Beton Sehpa",
  category: "Beton Mobilya",
  blurb: "Satranç taşı formu — teras, bahçe ve giriş için asimetrik bir duraklamak.",
  image: "/products/mantar-sehpa.jpg",
  features: ["Organik silindir form, merkez boyun detayı", "45 cm / özel yükseklik", "Dış mekan yüzey kaplama", "Doğal beton veya antrasit finish"]
}
```

### 4. İletişim bilgilerini güncelle
Kullanıcıdan WhatsApp no + gerçek email + Instagram handle al.

### 5. Nano Banana Staging (onay gerekiyor - ücretli)
Ham atölye fotoğrafları → villa terası sahnesine dönüştür.
Özellikle `fasetali-saksi.jpg` (atölye zemini) → villa terası staging.
1 test önce, onay sonra tüm ürünler.

### 6. Vercel Deploy
Domain: stonovadesign.com (kullanıcıdan confirm al)
`vercel --prod` ile deploy.

## Marka Konsept
Stonova = mimari beton obje atölyesi. ARTAIRUS gibi sessiz lüks.
Ton: editoryal, villa/teras sahneleme, bol negatif alan.
Detay: STONOVA_KONSEPT.md
