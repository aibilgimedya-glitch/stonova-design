# 🎯 STONOVA — Lifestyle Görsel Üretimi DEVİR NOTU
> Yeni session bunu OKU → kaldığımız yerden kesintisiz devam et. (2026-06-13)

---
## 🟢 GÜNCEL DURUM (2026-06-16) — SİTE CANLI, TESLİM AŞAMASI

**Proje:** `~/Desktop/stonova-site/` (Next.js 16). Müşteri: Damla. Site → NFC anahtarlık linki.

### CANLI
- **Domain: `www.stonova.design`** (Vercel'den alındı, www + apex çalışıyor, HTTP 200). Deploy: `npx vercel --prod --yes`.
- Tüm tasarımlarda **`www.` başta** kullanılacak (kafa karışıklığı olmasın — .co/.com yok). ICANN mail doğrulaması 15 gün içinde yapılmalı.
- **NFC:** Anahtarlıklara `www.stonova.design` yazılıyor (KAEL ile alakası YOK, stonova markası). "NFC Tools" app → Write URL → her tag'e tek tek dokun (~5sn) → 3-5 test → sonra Lock (kalıcı). Link bozulmaz; siteyi uzaktan güncellemek tag'i etkilemez.

### SON YAPILAN DÜZENLEMELER (bugün)
- Hero: şömine videosu (mobil+masaüstü, loop, akışkan, scroll-lock YOK). Video 3.2MB→205KB sıkıştırıldı, poster `hero-poster-flame.jpg`.
- Koleksiyon'dan Forma Sink (FS-01) lavabo kartı kaldırıldı (lavabolar Ürünler>Beton Lavabo'da 4 adet).
- **Duvar panelleri tek yere toplandı:** Yıldız + Rölyef paneli Ürünler'den çıkarıldı, **Koleksiyon'a taşındı** (YFP-01, RFP-01). Ürünler'de Duvar Paneli grubu + kategori kartı kalktı.
- Fasetalı Beton Saksı geri eklendi. Mantar hover düzeltildi.

### ⏳ BEKLEYEN
- **AI "Mekânında Gör"** (`/mekanda-gor` + `src/app/api/mekanda-gor/route.ts`): kod hazır + CANLI, rate-limit (IP/gün 3, global/gün 50). **KEY BAĞLANDI** (2026-06-16): yeni free-tier proje (Gemini Project 2, `AQ.Ab8RN6KjH2Nc58...`), `.env.local` + Vercel production env'de. Yazı modeli çalışıyor. **ANCAK:** `gemini-2.5-flash-image` (Nano Banana) free tier GÜNLÜK hakkı çok düşük → kota varken AI üretir, dolunca sayfa otomatik "WhatsApp'tan gönder" fallback'ine düşer. **Sınırsız için:** projeye $5-10 kredi yükle (image ~$0.04/görsel, 50/gün cap ile aylarca yeter) — Yiğit "free tier only" dediği için yapılmadı. Eski key'ler 2 prepay projeye bağlı, bakiye 0 (kullanma).
- ICANN mail doğrulama, opsiyonel `info@stonova.design` mail kutusu.

### Önemli dosyalar
`src/lib/site-data.ts` (products[], collection[], categories[], safForm[], hotelProjects[]) · `src/components/hero.tsx` · `src/components/product-grid.tsx` (boş kategori otomatik gizlenir, l.38)
---


## NE YAPIYORUZ
Stonova Design beton ürün kataloğundaki ürünlerin **lifestyle (mekanda kullanım) + close-up (hover)** görsellerini üretiyoruz. Her ürün için: 1 yatay lifestyle (16:9) + 1 close-up (3:4). Sonra siteye yeni "Koleksiyon" bölümü olarak eklenecek.

## ✅ TAMAMLANAN (lifestyle + close-up tam)
- **VF-01** Vertical Flute (oturma odası, kedi köşede+2 kitap)
- **CL-01** Cross Line (oturma odası, şömine)
- **ML-01** Monument Lion (yatak odası yan duvar, lamba+kitap)
- **PG-01** Polygon Geometry (bahçe yolu golden hour, lavanta)
- **RC-01** Radius Curve (teras golden hour, şezlong)
Dosyalar: `public/products/catalog/<kod>-<isim>-lifestyle.jpg` + `-closeup.jpg`

## 🔴 KALAN ÜRÜNLER (~16 + Yiğit'in attığı bahçe çiti & bahçe yolu)
Katalog ürün→sayfa haritası (`~/Desktop/stonova/katalog resimleri/sayfa_X_Y.png`):
- sayfa_8_9: VC-01✅(sol) ML-01✅(sağ)
- sayfa_10_11: VF-01✅(sol) CL-01✅(sağ)
- sayfa_12_13: RC-01 Raw Concrete(sol) RC-02 Raw Concrete(sağ)
- sayfa_14_15: PG-01✅(sol) PR-01 Prism(sağ)
- sayfa_18_19: TG-01 Terra Grid(sol) SS-01 Solid Step(sağ)
- sayfa_20_21: CFP-01 Frame(sol) DP-01 Diamond Plate(sağ)
- sayfa_22_23: FL-01 Flow Line(sol) WVP-01 Wave Vertical(sağ)
- sayfa_24_25: RP-01 Ripple(sol) VL-01 Vertical Line(sağ)
- sayfa_26_27: RC-01 Radius Curve✅(sol) LP-01 Linear(sağ)
- sayfa_28_29: IP-01 Impera(sağ)
- sayfa_30_31: FS-01/FS-02 Forma Sink (LAVABOLAR — iç mekan banyo)
- VC-01 lifestyle eksik (yatak odası "olmaz" demişti, yeniden gerekebilir)

## 📐 REÇETE (Yiğit onaylı — DEĞİŞMEZ)
1. **REFERANS ZORUNLU:** Katalog sayfasından ürünü ffmpeg ile crop et (logo/swatch/url HARİÇ) → media_upload → curl PUT → media_confirm → generate_image `medias[role:image]`. Referanssız ASLA.
2. **SADE PROMPT:** Uzun/"REMOVE" promptu Higgsfield'ı TAKIYOR (3-7dk ölü kalıyor). Kısa, akıcı prompt → anında gelir.
3. **SAHNE ÖZGÜRLÜĞÜ:** Katalogdan SADECE taş/geometri al, sahneyi/mekanı SEN sinematik kur. Katalog sahnesini kopyalama = maket/yapay.
4. **TON AYRIMI:** Dış mekan (bahçe/teras/zemin) = GOLDEN HOUR sıcak altın yan ışık + uzun gölge. İç mekan (oturma/yatak) = yumuşak doğal gün ışığı. İkisi de shallow DOF + sıcak gri-bej.
5. **KALIP BETON = ASLA ÇATLAK.** "smooth flawless mold-cast concrete, no cracks". (ML-01 ham taş dokusu hariç ama o da kırık değil.)
6. **AÇI ÇEŞİTLİLİĞİ:** Hep aynı geniş yatay açı olmaz. Geniş/alçak dramatik/açılı/yakın köşe/kuşbakışı karıştır.
7. **YAŞANMIŞLIK:** Ortama özel objeler, her sahnede FARKLI. Kedi her yerde DEĞİL. Boş kap/saksı OLMAZ (içi dolu). Gerçek klasik kitaplar.
8. **CLOSE-UP DOKU:** extreme macro + keskin yön ışığı/derin gölge + gözenek/agrega + bokeh (shallow DOF). VC-01 yıldız + ML-01 taş close-up = standart.
9. Model: `nano_banana_pro` 2k. Lifestyle 16:9, close-up 3:4.

## 🔧 İŞ AKIŞI (her ürün)
```
1. crop:   ffmpeg -i sayfa_X_Y.png -vf "crop=1460:1180:215:215" ref.png  (sağ sayfa için x~1820)
2. upload: media_upload(filename) → curl PUT presigned → media_confirm(media_id, image)
3. üret:   generate_image(nano_banana_pro, 2k, 16:9, medias[{value:media_id,role:image}], SADE prompt)
4. bekle:  Bash run_in_background "sleep 45" → notification → job_display(id) → curl indir
5. göster: /usr/bin/open -a Preview <dosya>
```
Crop'lar: `public/products/catalog/refs/` · Çıktılar: `public/products/catalog/`

## ⚠️ HIGGSFIELD
- Plan: creator, ~1428 kredi. Her nano_banana_pro = **2 kredi** (unlimited MCP'den GEÇMİYOR, sadece web UI'da bedava).
- Claude in Chrome ile web UI sürülemiyor (SPA idle olmuyor) — MCP'den devam.
- Uzun prompt takılırsa → iptal et, sade prompt'la yeniden bas.

## 🌐 SİTE ENTEGRASYONU — ✅ YAPILDI (2026-06-13)
- **Koleksiyon bölümü CANLI:** `src/components/collection.tsx` + `src/lib/site-data.ts` (`collection[]`) + `page.tsx`'e eklendi (ProductGrid sonrası, `#koleksiyon`).
- Kart: gündüz/lifestyle ana + **hover** (gece veya close-up) + `kod·isim·ölçü` + kategori. ProductCard pattern, Tailwind v4.
- **6 ürün eklendi:** WVP-01, RC-02, FS-01, BL-01(Botanik Yaprak), RF-01(Rölyef Fasetalı), KUP-01.
- Görseller: `public/products/catalog/` (8-10MB, Next Image optimize). Telegram'a giderken `ffmpeg scale=1600 -q5` ile sıkıştır (>10MB limit).
- Dev: `preview_start name=stonova` (port 3007). Localhost canlı.

## 🧠 İLGİLİ MEMORY (otomatik yüklenir)
lifestyle-yasanmislik.md · gorsel-referans-zorunlu.md · kalip-beton-catlak-yok.md

## 🎨 SONRAKİ FAZ — GENEL SİTE TASARIMI (Yiğit 2026-06-13)
- **Rakip/referans = KALİF DESIGN** → https://www.kalifdesign.com/tr/
- Yiğit: "genel site tasarımı rakip firmanınkine çok benzesin." (ARTAIRUS DEĞİL — konsept dosyası eski.)
- Yapılacak: `clone-website` skill ile kalifdesign.com tasarım dilini (hero, layout, renk paleti, tipografi, kategori grid, bölüm yapısı, animasyon) çıkar → Stonova markasına uyarla. Mevcut Koleksiyon bölümü (8 ürün) korunur.
- Yiğit'in attığı pastel kategori grid muhtemelen Kalif'e ait referans.

## SON DURUM (2026-06-13 akşam)
**Bugün biten ürünler (lifestyle+closeup, çoğu zengin):** RC-02, FS-01 (2 closeup), WVP-01 (gündüz+gece+ışık-cu+çiçek-cu+gece-cu+otel-lobisi!), BL-01 Botanik (yatak odası+cu), RF-01 Rölyef Fasetalı (mutfak), KUP-01 Küp Sehpa (form-cu + iki-kadın lifestyle).
**Site:** Koleksiyon bölümü canlı, 6 ürün. WVP gündüz→gece hover.
**Yeni öğrenmeler (memory'de):** motif=gerçek kalıp birebir (uydurma yok); kitap yere yığma yok; saksı=Stonova ürünü; sıcak atmosfer "o hava" (akşam+lamba+golden); close-up referans tekniği (karmaşık form için); insanlı varyasyon (kadın sohbet, fotoreal); göndermeden zoom-QA; Telegram >10MB sıkıştır.
**Bekleyen:** WVP otel lobisi'ni Yiğit "kötü/steril" buldu → daha sıcak/yaşanmış lobi gerekebilir. Otel lobisi serisi (RC/BL/RF) + her ürün close-up isteği sürüyor. Kalan katalog ürünleri (Frame, Diamond Plate, Prism, Terra Grid vb.) + bahçe çiti/yolu.
**Higgsfield notu:** bugün ara sıra render fail + confirm takıldı → kendi job_id'ni direkt `medias.value` olarak ref ver (upload/confirm bypass), fail'de 1 retry.

## 🎨 KALIF REDESIGN (2026-06-14) — quiet-luxury monokrom
Referans: **kalifdesign.com** (Odoo, "Concrete Furniture Designs", Montserrat + monokrom).
Mevcudun ÜSTÜNE uygulandı (içerik/ürün korundu, tasarım dili döndü):
- `globals.css`: amber/god-ray accent → **saf monokrom** (#000 vurgu, #F3F4F6 soğuk gri zemin, #FFF kart, accent=siyah, radius 0.625→0.4). God-ray amber → nötr.
- `hero.tsx`: panel-elmas → **dp-01 lifestyle (şömine+diamond plate)** Kalif dramatik hero. Image fill flex çakışması → `absolute inset-0` wrapper'a alındı.
- `brand-quote.tsx`: açık → **dramatik siyah bölüm** (Kalif imzası).

### ⚠️ KRİTİK BUG: Next.js Image 9MB+ JPG'leri bozuk PNG'ye çeviriyor (beyaz render)
- Belirti: büyük katalog görselleri hero'da fill ile **beyaz** çıkıyor (optimize webp/png bozuk).
- Çözüm: ffmpeg ile küçült (`dp-01-hero.jpg` 9.3MB→629KB) + Image'e `unoptimized` prop.
- TODO: tüm catalog görselleri 8-10MB → toplu küçültülmeli (perf + bu bug).
- Kalan: hero EN ÜSTünde nav linkleri açık duvarda soluk (scroll'da düzeliyor) — istenirse üst karartma artırılır.

## 🖼️ GÖRSEL DÜZELTMELERİ + KALICI OPTİMİZASYON (2026-06-14)
- **Fasetalı Beton Saksı**: yanlış (koyu/kaba) close-up hover kaldırıldı → sadece zoom.
- **Rölyef Fasetalı Panel (RF-01)**: Collection'dan kaldırıldı.
- **Collection'a 5 yeni ürün**: ML-01 Monument Lion, CL-01 Cross Line, VF-01 Vertical Flute (Duvar Paneli); PG-01 Polygon, RCV-01 Radius Curve (Beton Zemin) → toplam 12 kart.
- **Collection kartlarına 3D tilt** eklendi (ProductCard ile aynı MAX_TILT=7 mouse-tilt).
- **KALICI: tüm catalog görselleri küçültüldü** (53 dosya, 10MB→~600KB, ffmpeg 2400px). Orijinaller `_image_backup_orig/` (public dışı, gitignore).
- **next.config: `images:{unoptimized:true}`** — Next'in webp/avif dönüşümü bu JPG'leri bozuyordu (beyaz render). Görseller zaten küçük olduğu için ham servis = hızlı + bug yok. Bu olmadan yeni kartlar beyaz çıkıyordu.
- Bilinen ufak sorun: Categories + Collection ikisi de `id="koleksiyon"` (geçersiz HTML, nav anchor ilkine gider). Düzeltilebilir.

## 🔥 HERO SİNEMATİK AÇILIŞ VİDEOSU (2026-06-14)
- Hero artık **video**: şömine sönük → kadın sayfa çevirir → ateş tutuşup alevlenir (Seedance 2.0, start_image=sönük + end_image=alevli, 5sn 1080p).
- Dosyalar: `public/products/catalog/hero-fireplace.mp4` (3.2MB), poster `dp-01-hero-sonuk.jpg` (587KB), kaynak still `dp-01-hero-sonuk.png`.
- hero.tsx: `<video autoPlay muted playsInline poster=sönük>` loop YOK → son karede alevli donar.
- Üretim: Nano Banana Pro (sönük still, scene preservation dp-01 referans) → Seedance 2.0 (first/last frame). Higgsfield job: still b6cc2e65, video 35893764.
- Çift id düzeltildi: Categories `#kategoriler`, Collection `#koleksiyon` (nav anchor temiz).

## ✅ SİTE ENTEGRASYONU TAMAM (2026-06-14)
Üretilen tüm görseller site-data.ts'e dizildi (build sağlam, hata yok):
- **Collection (Mekânda Stonova):** Forma Sink → fs-01-vintage-acikgri + fs-01-su-gideri (hover); UG-01 Urban Grid yeni ürün eklendi (ug-01-profil-sicak + ug-01-ten-closeup).
- **products (Tüm Ürünler):** Yıldız → yildiz-01-lifestyle; Rölyef → rolyef-01-lifestyle; Küp → kup-01-oturma-odasi + kup-01-closeup; Rebar → rebar-01-teras + rebar-01-closeup; Mantar → mantar-01-okuma-kosesi + mantar-01-closeup; Fasetalı Saksı → fasetali-saksi-closeup-v2 (hover).
- Kaldırılanlar: Elmas Panel (saçma), Mantar+Fasetalı Saksı yanlış close-up'ları, çift id.
- Kullanılmayan üretimler (durur, referanssız): fs-01-forma-sink-v2/detay (antrasit), ug-01-koridor/profil (eski), ug-01-genis (yedek geniş açı).
- ⏳ Kalan: Yuvarlak Saksı + Cobogó hâlâ eski stüdyo görseli (kabul edilebilir, sade). İstenirse yenilenebilir.

---

## 🔄 DEVİR — YENİ SOHBET BAŞLANGICI (2026-06-15)

**Müşteri:** Damla / Stonova Design (Antalya mimar) — beton mobilya markası. İş: web sitesi (15K kayıtlı). Odak: **WEB DİZAYN**.

### Nerede kaldık (site HAZIR, üstüne devam)
- Site: `~/Desktop/stonova-site` (Next.js 16 + shadcn + Tailwind v4). Çalıştır: `preview_start name=stonova` → localhost:3007.
- **Kalif redesign uygulandı** (kalifdesign.com referans): saf monokrom, Montserrat, quiet-luxury. `globals.css` nötr/siyah accent, radius 0.4.
- **Hero = video**: şömine sönük→alevlenir (`public/products/catalog/hero-fireplace.mp4`). "Mekanın Cildi" başlık.
- **Koleksiyon (Mekânda Stonova):** 12 kart, 3D tilt, hover (gündüz→gece/close-up). `src/components/collection.tsx` + `src/lib/site-data.ts` (`collection[]`).
- **Ürünler grid:** `product-grid.tsx` + `products[]`. WhatsApp float butonu (905322906107), Teklif Al → wa.me.
- **next.config:** `images:{unoptimized:true}` (büyük JPG beyaz render bug'ı için ZORUNLU). Catalog görselleri 2400px küçültülmüş, orijinal `_image_backup_orig/`.

### Kalan işler (Yiğit'le netleştir)
- Yuvarlak Saksı + Cobogó hâlâ eski stüdyo görseli → yenilenebilir.
- Kalan katalog ürünleri (Frame, Diamond Plate, Prism, Terra Grid, bahçe çiti/yolu).
- Otel lobisi serisi (RC/BL/RF) — önceki lobi "steril" bulundu, daha sıcak/yaşanmış gerek.
- Genel tasarım/bölüm iyileştirmesi istenebilir.

### İlgili memory (otomatik yüklenir)
lifestyle-yasanmislik · gorsel-referans-zorunlu · kalip-beton-catlak-yok · stonova-lifestyle-uretim · stonova-closeup-referans-teknigi · golden_hour_cinematic_still

### Görsel üretim notları (Stonova)
- Nano Banana Pro 2K, referans ZORUNLU (gorsel-referans-zorunlu), kalıp beton ASLA çatlak/kırık.
- Higgsfield: kendi job_id'ni `medias.value`'ya ver (upload/confirm bazen takılıyor), fail'de 1 retry.
- Telegram bot: token `/tmp/tg_token.txt`, chat 1710957358. >10MB ffmpeg ile sıkıştır.

### NOT (ayrı iş, bitti — karıştırma)
Yiğit'in KİŞİSEL golf fotoğrafları + golf FPV video + timsah mizah görseli = ayrı kişisel iş, Stonova değil. Reçeteler: `golf-foto-ton-recetesi.md`, `golden_hour_cinematic_still.md`. Golf FPV V3/V4 hazır (SFX bekliyor), timsah görseli final (turkuaz Apple Watch Ultra).

---

## ✅ 2026-06-15 OTURUMU — Site iyileştirme + 2 yeni bölüm (teslim turu)
**Kategori filtresi:** ProductGrid'e pill filtre çubuğu (Tümü + 5 kategori), Categories kartları `stonova:filter` custom event ile o kategoriyi filtreliyor. categories[]'e `match[]` alanı eklendi.
**Boş link:** header logo `href="#"` → smooth scroll-to-top.
**Yuvarlak Saksı:** golden hour lifestyle + doku close-up hover (catalog/yuvarlak-01-*.jpg). Mevcut görseli referans alıp Higgsfield ile üretildi.
**Fasetalı Saksı KALDIRILDI** (Yiğit istemedi): products[]'tan çıkarıldı, kategori "Beton Saksı" görseli Yuvarlak'a çevrildi.
**SAF FORM bölümü (yeni):** `components/saf-form.tsx` + site-data `safForm[]`. Stüdyo çekimleri "Mekan yok — sadece form" başlığı altında. 6 ürün (Yıldız, Rölyef, Cobogó, Mantar, Küp, Rebar), hover close-up. Görseller `public/products/safform/`. Page: Collection sonrası.
**Cobogó:** products grid'inden çıkarıldı → Saf Form'da (stüdyo). breeze-block görselleri küçültüldü.
**OTEL PROJELERİ bölümü (yeni):** `components/hotel-projects.tsx` + site-data `hotelProjects[]`. Başlık "Mekânda Stonova". 3 lüks otel sahnesi (Higgsfield üretim, golden hour, 16:9): Resepsiyon (Wave panel+Yuvarlak saksı), Lounge (Urban Grid perde+sehpa), Cobogó perde (lobi bölücü). Görseller `public/products/hotel/`. Alternatif düzen + ürün chip'leri, 3 dilli. Page: Categories sonrası.
**Otel sahne reçetesi:** ürün lifestyle/closeup referansı (Higgsfield media) + "DOCUMENTARY ARCHITECTURAL PHOTOGRAPH, luxury 5-star hotel, [mekan], Stonova [ürün] from reference, FLAWLESS no cracks, golden hour, 16:9". Resepsiyon için "TALL counter, guests stand at, NOT low TV cabinet" kritik (ilk denemede TV ünitesi gibi çıktı).
**Durum:** tsc temiz, 0 kırık görsel, kategori filtresi + Saf Form hover + Otel Projeleri hepsi test edildi. preview_start name=stonova :3007.
**Kalan (opsiyonel):** otel serisine 4. sahne (Spa/WC: Forma Sink+Diamond Plate); paneller yatay format (ileride üretilirse); İngilizce çeviri son okuma.

---

## 🔄 DEVİR — 2026-06-16 (AI OLUŞTURUCU + DOMAIN) — context doldu

### ✅ Bu oturumda biten (site)
- Mantar Sehpa hover fix (yanlış panel dokusu → doğru boyun close-up)
- Fasetalı Beton Saksı GERİ eklendi (Yiğit "geri koy") → Beton Saksı 2 ürün
- Otel Projeleri başlık çakışması düzeltildi → "Lüks otellerde Stonova"
- EN/RU otel ürün etiketleri çevrildi (hotel-projects.tsx PRODUCT_I18N)
- Kalite geçişi: mobil temiz, hero scroll bug yok, tsc temiz, 0 kırık görsel

### 🤖 AI OLUŞTURUCU "Mekânında Gör" — KURULDU, key bekliyor
**Kod %100 hazır, tsc temiz:**
- Backend: `src/app/api/mekanda-gor/route.ts` — Gemini REST API (SDK YOK, npm bypass). Model `gemini-2.5-flash-image`. Müşteri oda fotosu + seçilen ürün görseli → ürünü mekana yerleştir. Rate limit: IP başına günde 3 + günlük global tavan 50 (maliyet hard cap, in-memory).
- Frontend: `src/app/mekanda-gor/page.tsx` — foto upload + 6 ürün seç + "Mekânımda Göster" + sonuç + WhatsApp lead (905322906107) + indir. Henüz ANA SAYFADA CTA/link YOK (eklenecek).
- `.env.local` → `GEMINI_API_KEY=...` (gitignore'da, güvenli).

### ⛔ TAKILDIĞIMIZ YER (kritik)
Yiğit'in verdiği key (`AQ.Ab8...`) GEÇERLİ ama bağlı Google projesinin **ön-ödemeli kredisi 0** →
`HTTP 429: "Your prepayment credits are depleted"`. Görsel üretemiyor.
**ÇÖZÜM:** Yiğit aistudio.google.com/apikey → **"Create API key in NEW project"** (billing/fatura BAĞLAMADAN) → free-tier key. Free kota dahilinde BEDAVA. Yeni key gelince `.env.local`'e yaz → dev restart → canlı test (gerçekten yerleştiriyor mu kanıtla).
- Test scripti: `/tmp/gt.py` (2 görsel + responseModalities IMAGE). Görseller `/tmp/room_s.jpg` + `/tmp/prod_s.jpg`.
- NOT: gemini-2.5-flash-image free tier'da çalışır mı belirsiz; çalışmazsa Higgsfield fallback veya imagen düşün.

### 🌐 DOMAIN: stonovadesign.com
- ALINMIŞ ama YİĞİT'İN DEĞİL (Yiğit 'ben almadım' dedi). Hostinger, 2025-12-03, NS=dns-parking.com (PARKING, hiç kullanılmıyor). Kayıt sahibi gizli. MUHTEMELEN müşteri Damla almış (Stonova onun markası) — DOĞRULANMALI.
- AKSİYON: Damla'ya sor 'domaini sen mi aldın, Hostinger hesabı sende mi?'. Sahibiyse DNS'i Vercel'e yönlendirir; kimsenin değilse Yiğit alabilir (~10$/yıl).
- Canlıya almak: Next.js build → **Vercel deploy (free, Next native)** → domain Vercel'e yönlendir (DNS A/CNAME değişimi Hostinger panelinden). API route + GEMINI_API_KEY env Vercel'e eklenir. Rate limit in-memory Vercel serverless'te kalıcı değil → prod'da Upstash Redis önerilir (sonra).

### ▶️ SIRADAKİ ADIM (yeni sohbet)
1. Yiğit free-tier Gemini key versin → test et, AI çalıştığını kanıtla
2. Çalışınca: ana sayfaya "Mekânında Gör" CTA/nav linki ekle
3. Sonra: Vercel deploy + stonovadesign.com bağla (canlıya al)

---

## 🟢 2026-06-16 — CANLIYA ALINDI + DOMAIN
- **CANLI:** https://www.stonova.design (+ stonova.design) → HTTP 200, eksiksiz. Vercel projesi `stonova-design` (team: yigits-projects-5a2345e7, hesap aibilgimedya-6883).
- Domain **stonova.design Vercel'den ALINDI** (Yiğit, ~$25/yıl). Apex+www bağlı, nameserver vercel-dns, DNS yayıldı, çalışıyor.
- Kod güncellendi: sitemap/robots/layout metadataBase → https://www.stonova.design; email → info@stonova.design + destek@stonova.design (MAIL KUTUSU YOK, müşteri WhatsApp/telefon kullanıyor — kutu sonra Zoho/Google'dan kurulabilir).
- **stonovadesign.com** (Damla'nın reklamcısında, parking) KULLANILMADI — reklamcıya ulaşılamadı, bu yüzden stonova.design alındı.
- Instagram footer'da @stonovadesign duruyor (DOMAIN DEĞİL, sosyal hesap) — Damla'nın gerçek IG hesabı doğrulanmadı, kaldı.
- nav'a "Mekânında Gör" (/mekanda-gor) linki eklendi (başka sekme ekledi, site-data.ts nav).
- **NFC anahtarlık:** müşteriye www.stonova.design yazılarak teslim ediliyor (NFC Tools app → URL).
- ⚠️ BEKLEYEN: ICANN email doğrulama (Vercel maili, 15 gün içinde tıkla yoksa domain askıya).
- ❌ "MEKÂNINDA GÖR" KALDIRILDI (2026-06-16): Yiğit kararı — "kendimden neden kredi gitsin, site satıldı, askıya al". AI/Gemini üretim kodu söküldü (`route.ts` silindi), `/mekanda-gor` route'u tamamen kaldırıldı (canlıda 404). Prod deploy yapıldı, doğrulandı. WhatsApp-lead haline çevrilmiş yedek: `_suspended/mekanda-gor-page.txt` (geri açmak istenirse hazır). Gemini key bağımlılığı bitti.
