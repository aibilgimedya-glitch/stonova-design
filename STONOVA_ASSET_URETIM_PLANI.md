# STONOVA × ERA — ASSET ÜRETİM PLANI (Sonnet devir dosyası)

> **Amaç:** era-residence klonundaki 14 placeholder görselin hepsini Stonova'ya çevirmek.
> Scroll/animasyon/layout AYNEN kalır — sadece görsel katmanı değişir.
> **Hedef site:** `demo-era/index.html` · **Server:** `localhost:8941/demo-era/`
>
> **Sonnet için altın kural:** Bu dosyadaki A-tablosunu (HAZIR) önce uygula — kod işi, üretim yok,
> 20 dakikada siteyi %70 Stonova yapar. B/C/D bölümleri (üretim) Yiğit onayı ister.

---

## 🎯 DURUM ÖZETİ

| Kategori | Adet | Ne gerekiyor |
|---|---|---|
| **A. Mevcut dosyayla çözülür** | 9 slot | Sadece kod — path değiştir |
| **B. Üretim gerekiyor (görsel)** | 4 slot | Higgsfield web UI, referanslı |
| **C. Alpha dekoratif (begonvil sorunu)** | 5 dosya | Kesim + üretim karışık |
| **D. Video** | 4 nokta | i2v (Kling/Seedance) |

---

## 📦 BÖLÜM A — MEVCUT DOSYAYLA ÇÖZÜLÜR (üretim YOK, sadece kod)

Stonova'nın elindeki 120 asset tarandı. Bu 9 slot **bugün** kapanır:

| era slot | Yeni dosya (mevcut) | Neden bu | Not |
|---|---|---|---|
| `ref/villa_day.webp`<br>(hero + villa stage) | `catalog/ug-01-koridor.jpg` | **En güçlü kare.** Breeze block koridor, golden hour, kadın yürüyor, yerde ışık deseni. Ürün = duvarın kendisi. Sinematik. | 2400×1340, hero'ya birebir |
| `ref/villa_night.webp`<br>(gece toggle) | `catalog/dp-01-diamond-plate-lifestyle.jpg` | Aynı marka dili, akşam/şömine ışığı, elmas panel duvar + küp sehpa + saksı. Gündüz↔gece kontrastı doğal. | Toggle "Gündüz/Gece" anlamlı olur |
| `ref/terrace.webp`<br>(03 tam-genişlik şerit) | `catalog/wvp-01-hotel-lobby-lifestyle.jpg` | Dalga panel lobi, zeytin ağacı, geniş yatay kadraj — şerit için ideal oran | |
| `ref/cam02.webp`<br>(04 intro görseli) | `catalog/rc-02-raw-concrete-lifestyle.jpg` | Ham beton panel duvar + fasetalı saksı + bank. "Gerçek mekânda" başlığına birebir | |
| `ref/garden.webp`<br>(06 quote arkaplan) | `catalog/pg01-polygon-lifestyle.jpg` | Bahçe yolu, poligon karo, lavanta, golden hour. Arkaplanda %20 opaklıkla kullanılıyor — doku yeter | |
| `ref/cam03.webp`<br>(14 atölye sağ) | `atelier/atolye-kova-dokum.jpg` | Zaten atölye. **UYARI:** teal/soğuk tonda → §E renk düzeltmesi şart | |
| `ref/cam09.webp`<br>(15 mimari arkaplan) | `catalog/vf01-vertical-flute-lifestyle.jpg` | Fitilli panel oturma odası, sıcak. Üstüne koyu overlay biniyor, metin okunur | |
| `ref/cta_bg.webp`<br>(17 CTA arkaplan) | `hotel/lounge.jpg` | Breeze block + küp sehpa + saksı, golden. %30 opaklıkta kapanış | |
| `ref/masterplan.webp`<br>(10 yerleşim planı) | `showroom-damla.jpg` | **Karar:** teknik çizim yok → showroom fotoğrafı kullan. Bölüm başlığı "Nerede üretiliyor" zaten fotoğrafa uygun. Damla görünüyor = insan/güven | Alternatif: Damla çizim verirse swap |

### Sonnet görevi A
`demo-era/index.html` içinde `ref/*.webp` yollarını yukarıdaki tabloya göre `../public/products/...` yollarıyla değiştir.
Dikkat: `villa_day/villa_night` JS içinde de geçiyor (`theme()` fonksiyonu, `st.src=` satırı) — orayı da güncelle.
Sonra `ref/` klasöründeki era dosyalarını `ref/_era_placeholder_ARSIV/` altına taşı (silme).

---

## 🎨 BÖLÜM B — ÜRETİLECEK GÖRSELLER (Yiğit onayı gerekli)

Bölüm A siteyi çalışır hale getirir ama 4 nokta hâlâ zayıf. Bunlar üretilirse site tam olur.

### B1 — VILLA-HERO (öncelik 1)
- **Neden:** Yiğit'in asıl istediği "havuzlu villa + ürünler yerinde" hotspot sahnesi. `ug-01-koridor` iyi ama tek ürün gösteriyor (breeze block). Hotspot bölümü 5 ürün istiyor.
- **Kullanım:** `#villa .stage` (hotspot haritası) + hero alternatifi
- **Format:** 2400×1340 (16:9), 2K
- **Referans (medias — ZORUNLU, geometri kilidi):**
  `panel-fasetali.jpg` · `breeze-block.jpg` · `fasetali-saksi.jpg` · `rebar-masa.jpg` · `kup-sehpa.jpg`
- **Prompt:**
```
Golden hour architectural photograph of a minimal white Mediterranean villa with an
infinity pool, Cyprus coastline light. EXACT products from the reference images placed
in the scene: fluted GFRC wall panels on the entrance facade (left), a breeze block
partition wall beside the pool casting patterned shadows on the water, two faceted
concrete planters with olive trees at the pool edge, an industrial rebar-leg concrete
dining table with a cube side table on the terrace (right).
CRITICAL: keep the EXACT same product geometry, texture, proportions and colour as the
reference images — do not redesign, do not invent new forms.
Warm golden grade, real sun shadows, shot on ARRI Alexa 35mm, subtle film grain,
natural depth of field. NOT CGI, NOT 3D render, NOT illustration.
```
- **QA:** ürün geometrileri referansla aynı mı · beton çatlak YOK · AI-tell yok · warm golden ton

### B2 — VILLA-NIGHT (öncelik 2)
- **Neden:** Gündüz/Gece toggle'ın gerçek karşılığı. B1'in gece hali.
- **Referans:** B1 çıktısı + aynı 5 ürün
- **Prompt:** B1 ile aynı sahne + `Blue hour / early night, warm interior lights glowing from
  the villa windows, pool underwater lighting, breeze block wall lit from behind, same
  camera position and same composition as reference, same product geometry.`
- **Not:** B1 onaylanmadan üretilmez (aynı kompozisyon şart)

### B3 — ATÖLYE-SICAK (öncelik 3)
- **Neden:** Mevcut 2 atölye karesi **teal/soğuk** tonda → Stonova'nın warm golden paletiyle çarpışıyor. Site boyunca tek soğuk nokta orası.
- **Seçenek 1 (ücretsiz, önerilen):** `tools/color_match.py` ile mevcut kareleri warm referansa eşitle → üretim YOK
  ```bash
  python3 ~/kael-os/tools/color_match.py --ref public/products/hotel/lounge.jpg \
    --targets public/products/atelier/atolye-kova-dokum.jpg public/products/atelier/atolye-saksi-dokum.jpg \
    --out-dir public/products/atelier/warm/
  ```
- **Seçenek 2 (üretim):** golden hour atölye sahnesi yeniden bas, referans = mevcut atölye kareleri
- **Karar:** Önce Seçenek 1 dene, yetmezse 2

### B4 — MASTERPLAN / ATÖLYE KROKİSİ (öncelik 4, opsiyonel)
- **Neden:** era'da teknik yerleşim planı var, bizde showroom fotoğrafı geçici çözüm
- **Seçenek 1:** Damla'dan gerçek atölye/showroom planı iste (en iyisi)
- **Seçenek 2:** Basit vektör kroki çiz (Claude, SVG, üretim yok)
- **Seçenek 3:** Boş bırak, showroom fotoğrafı kalsın
- **Karar Yiğit'te**

---

## 🌺 BÖLÜM C — ALPHA DEKORATİF ÖĞELER ("begonvil sorunu")

**Sorun (Yiğit tespiti):** era'nın fuşya/pembe begonvil PNG'leri Stonova'nın nötr beton
paletine uymuyor. Renk çarpışıyor, marka dili bozuluyor.

**Kullanıldığı yer:** `#quote` (2 adet) + `#cta` (1 adet) — scroll'da y ekseninde ±60-72px
parallax yapan transparan süsler. era'nın imza detayı, kaldırılmamalı — **değiştirilmeli**.

### C1 — Ne olmalı? (3 aday, Yiğit seçer)

| Aday | Açıklama | Neden | Kaynak |
|---|---|---|---|
| **a) Zeytin dalı** ⭐ önerilen | Gümüşi-yeşil zeytin dalı, alpha PNG | Stonova sahnelerinin %80'inde zaten zeytin ağacı var (saksılarda). Marka dili tutarlı. Kıbrıs = zeytin. Nötr yeşil, beton paletiyle çarpışmaz | `fasetali-saksi-lifestyle.jpg`'den kesim VEYA üretim |
| **b) Solgun begonvil** | Begonvil ama Stonova paletinde (soluk mercan/bronz, fuşya değil) | Kıbrıs'ta begonvil çok yaygın, era'nın hareketi korunur | `rc-02-raw-concrete-lifestyle.jpg`'de zaten pembemsi çiçekli ağaç VAR → kesim |
| **c) Beton fragmanı** | Kırık GFRC parçası / doku örneği, alpha | En "marka" seçenek ama daha soğuk, organik yumuşaklık kaybolur | Üretim |

### C2 — Üretim yöntemi (a veya b seçilirse)

**Yol 1 — KESİM (ücretsiz, hızlı, önerilen):**
```bash
# Magnific MCP remove_background (kredi ~ucuz) veya lokal rembg
# Kaynak: rc-02-raw-concrete-lifestyle.jpg (çiçekli ağaç dalı köşede)
#         fasetali-saksi-lifestyle.jpg (zeytin dalı üstte)
```
Kesim sonrası: `color_match.py` ile Stonova tonuna eşitle → `demo-era/ref/dal01.png` vb.

**Yol 2 — ÜRETİM (referanslı):**
- Format: PNG alpha (transparan), ~1200px genişlik
- 3-5 varyant (era'da 5 vardı: farklı açı/boyut)
- **Prompt (zeytin dalı):**
```
Isolated olive branch with silvery-green leaves and a few small olives, photographed
against a pure white background for clean cutout, soft natural golden hour light,
photorealistic macro detail, visible leaf texture and stem. Single branch, no pot,
no background elements. NOT illustration, NOT CGI.
```
- Sonra background removal → alpha PNG

### C3 — VİDEOLAŞTIRMA (Yiğit'in fikri) 🎬
> "onların gerçeklerini oluşturup videolaştıralım"

Alpha PNG yerine **alpha video (WebM/VP9)** kullanılırsa dal rüzgarda hafifçe sallanır —
statik parallax yerine canlı. era'da bile yok, **bizi öne geçirir.**

- **Üretim:** alpha PNG → Kling/Seedance i2v → `gentle breeze, leaves swaying slowly,
  subtle natural movement, static camera, seamless loop` (4-6sn)
- **Format:** WebM VP9 alpha (`ffmpeg -c:v libvpx-vp9 -pix_fmt yuva420p`)
- **HTML:** `<img class="flower">` → `<video class="flower" autoplay muted loop playsinline>`
- **Fallback:** `<video>` içine `poster` = PNG (alpha video desteklemeyen tarayıcı)
- **Maliyet:** 3 video × i2v — Yiğit onayı gerekir
- **Risk:** dosya boyutu (her biri ~500KB-1MB), mobilde 3 video autoplay ağır olabilir
  → **mobilde PNG'ye düş** (`@media(max-width:760px)` ile video gizle, img göster)

### C4 — Bulutlar (`cloud1/2.avif`)
- `#path` bölümü (bulutlu dev başlık). era'nın bulutları jenerik gökyüzü — **kalabilir**.
- İstenirse: Kıbrıs gökyüzü fotoğrafı veya golden hour bulut üretimi (düşük öncelik)

---

## 🎬 BÖLÜM D — VİDEO NOKTALARI

| # | Nerede | Ne | Kaynak | Öncelik |
|---|---|---|---|---|
| D1 | Hero arkaplan | Koridor/villa sahnesi hafif hareket (yavaş push-in veya ışık kayması) | `ug-01-koridor.jpg` → i2v | Orta |
| D2 | Dekoratif dallar | C3 (yukarıda) | alpha PNG → i2v | Yiğit'in fikri |
| D3 | Ürün kartları hover | Mevcut `videos/saksi-fasetali-hover.mp4` çalışıyor | HAZIR — koda eklenecek | Düşük |
| D4 | Atölye bölümü | Döküm anı (elle beton dökme) | Yeni i2v veya gerçek çekim | Düşük |

**⚠️ BOZUK DOSYALAR (tespit edildi, kullanılmamalı):**
- `_pilot_vf01_pushin.mp4` — moov atom yok, oynatılamıyor
- `_pilot_vf01_tiltup.mp4` — aynı sorun
- `videos/saksi-yuvarlak-hover.mp4` — aynı sorun
- ✅ Sağlam: `_pilot_vf01_lateral.mp4`, `videos/saksi-fasetali-hover.mp4`, `catalog/hero-fireplace.mp4`

---

## 🎨 BÖLÜM E — RENK TUTARLILIĞI (zorunlu, atlanmaz)

Site 20+ görsel kullanıyor, hepsi aynı tonda olmalı (`cogaltma_renk_tutarlilik.md` kuralı).

**Tespit edilen çarpışma:** atölye kareleri teal/soğuk · diğerleri warm golden

**Çözüm — teslim öncesi tek komut:**
```bash
python3 ~/kael-os/tools/color_match.py \
  --ref public/products/hotel/lounge.jpg \
  --targets public/products/atelier/*.jpg public/products/catalog/wvp-01-hotel-lobby-lifestyle.jpg \
  --out-dir public/products/_web_tone/
```
Referans = `hotel/lounge.jpg` (Stonova golden ton kilidi, memory: `stonova-sinematik-ton`)

---

## 📋 ÜRETİM SIRASI (Sonnet bu sırayı izler)

```
1. [KOD, üretim yok]  Bölüm A — 9 slot değiştir           → site %70 Stonova
2. [KOD]              Bozuk video referanslarını temizle
3. [ARAÇ, ücretsiz]   Bölüm E — color_match atölye kareleri
4. [KOD]              QA: 0 bozuk görsel, console temiz, mobil taşma yok
   ─── BURADA YİĞİT'E GÖSTER, ONAY AL ───
5. [ONAY]             Bölüm C — dal/çiçek kesimi (rembg/Magnific)
6. [ONAY + ÜRETİM]    B1 villa-hero → hotspot koordinat ayarı
7. [ONAY + ÜRETİM]    B2 villa-night
8. [ONAY + ÜRETİM]    C3 alpha video (dallar)
9. [ONAY]             D1 hero video
```

**Adım 1-4 onaysız yapılır** (kod + ücretsiz araç). **5'ten sonrası her biri ayrı E/H.**

---

## ✅ QA KAPILARI (her adım sonrası, `verification.md` BÖLÜM 2)

1. `localhost:8941/demo-era/` aç, **gözle bak** (tahmin etme)
2. Console 0 hata · 0 bozuk görsel (`[...document.images].filter(i=>!i.naturalWidth)`)
3. Mobil 375px: yatay taşma yok
4. Gündüz/Gece toggle iki yönlü çalışıyor
5. Yatay koleksiyon takılmıyor, hotspot kartları açılıyor
6. **AI-tell taraması** (`ai_belli_olmayacak.md`): üretilen görsellerde bozuk geometri,
   eriyen doku, imkansız gölge, gibberish yazı VAR MI → varsa AT, yeniden bas
7. Renk: tüm görseller aynı ton ailesinde mi (yan yana koy, bak)

---

## 🔗 BAĞLI DOSYALAR

- `ERA_REBUILD_PLAN.md` — era teardown + section yapısı + animasyon sayıları
- `~/kael-os/_agents/istihbaratci/library/teardowns/era_residence_awwwards.md` — tam söküm
- `~/kael-os/tools/color_match.py` — renk eşitleme
- Kurallar: `ai_belli_olmayacak.md` · `gorsel-referans-zorunlu` · `cogaltma_renk_tutarlilik.md`
  · `domp_web_only_uretim.md` (üretim web UI'da, MCP'den DEĞİL) · `magnific_video_yasak.md`

---

## ⚠️ SONNET İÇİN KIRMIZI ÇİZGİLER

- **Canlı `stonova.design`'a DOKUNMA** — sadece `demo-era/` klasörü
- **Üretim MCP'den YAPILMAZ** — Higgsfield web UI'da Yiğit basar (kredi 0, Unlimited)
- **Magnific'ten VİDEO YASAK** — video Kling/Seedance/Higgsfield UI
- **Referanssız görsel üretme** — her üründe `medias` ile gerçek referans ZORUNLU
- **Beton ürünlerde çatlak/kırık YASAK** (`kalip-beton-catlak-yok`)
- **"Bitti" demeden önce kanıt göster** — screenshot + console çıktısı
