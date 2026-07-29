# STONOVA × ERA-RESIDENCE REBUILD — MASTER PLAN

## 🔖 DURUM (2026-07-26 — Yiğit "çok eksik var, sonra yapacağız" dedi, iş DURDURULDU)

**Nerede kaldık:** İskelet ayakta, çalışıyor → `demo-era/index.html`
Aç: `python3 -m http.server 8941 --directory ~/Desktop/_10_PROJE_WEB/stonova-site`
→ http://localhost:8941/demo-era/

**Yiğit'in "eksik" dediği noktalar sonraki oturumda tek tek alınacak.** Bilinen eksikler:
- Görsellerin tamamı era'dan (placeholder) — Damla'nın gerçek görselleri gelmedi
- Villa hotspot koordinatları era villasına göre — Stonova villası gelince yeniden ayar
- Mobil hamburger menü yok (nav mobilde gizli)
- era'daki bazı ince detaylar eksik: sayfa geçişleri (Barba), 404/iletişim/hakkında alt
  sayfaları, Lottie preloader animasyonu, amenities slider (era'da amen-slide çoklu),
  apartman tipi detay sayfaları
- İçerik metinleri taslak — gerçek Stonova copy'si yazılmadı

**Sonraki oturumda ilk iş:** Yiğit'in eksik listesini al, madde madde kapat.

> Uygulayıcı: Opus session. Koordinatör: Fable (bu plan).
> Kural: CANLI SİTEYE (www.stonova.design) DOKUNMA. Bağımsız tek dosya demo üret,
> localhost'ta göster, Yiğit onaylarsa sonra deploy kararı ayrı verilir.

## 0. Referans — era-residence.com teardown (ölçülmüş, tahmin değil)

Kaynak: Awwwards SOTD adayı, 9.2-10.0 puan. Webflow + GSAP.
Tam teardown: `~/kael-os/_agents/istihbaratci/library/teardowns/era_residence_awwwards.md`

### Tech stack (birebir)
- **Lenis 1.3.21** smooth scroll (CDN: unpkg)
- **GSAP 3.15** + ScrollTrigger + SplitText + CustomEase (CDN: jsdelivr)
- **Lottie** (preloader animasyonu — bizde SVG/CSS ile ikame edilebilir)
- 126 adet `data-scroll-reveal` elementi, 1 adet `data-scroll-horizontal` galeri
- `data-master-preloader` + `data-theme` (day/night) attribute sistemi

### Palet (era'nın — bizim çeviri aşağıda §2)
- Base koyu: `#17233b` (lacivert-siyah) · Base açık: `#f3f3ec` (kırık beyaz/kum)
- Marka: velvet-plum `#340c24`, powder-sky `#b5cedb`, blush-bloom `#f8bbcb`
- Opaklık merdiveni: her rengin 0/5/10/30/60/100 alpha varyantı CSS var olarak

### Tipografi sistemi
- Display: `ambroise-francois-std` (zarif yüksek-kontrast serif, Typekit)
- Body: `Maison Neue Extended` (geniş sans)
- Accent: `sloop-script-three` (el yazısı — "Estepona" gibi italik vurgular)
- Ölçek: H1 192px / lh %87.5 / ls -0.024em · H2 136px / %88.2 · H3 96px / %91.7
  · H4 63px · H5 40px · H6 28px — hepsi `scale-ratio` değişkeniyle viewport'a oranlı
- İmza: DEV serif başlık + script italik karışımı (örn "Era *Estepona*")

### İmza hareketler (öncelik sırasıyla — hepsi zorunlu)
1. **Preloader**: tam ekran koyu zemin + logo/serif yazı → kemer (arch) şeklinde maske
   açılışı → içerik reveal. sessionStorage ile ikinci ziyarette kısa versiyon.
2. **Harf-flip hero başlık**: SplitText chars, her harf alttan rotateX ile döner,
   stagger ~0.03s, custom ease.
3. **Satır-maske paragraf reveal**: SplitText lines + overflow:hidden wrapper,
   y:%100→0, stagger 0.08, scroll'da tetik (`data-scroll-reveal`).
4. **Day/Night teması** → bizde **RAW / FINISHED** beton toggle (§3).
5. **Yatay galeri**: section pin + x tween (`containerAnimation`), içindeki
   kartlarda ayrıca parallax.
6. **Görsel parallax**: img scale 1.15 + yPercent hareket, 5 varyant.
7. **Magnetic buton**: hover'da buton içeriği mouse'a doğru kayar + arka plan dolgusu.
8. **Sıkı grid + cetvel çizgileri**: ince 1px line'lar (base rengin %10 alpha'sı),
   köşelerde küçük teknik etiketler (No. 031 gibi) — mimari çizim havası.

## 1. Çıktı formatı

- **TEK HTML dosyası**: `~/Desktop/_10_PROJE_WEB/stonova-site/demo-era/index.html`
  (assets relatif: `../public/products/...` — kopyalama yok, mevcut görseller kullanılır)
- CDN: Lenis + GSAP 3.15 (ScrollTrigger, SplitText artık ücretsiz) + CustomEase
- Google Fonts (Typekit yok): Display = **Cormorant Garamond** (500/600 + italic),
  Body = **Archivo** (Expanded hissi için `font-stretch` / geniş ls), Accent italik
  = Cormorant Italic. (Alternatif display: Fraunces — Opus render'da hangisi
  beton/atölye havasına oturuyorsa onu seçer, ikisini de dener.)
- Dil: TÜRKÇE copy (mevcut sitedeki ton), `lang="tr"`.

## 2. Palet çevirisi (era → Stonova beton DNA'sı)

| Rol | era | Stonova demo |
|---|---|---|
| Base koyu | #17233b | `#1b1b18` (antrasit beton) |
| Base açık | #f3f3ec | `#efede6` (kırık beyaz / GFRC kum) |
| Marka derin | #340c24 plum | `#2e2a24` (islak beton kahve-gri) |
| Marka soft | #b5cedb sky | `#c9c4b8` (greige) |
| Vurgu | #f8bbcb blush | `#b08d57` (sıcak bronz — Stonova golden ton kilidi) |
| Line | base %10 alpha | aynı sistem: `#1b1b1810` / `#efede61a` |

Not: Stonova ton kilidi = warm/golden-hour (memory: stonova-sinematik-ton).
Görseller zaten o grade'de — palet onlarla çarpışmamalı, nötr beton + bronz vurgu.

## 3. Bölüm akışı (era yapısı → Stonova içeriği)

1. **PRELOADER** — koyu antrasit zemin, "STONOVA" Cormorant serif + script italik
   "design", kemer maskesi yerine **dikdörtgen panel maskesi** (GFRC panel formu —
   marka mantığı) açılır. 2sn, sessionStorage skip.
2. **HERO** — tam ekran video/görsel (`products/_pilot_vf01_pushin.mp4` veya
   `catalog/dp-01-hero-sonuk.png`). Başlık: "Stonova *Design*" harf-flip.
   Alt köşeler: "BETONUN İKİNCİ HALİ" / "KIBRIS" mikro etiketler. Nav: ürünler ·
   atölye · projeler · iletişim (anchor).
3. **KONSEPT** — era "The concept" karşılığı. Büyük satır-maske paragraf:
   GFRC/hafif beton hikayesi. Yanında küçük parallax görsel (`atelier/atolye-saksi-dokum.jpg`).
4. **RAW / FINISHED TOGGLE** — era'nın Day/Night imzasının beton çevirisi.
   İki buton: "HAM" / "BİTMİŞ". Tıklamada tema crossfade (koyu atölye ↔ açık showroom)
   + görsel seti değişir (atelier döküm kareleri ↔ lifestyle kareler). `data-bg` sistemi.
5. **KOLEKSİYON — yatay galeri** (era Gallery + Property card). Pin + x-tween.
   Kartlar (catalog'dan, çift görsel: geniş + closeup hover):
   - Vertical Flute (`vf01-vertical-flute-closeup.jpg` + hover video `saksi-fasetali-hover.mp4` değil — vf pilot mp4 var)
   - Diamond Plate (`dp-01-*`), Polygon (`pg01-*`), Radius Curve (`rcv01-*`),
     Forma Sink (`fs02-forma-sink.jpg`), Raw Concrete (`rc-02-*`), Rebar Masa (`rebar-*`)
   - Her kartta property-card tarzı teknik künye: "No. 01 · GFRC · 60×120"
6. **MALZEME/ATÖLYE** (era Key features) — 2 sütun: sol yapışkan başlık
   "Elle Dökülür", sağ scroll'da satır-maske özellik listesi (hafif, dona dayanıklı,
   pigment gövdede...) + `atolye-kova-dokum.jpg` parallax.
7. **PROJELER** — `hotel/lounge.jpg`, `ug-01-koridor.jpg`, showroom-damla.jpg —
   3'lü asimetrik grid, her biri parallax + reveal.
8. **CTA** — era "Book a call": "Numune İsteyin" magnetic buton + WhatsApp linki
   (mevcut sitedeki numara — src/'den bak), dev serif kapanış satırı.
9. **FOOTER** — ince line grid, mikro etiketler, © STONOVA.

## 4. Animasyon spec (sayılar — era'dan ölçülü)

- Lenis: `lerp: 0.1`, wheelMultiplier 1
- CustomEase ana eğri: `M0,0 C0.25,0.1 0.25,1 1,1` benzeri yumuşak out — Opus
  `CustomEase.create("main","0.65,0.01,0.05,0.99")` ile başlasın, gözle ayarlasın
- Harf-flip: `rotateX:-90→0, y:'0.6em'→0, duration:0.9, stagger:0.035`
- Satır maske: `yPercent:100→0, duration:1, stagger:0.08, ease:main`
- Reveal tetikleri: `start:'top 80%'`, `once:true`
- Parallax: `yPercent:-8..-14`, img `scale:1.15`, scrub:true
- Yatay galeri: `end: () => '+=' + track.scrollWidth`, `scrub:1`, pin
- Tema crossfade: 0.8s, bg + color CSS var geçişi
- Magnetic buton: mouse delta ×0.3, elastic.out geri dönüş

## 5. QA kapıları (Opus teslim öncesi — once_kendin_begen ZORUNLU)

1. `python3 -m http.server` ile aç, Browser pane'de gez (preview_start)
2. Kontrol: preloader bir kez mi · harf-flip çalışıyor mu · yatay galeri
   takılmıyor mu · RAW/FINISHED toggle iki yönlü mü · mobil 390px kırılmıyor mu ·
   görsellerin hepsi yükleniyor mu (404 yok) · console error 0
3. Screenshot'lar Yiğit'e — desktop hero + galeri + toggle iki hali + mobil
4. AI-belli-olmayacak estetiği: temiz, gerçek fotoğraf, abartı efekt yok
5. Deploy YOK — sadece localhost. Yiğit "canlıya al" derse ayrı iş.

## 7. VİLLA SHOWCASE — Hotspot Ürün Haritası (Yiğit isteği, era "Real-Life Location" karşılığı)

**Konsept:** Havuzlu modern bir villa sahnesi — içinde Damla'nın ürünleri yerleşik.
Mouse ürün noktasına gelince: nokta pulse → kart açılır (ürün adı + kod + mini görsel
+ "koleksiyonda gör"). Tıklayınca koleksiyondaki karta smooth-scroll.

**Hotspot listesi (villa sahnesindeki ürünler):**
| # | Ürün | Sahnedeki yeri |
|---|---|---|
| 1 | Vertical Flute Panel (VF01) | villa cephesi / giriş duvarı |
| 2 | Breeze Block | havuz kenarı ayırıcı duvar |
| 3 | Fasetalı Saksı | havuz kenarı, zeytin ağaçlı |
| 4 | Yuvarlak Saksı | teras köşesi |
| 5 | Rebar Masa | teras yemek alanı |
| 6 | Küp Sehpa | şezlong yanı |
| 7 | Forma Sink | dış mutfak / bar |

**Faz 1 (bugün, kod):** hotspot mekanizması mevcut `hotel/lounge.jpg` üstünde çalışır
kurulur (nokta pozisyonları %-bazlı, görsel değişince 2 dk'da güncellenir).
**Faz 2 (villa görseli üretilince):** görsel swap + nokta koordinat ayarı.

## 8. GÖRSEL ÜRETİM LİSTESİ (villa sahnesi — ONAY KAPISI, henüz basılmadı)

Kural zinciri: gorsel-referans-zorunlu (her üründe gerçek referans medias) +
domp_web_only (üretim Higgsfield WEB UI, MCP değil) + stonova-sinematik-ton
(warm golden hour) + kalip-beton-catlak-yok.

| Kod | Sahne | Referanslar (medias) | Not |
|---|---|---|---|
| VILLA-01 | Geniş açı: minimal beyaz villa + havuz, golden hour. Cephede VF panel, havuz kenarında breeze block duvar + fasetalı saksılar (zeytin), terasta rebar masa + küp sehpa | panel-fasetali.jpg, breeze-block.jpg, fasetali-saksi.jpg, rebar-masa.jpg, kup-sehpa.jpg | ANA hotspot görseli, 16:9, 2K. Ürün geometrileri referanstan AYNEN |
| VILLA-02 | Havuz kenarı orta plan: saksılar + breeze block gölge deseni suya vurmuş | fasetali-saksi.jpg, breeze-block.jpg | opsiyonel, RAW/FINISHED açık tema görseli |
| VILLA-03 | Dış mutfak: Forma Sink + antrasit lavabo close | fs02-forma-sink.jpg, lavabo-antrasit-closeup.jpg | opsiyonel |

Prompt şablonu (VILLA-01):
```
Golden hour architectural photograph of a minimal white Mediterranean villa with
an infinity pool, Cyprus coastline light. EXACT products from reference images
placed in scene: fluted GFRC wall panels on the entrance facade, breeze block
partition wall beside the pool casting patterned shadows, faceted concrete
planters with olive trees at the pool edge, industrial rebar-leg concrete dining
table and cube side table on the terrace. Keep the EXACT same product geometry,
texture and colour as references — do not redesign the products. Warm golden
grade, real shadows, shot on ARRI Alexa 35mm, film grain. NOT CGI, NOT 3D render.
```

## 9. ÜRETİM AŞAMALARI (sıra)

1. ✅ Teardown (era kaynak kodu söküldü, sayılar alındı)
2. ✅ Plan (bu dosya)
3. ✅ **Kod — Faz 1 BİTTİ**: `demo-era/index.html` — localhost:8941/demo-era/
   - Ölçülen era değerleri uygulandı: 15 ScrollTrigger scrub 0.5, flower parallax ±72px,
     marquee 32s linear, hero bg scale, GSAP 3.15 + Lenis (tek ticker)
   - Villa hero + GÜNDÜZ/GECE toggle + 5 hotspot + yatay koleksiyon + özellik tabs çalışıyor
   - Geçici görseller: `demo-era/ref/` (era CDN'inden — **FAZ 2'de Stonova görselleriyle
     DEĞİŞTİRİLECEK**, canlıya bu haliyle çıkmaz)
   - Bozuk dosyalar tespit edildi (kullanılmadı): `_pilot_vf01_pushin/tiltup.mp4`,
     `saksi-yuvarlak-hover.mp4`, `hotel/lounge.jpg`, `rc-02-raw-concrete-lifestyle.jpg`,
     `lavabo-koyu-vessel-cu.jpg` — moov atom / 0px
3b. ✅ **TAM KLON (18 section)** — era'nın gerçek section listesi çıkarıldı ve hepsi kuruldu:
   s-bar · hero · img · benefits-intro · benefits · quote · loc-info(konsept) · villa hotspot ·
   loc-path(bulutlu) · loc(atölye/plan) · marquee · apart-type(koleksiyon) · apart-info(spec) ·
   amen(tabs) · interior(atölye) · arch(mimari) · other(kurumsal) · cta · footer
   Doğrulandı: 0 bozuk görsel, 44 ScrollTrigger aktif, mobil yatay taşma yok (375px bodyW=375)

⚠️ **TELİF NOTU:** `demo-era/ref/` içindeki 18 görsel era-residence.com CDN'inden — SADECE
yerel iskelet/placeholder. Canlıya çıkmadan ÖNCE hepsi Stonova/Damla görselleriyle
değiştirilmek ZORUNDA. Bu haliyle deploy edilmez.

4. Yiğit localhost'ta bakar → yön onayı
5. Villa görsel promptları → **E/H onayı** → Higgsfield web UI'da Yiğit basar (bedava, Unlimited)
6. Villa görseli demoya swap + hotspot koordinat ayarı
7. Final QA (§5 kapıları) → Yiğit onayı
8. Deploy kararı (ayrı E/H — canlı stonova.design'a dokunmak ayrı iş)

## 6. Yapılmayacaklar

- Canlı stonova.design repo'suna (src/, next.config) dokunma
- Görselleri yeniden üretme/upscale etme (kredi yok, mevcut 120 asset yeter)
- Webflow class çorbası kopyalama — temiz semantic HTML + CSS var sistemi
- Lottie bağımlılığı — preloader saf CSS/GSAP
