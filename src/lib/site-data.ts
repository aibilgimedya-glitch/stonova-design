// Stonova Design — site içeriği tek kaynak (kolay güncelleme)

export const brand = {
  name: "Stonova Design",
  short: "STONOVA",
  tagline: "Mekanın Cildi",
  email: "info@stonova.design",
  emailSupport: "destek@stonova.design",
  phone: "+90 532 290 61 07",
  address: "Hacıaliler Mah. Aksu Caddesi No: 36/1 Aksu / ANTALYA",
  hours: "Her gün: 09:00 – 18:00",
  social: {
    instagram: "https://instagram.com/stonovadesign",
    whatsapp: "https://wa.me/905322906107",
  },
};

// nav etiketleri dict üzerinden çevrilir (nav.products / collection / craft / about / contact)
export const nav = [
  { label: "Ürünler", href: "#urunler", key: "products" },
  { label: "Koleksiyon", href: "#koleksiyon", key: "collection" },
  { label: "Zanaat", href: "#zanaat", key: "craft" },
  { label: "Hakkımızda", href: "#hakkimizda", key: "about" },
  { label: "İletişim", href: "#iletisim", key: "contact" },
] as const;

export type Locale = "en" | "ru";

type ProductI18n = { name?: string; blurb?: string; features?: string[] };

export type Product = {
  slug: string;
  name: string;
  category: string;
  blurb: string;
  image: string;
  imageHover?: string;
  featured?: boolean;
  features?: string[];
  i18n?: Record<Locale, ProductI18n>;
};

export const products: Product[] = [
  {
    slug: "mantar-beton-sehpa",
    name: "Mantar Beton Sehpa",
    category: "Beton Mobilya",
    blurb:
      "Satranç taşı formu — teras, bahçe ve giriş için asimetrik bir duraklamak.",
    image: "/products/catalog/mantar-01-okuma-kosesi.jpg",
    imageHover: "/products/catalog/mantar-01-closeup.jpg",
    features: [
      "Organik silindir form, merkez boyun detayı",
      "45 cm / özel yükseklik",
      "Dış mekan yüzey kaplama",
      "Doğal beton veya antrasit finish",
    ],
    i18n: {
      en: {
        name: "Mushroom Concrete Table",
        blurb:
          "A chess-piece form — an asymmetric pause for the terrace, garden and entrance.",
        features: [
          "Organic cylindrical form with a central neck detail",
          "45 cm / custom height",
          "Outdoor surface coating",
          "Natural concrete or anthracite finish",
        ],
      },
      ru: {
        name: "Бетонный столик «Гриб»",
        blurb:
          "Форма шахматной фигуры — асимметричная пауза для террасы, сада и входной зоны.",
        features: [
          "Органичная цилиндрическая форма, центральная «шейка»",
          "45 см / индивидуальная высота",
          "Наружное поверхностное покрытие",
          "Натуральный бетон или антрацитовая отделка",
        ],
      },
    },
  },
  {
    slug: "fasetali-beton-saksi",
    name: "Fasetalı Beton Saksı",
    category: "Beton Saksı",
    blurb:
      "Geometrik fasetalı yüzey — villa terasının ve zeytin ağacının sakin odak noktası.",
    image: "/products/fasetali-saksi-lifestyle.jpg",
    imageHover: "/products/catalog/fasetali-saksi-closeup-v2.jpg",
    featured: true,
    features: [
      "El dökümü açık gri/doğal beton finish",
      "Elmas kesim fasetalı yüzey, drenaj delikli",
      "Donmaya ve UV'ye dayanıklı",
      "Orta / büyük / xl boy üretim",
    ],
    i18n: {
      en: {
        name: "Faceted Concrete Planter",
        blurb:
          "A geometric faceted surface — the calm focal point of a villa terrace and its olive tree.",
        features: [
          "Hand-cast light-grey / natural concrete finish",
          "Diamond-cut faceted surface, drainage hole",
          "Frost- and UV-resistant",
          "Medium / large / XL sizes",
        ],
      },
      ru: {
        name: "Фацетное бетонное кашпо",
        blurb:
          "Геометрическая фацетная поверхность — спокойный акцент террасы виллы и оливкового дерева.",
        features: [
          "Ручная отливка, светло-серый / натуральный бетон",
          "Фацетная поверхность алмазной огранки, дренаж",
          "Устойчиво к морозу и УФ",
          "Средний / большой / XL размер",
        ],
      },
    },
  },
  {
    slug: "yuvarlak-beton-saksi",
    name: "Yuvarlak Beton Saksı",
    category: "Beton Saksı",
    blurb:
      "Yumuşak U-formlu gövde, doğal beton doku — büyük ağaçlar için zarif bir taşıyıcı.",
    image: "/products/catalog/yuvarlak-01-lifestyle.jpg",
    imageHover: "/products/catalog/yuvarlak-01-closeup.jpg",
    featured: true,
    features: [
      "El dökümü doğal beton finish",
      "Derin gövde, büyük bitki ve ağaç için",
      "Drenaj delikli, donmaya ve UV'ye dayanıklı",
      "Orta / büyük / xl boy üretim",
    ],
    i18n: {
      en: {
        name: "Round Concrete Planter",
        blurb:
          "A soft U-shaped body in natural concrete texture — an elegant vessel for large trees.",
        features: [
          "Hand-cast natural concrete finish",
          "Deep body for large plants and trees",
          "Drainage hole, frost- and UV-resistant",
          "Medium / large / XL sizes",
        ],
      },
      ru: {
        name: "Круглое бетонное кашпо",
        blurb:
          "Мягкий U-образный корпус из натурального бетона — элегантная опора для крупных деревьев.",
        features: [
          "Ручная отливка, натуральный бетон",
          "Глубокий корпус для крупных растений и деревьев",
          "Дренажное отверстие, устойчиво к морозу и УФ",
          "Средний / большой / XL размер",
        ],
      },
    },
  },
  {
    slug: "kup-beton-sehpa",
    name: "Küp Beton Sehpa",
    category: "Beton Mobilya",
    blurb:
      "Saf küp formu — teras, havuz kenarı veya giriş için minimal bir duraklamak.",
    image: "/products/catalog/kup-01-oturma-odasi.jpg",
    imageHover: "/products/catalog/kup-01-closeup.jpg",
    featured: true,
    features: [
      "Tek parça döküm, hafif granit katkılı",
      "60×60×45 cm / projeye özel ölçü",
      "Dış mekan yüzey kaplama",
      "Antrasit, beyaz, doğal beton ton seçeneği",
    ],
    i18n: {
      en: {
        name: "Cube Concrete Table",
        blurb:
          "A pure cube form — a minimal pause for the terrace, poolside or entrance.",
        features: [
          "Single-piece casting with light granite aggregate",
          "60×60×45 cm / custom dimensions",
          "Outdoor surface coating",
          "Anthracite, white and natural concrete tones",
        ],
      },
      ru: {
        name: "Бетонный столик-куб",
        blurb:
          "Чистая форма куба — минималистичная пауза для террасы, бассейна или входной зоны.",
        features: [
          "Цельная отливка с лёгким гранитным наполнителем",
          "60×60×45 см / индивидуальные размеры",
          "Наружное поверхностное покрытие",
          "Антрацит, белый, натуральный бетон на выбор",
        ],
      },
    },
  },
  {
    slug: "vertical-diamond-panel",
    name: "Vertical Diamond",
    category: "Duvar Paneli",
    blurb:
      "Dikey diamond V-kabartma — bahçe ve cephe duvarında ışıkla derinleşen anıtsal bir ritim.",
    image: "/products/catalog/vd01-vertical-diamond-lifestyle.jpg",
    imageHover: "/products/catalog/vd01-vertical-diamond-closeup.jpg",
    features: [
      "Dikey diamond V-form kabartma, güçlü 3D gölge etkisi",
      "Bahçe duvarı, cephe ve iç mekan uygulaması",
      "Donmaya ve UV'ye dayanıklı",
      "Doğal beton, antrasit, beyaz finish seçeneği",
    ],
    i18n: {
      en: {
        name: "Vertical Diamond",
        blurb:
          "A vertical diamond V-relief — a monumental rhythm on garden and facade walls that deepens with light.",
        features: [
          "Vertical diamond V-form relief, strong 3D shadow effect",
          "Garden wall, facade and interior applications",
          "Frost- and UV-resistant",
          "Natural concrete, anthracite and white finish options",
        ],
      },
      ru: {
        name: "Vertical Diamond",
        blurb:
          "Вертикальный алмазный V-рельеф — монументальный ритм на садовой и фасадной стене, углубляющийся при свете.",
        features: [
          "Вертикальный алмазный V-рельеф, сильный 3D-эффект тени",
          "Садовая стена, фасад и интерьер",
          "Устойчив к морозу и УФ",
          "Натуральный бетон, антрацит, белая отделка на выбор",
        ],
      },
    },
  },
  {
    slug: "rebar-beton-masa",
    name: "Rebar Donatı Masası",
    category: "Beton Mobilya",
    blurb:
      "Görünür rebar donatı estetiği — endüstriyel ham güzellik ile mimari işlevsellik.",
    image: "/products/catalog/rebar-01-teras-v2.jpg",
    imageHover: "/products/catalog/rebar-01-closeup-v2.jpg",
    features: [
      "Görünür çelik donatı kenar detayı",
      "110×60 cm / projeye özel ebat",
      "Teras, veranda ve iç mekana uygun",
      "Ham beton veya cilalı yüzey seçeneği",
    ],
    i18n: {
      en: {
        name: "Rebar Table",
        blurb:
          "An exposed-rebar aesthetic — raw industrial beauty meets architectural function.",
        features: [
          "Exposed steel rebar edge detail",
          "110×60 cm / custom dimensions",
          "Suited to terrace, veranda and interior",
          "Raw concrete or polished surface options",
        ],
      },
      ru: {
        name: "Стол с арматурой",
        blurb:
          "Эстетика открытой арматуры — грубая индустриальная красота и архитектурная функциональность.",
        features: [
          "Открытая стальная арматура по кромке",
          "110×60 см / индивидуальные размеры",
          "Подходит для террасы, веранды и интерьера",
          "Сырой бетон или полированная поверхность на выбор",
        ],
      },
    },
  },
  {
    slug: "forma-sink-lavabo",
    name: "Forma Sink",
    category: "Beton Lavabo",
    blurb:
      "Açık gri dökme beton lavabo — vintage hava, heykelsi tekne formu, eskitilmiş pirinç detay.",
    image: "/products/catalog/fs-01-vintage-acikgri.jpg",
    imageHover: "/products/catalog/fs-01-forma-sink-detay.jpg",
    features: [
      "Tek parça el dökümü, heykelsi tekne formu",
      "60 × 40 × 12 cm / projeye özel ölçü",
      "Su geçirmez beton, kolay temizlenir yüzey",
      "Açık gri, antrasit, doğal beton ton seçeneği",
    ],
    i18n: {
      en: {
        blurb:
          "A light-grey cast concrete basin — vintage feel, sculptural boat form, aged brass detail.",
        features: [
          "Single-piece hand-cast, sculptural boat form",
          "60 × 40 × 12 cm / custom dimensions",
          "Waterproof concrete, easy-clean surface",
          "Light grey, anthracite and natural concrete tones",
        ],
      },
      ru: {
        blurb:
          "Литая бетонная раковина светло-серого цвета — винтажный характер, скульптурная форма «лодка», состаренная латунная деталь.",
        features: [
          "Цельная ручная отливка, скульптурная форма «лодка»",
          "60 × 40 × 12 см / индивидуальные размеры",
          "Водонепроницаемый бетон, легко моется",
          "Светло-серый, антрацит, натуральный бетон на выбор",
        ],
      },
    },
  },
  {
    slug: "monolit-lavabo",
    name: "Monolit Lavabo",
    category: "Beton Lavabo",
    blurb:
      "Antrasit dökme beton lavabo — keskin dikdörtgen tezgah üstü form, ahşap ve pirinçle sıcak kontrast.",
    image: "/products/catalog/lavabo-antrasit-lifestyle.jpg",
    imageHover: "/products/catalog/lavabo-antrasit-closeup.jpg",
    features: [
      "Tek parça el dökümü, keskin dikdörtgen form",
      "Tezgah üstü montaj, projeye özel ölçü",
      "Su geçirmez antrasit beton, mat yüzey",
      "Antrasit, koyu gri, doğal beton ton seçeneği",
    ],
    i18n: {
      en: {
        blurb:
          "An anthracite cast concrete basin — crisp rectangular countertop form, warm contrast with wood and brass.",
        features: [
          "Single-piece hand-cast, crisp rectangular form",
          "Countertop mount, custom dimensions",
          "Waterproof anthracite concrete, matte surface",
          "Anthracite, dark grey and natural concrete tones",
        ],
      },
      ru: {
        blurb:
          "Литая бетонная раковина цвета антрацит — чёткая прямоугольная накладная форма, тёплый контраст с деревом и латунью.",
        features: [
          "Цельная ручная отливка, чёткая прямоугольная форма",
          "Накладной монтаж, индивидуальные размеры",
          "Водонепроницаемый антрацитовый бетон, матовая поверхность",
          "Антрацит, тёмно-серый, натуральный бетон на выбор",
        ],
      },
    },
  },
  {
    slug: "vessel-lavabo",
    name: "Vessel Lavabo",
    category: "Beton Lavabo",
    blurb:
      "Koyu gri dökme beton vessel lavabo — ahşap tezgah üstünde yumuşak oval form, pirinçle sıcak kontrast.",
    image: "/products/catalog/lavabo-koyu-vessel.jpg",
    imageHover: "/products/catalog/lavabo-koyu-vessel-cu.jpg",
    features: [
      "Tek parça el dökümü, yumuşak oval gövde",
      "Tezgah üstü montaj, projeye özel ölçü",
      "Su geçirmez koyu gri beton, mat yüzey",
      "Koyu gri, antrasit, doğal beton ton seçeneği",
    ],
    i18n: {
      en: {
        name: "Vessel Basin",
        blurb:
          "A dark grey cast concrete vessel basin — a soft oval form on a wood vanity, warm contrast with brass.",
        features: [
          "Single-piece hand-cast, soft oval body",
          "Countertop mount, custom dimensions",
          "Waterproof dark grey concrete, matte surface",
          "Dark grey, anthracite and natural concrete tones",
        ],
      },
      ru: {
        name: "Раковина-чаша",
        blurb:
          "Литая бетонная раковина-чаша тёмно-серого цвета — мягкая овальная форма на деревянной тумбе, тёплый контраст с латунью.",
        features: [
          "Цельная ручная отливка, мягкая овальная форма",
          "Накладной монтаж, индивидуальные размеры",
          "Водонепроницаемый тёмно-серый бетон, матовая поверхность",
          "Тёмно-серый, антрацит, натуральный бетон на выбор",
        ],
      },
    },
  },
  {
    slug: "trough-lavabo",
    name: "Trough Lavabo",
    category: "Beton Lavabo",
    blurb:
      "Koyu antrasit dökme beton tekne lavabo — taş raf üzerinde uzun dikdörtgen form, spa dinginliği.",
    image: "/products/catalog/lavabo-charcoal-trough.jpg",
    imageHover: "/products/catalog/lavabo-charcoal-trough-cu.jpg",
    features: [
      "Tek parça el dökümü, uzun tekne formu",
      "Taş raf veya tezgah üstü montaj",
      "Su geçirmez antrasit beton, mat yüzey",
      "Antrasit, koyu gri, doğal beton ton seçeneği",
    ],
    i18n: {
      en: {
        name: "Trough Basin",
        blurb:
          "A deep charcoal-grey cast concrete trough basin — a long rectangular form on a stone shelf, spa-like calm.",
        features: [
          "Single-piece hand-cast, long trough form",
          "Stone-shelf or countertop mount",
          "Waterproof anthracite concrete, matte surface",
          "Anthracite, dark grey and natural concrete tones",
        ],
      },
      ru: {
        name: "Раковина-корыто",
        blurb:
          "Литая бетонная раковина-корыто глубокого антрацитового цвета — длинная прямоугольная форма на каменной полке, спа-спокойствие.",
        features: [
          "Цельная ручная отливка, длинная форма-корыто",
          "Монтаж на каменную полку или столешницу",
          "Водонепроницаемый антрацитовый бетон, матовая поверхность",
          "Антрацит, тёмно-серый, натуральный бетон на выбор",
        ],
      },
    },
  },
  {
    slug: "arc-stone-zemin",
    name: "Arc Stone",
    category: "Beton Zemin",
    blurb:
      "İçbükey kavisli kare panel — bahçe yolunda stepping stone, golden hour'da dramatik gölge oyunu.",
    image: "/products/catalog/as01-arc-stone-lifestyle.jpg",
    imageHover: "/products/catalog/as01-arc-stone-closeup.jpg",
    features: [
      "İçbükey çift kavis rölyefi, merkezi çiçek formu",
      "50 × 50 × 5 cm / projeye özel ölçü",
      "Bahçe yolu, teras ve havuz çevresi stepping stone",
      "Donmaya, UV ve yük taşımaya dayanıklı",
    ],
    i18n: {
      en: {
        name: "Arc Stone",
        blurb:
          "A concave curved square panel — a stepping stone for the garden path with dramatic golden-hour shadow play.",
        features: [
          "Concave double-arc relief, central flower form",
          "50 × 50 × 5 cm / custom dimensions",
          "Garden path, terrace and poolside stepping stone",
          "Frost-, UV- and load-resistant",
        ],
      },
      ru: {
        name: "Arc Stone",
        blurb:
          "Вогнутая квадратная панель с кривым рельефом — ступенчатый камень в саду с драматической игрой теней в золотой час.",
        features: [
          "Вогнутый двойной дуговой рельеф, центральная цветочная форма",
          "50 × 50 × 5 см / индивидуальные размеры",
          "Садовая дорожка, терраса и зона у бассейна",
          "Устойчив к морозу, УФ и нагрузкам",
        ],
      },
    },
  },
  {
    slug: "polygon-zemin-karosu",
    name: "Polygon Geometry",
    category: "Beton Zemin",
    blurb:
      "Çokgen geometri zemin karosu — bahçe yolunda golden hour'da uzun gölgeler düşüren mimari yüzey.",
    image: "/products/catalog/pg01-polygon-lifestyle.jpg",
    imageHover: "/products/catalog/pg01-polygon-closeup.jpg",
    features: [
      "Çokgen modüler geometri, mimari ritim",
      "Bahçe yolu, teras ve giriş zemini",
      "Donmaya, UV ve yük taşımaya dayanıklı",
      "Mat doğal beton, antrasit ton seçeneği",
    ],
    i18n: {
      en: {
        name: "Polygon Geometry",
        blurb:
          "A polygon-geometry floor tile — an architectural surface casting long golden-hour shadows along a garden path.",
        features: [
          "Polygonal modular geometry, architectural rhythm",
          "Garden path, terrace and entrance flooring",
          "Frost-, UV- and load-resistant",
          "Matte natural concrete, anthracite tones",
        ],
      },
      ru: {
        name: "Polygon Geometry",
        blurb:
          "Напольная плитка с полигональной геометрией — архитектурная поверхность, отбрасывающая длинные тени садовой дорожки в золотой час.",
        features: [
          "Полигональная модульная геометрия, архитектурный ритм",
          "Садовая дорожка, терраса и входная зона",
          "Устойчива к морозу, УФ и нагрузкам",
          "Матовый натуральный бетон, антрацит на выбор",
        ],
      },
    },
  },
  {
    slug: "radius-curve-zemin",
    name: "Radius Curve",
    category: "Beton Zemin",
    blurb:
      "Radyus kavis zemin karosu — terasta yumuşak, akışkan bir desen, golden hour dokusu.",
    image: "/products/catalog/rcv01-radius-curve-lifestyle.jpg",
    imageHover: "/products/catalog/rcv01-radius-curve-closeup.jpg",
    features: [
      "Radyus kavis modüler desen",
      "Teras, havuz çevresi ve bahçe zemini",
      "Kaymaz yüzey, dış mekana dayanıklı",
      "Doğal beton, antrasit ton seçeneği",
    ],
    i18n: {
      en: {
        name: "Radius Curve",
        blurb:
          "A radius-curve floor tile — a soft, flowing pattern on the terrace with a golden-hour texture.",
        features: [
          "Radius-curve modular pattern",
          "Terrace, poolside and garden flooring",
          "Non-slip surface, outdoor durable",
          "Natural concrete, anthracite tones",
        ],
      },
      ru: {
        name: "Radius Curve",
        blurb:
          "Напольная плитка с радиусной кривой — мягкий, текучий рисунок на террасе с фактурой золотого часа.",
        features: [
          "Радиусный модульный рисунок",
          "Терраса, зона у бассейна и сад",
          "Нескользящая поверхность, для улицы",
          "Натуральный бетон, антрацит на выбор",
        ],
      },
    },
  },
];

// Koleksiyon — sinematik lifestyle çekimleri (gündüz ana görsel + hover ikinci kare)
export type CollectionItem = {
  code: string;
  name: string;
  size: string;
  category: string;
  blurb: string;
  image: string;       // ana (gündüz / lifestyle)
  imageHover: string;  // hover (gece / close-up)
  i18n?: Record<Locale, { name?: string; size?: string; blurb?: string }>;
};

export const collection: CollectionItem[] = [
  {
    code: "VC-01",
    name: "Vertex Core",
    size: "50 × 50 × 3.5 cm",
    category: "Duvar Paneli",
    blurb: "Dört yönlü yıldız rölyefi — cephe ve iç duvarda mimari bir odak noktası.",
    image: "/products/catalog/yildiz-01-lifestyle.jpg",
    imageHover: "/products/panel-yildiz-closeup.jpg",
    i18n: {
      en: { name: "Vertex Core", blurb: "A four-way star relief — an architectural focal point on facades and interior walls." },
      ru: { name: "Vertex Core", blurb: "Четырёхлучевой звёздный рельеф — архитектурный акцент на фасаде и внутренней стене." },
    },
  },
  {
    code: "PR-01",
    name: "Prism Panel",
    size: "60 × 60 × 4 cm",
    category: "Duvar Paneli",
    blurb: "Katmanlı kabartma yüzey — minimal beton, maksimum derinlik.",
    image: "/products/catalog/rolyef-01-lifestyle.jpg",
    imageHover: "/products/panel-fasetali-closeup.jpg",
    i18n: {
      en: { name: "Prism Panel", blurb: "A layered raised surface — minimal concrete, maximum depth." },
      ru: { name: "Prism Panel", blurb: "Многослойная рельефная поверхность — минимум бетона, максимум глубины." },
    },
  },
  {
    code: "RP-01",
    name: "Ripple Panel",
    size: "50 × 100 × 4 cm",
    category: "Duvar Paneli",
    blurb: "Dikey dalga rölyefi — gündüz sakin, gece dramatik. Işıkla nefes alan heykelsi bir duvar.",
    image: "/products/catalog/wvp-01-wave-vertical-lifestyle.jpg",
    imageHover: "/products/catalog/wvp-01-night-lifestyle.jpg",
    i18n: {
      en: { blurb: "A vertical wave relief — calm by day, dramatic by night. A sculptural wall that breathes with light." },
      ru: { blurb: "Вертикальный волновой рельеф — спокойный днём, драматичный ночью. Скульптурная стена, дышащая светом." },
    },
  },
  {
    code: "RC-02",
    name: "Raw Concrete",
    size: "100 × 50 × 4 cm",
    category: "Duvar Paneli",
    blurb: "Kalıp dökümü ham beton panel — eşit kare grid, kusursuz mold-cast yüzey.",
    image: "/products/catalog/rc-02-raw-concrete-lifestyle.jpg",
    imageHover: "/products/catalog/rc-02-raw-concrete-closeup.jpg",
    i18n: {
      en: { blurb: "A mold-cast raw concrete panel — an even square grid and a flawless cast surface." },
      ru: { blurb: "Сырая бетонная панель формовой отливки — ровная квадратная сетка, безупречная литая поверхность." },
    },
  },
  {
    code: "FL-01",
    name: "Flow Line",
    size: "60 × 60 × 4 cm",
    category: "Duvar Paneli",
    blurb: "Yaprak dalı rölyefi — yatak başucu ve oturma duvarında organik, sakinleştirici doku.",
    image: "/products/catalog/leaf-01-botanic-lifestyle.jpg",
    imageHover: "/products/catalog/leaf-01-botanic-closeup.jpg",
    i18n: {
      en: {
        name: "Flow Line",
        blurb: "A leafy-branch relief — an organic, calming texture for headboards and lounge walls.",
      },
      ru: {
        name: "Flow Line",
        blurb: "Рельеф листвы — органичная, успокаивающая фактура для изголовья и стены гостиной.",
      },
    },
  },
  {
    code: "KUP-01",
    name: "Küp Beton Sehpa",
    size: "45 × 45 × 45 cm",
    category: "Beton Mobilya",
    blurb: "Saf küp formu, üst girinti ve yan açıklık — oturma köşesinin minimal beton odağı.",
    image: "/products/catalog/kup-01-iki-kadin.jpg",
    imageHover: "/products/catalog/kup-01-beton-sehpa-closeup.jpg",
    i18n: {
      en: {
        name: "Cube Concrete Table",
        blurb: "A pure cube form with a top recess and side opening — the minimal concrete focus of a lounge corner.",
      },
      ru: {
        name: "Бетонный столик-куб",
        blurb: "Чистая форма куба с верхней выемкой и боковым проёмом — минималистичный бетонный акцент зоны отдыха.",
      },
    },
  },
  {
    code: "CFP-01",
    name: "Concrete Frame Panel",
    size: "50 × 90 × 4 cm",
    category: "Duvar Paneli",
    blurb: "Kaset çerçeve rölyefi — bahçe ve cephe duvarında klasik-modern, LED ışıkla derinleşen yüzey.",
    image: "/products/catalog/cfp-01-frame-golden.jpg",
    imageHover: "/products/catalog/cfp-01-frame-closeup.jpg",
    i18n: {
      en: {
        size: "50 × 90 × 4 cm",
        blurb: "A coffered frame relief — classic-modern on garden and facade walls, a surface that deepens with LED light.",
      },
      ru: {
        size: "50 × 90 × 4 cm",
        blurb: "Рельеф кессонной рамы — классика-модерн на садовой и фасадной стене, поверхность, углубляющаяся при LED-подсветке.",
      },
    },
  },
  {
    code: "DP-01",
    name: "Diamond Plate",
    size: "Projeye özel",
    category: "Duvar Paneli",
    blurb: "İnce V-doku grid — şömine ve oturma duvarında teknik-zarif, ateş ışığıyla derinleşen yüzey.",
    image: "/products/catalog/dp-01-diamond-plate-lifestyle.jpg",
    imageHover: "/products/catalog/dp-01-diamond-plate-closeup.jpg",
    i18n: {
      en: {
        size: "Custom",
        blurb: "A fine V-texture grid — technical-elegant on fireplace and lounge walls, a surface that deepens in firelight.",
      },
      ru: {
        size: "Под проект",
        blurb: "Тонкая V-образная фактурная сетка — технологичная элегантность на каминной и гостиной стене, углубляется в свете огня.",
      },
    },
  },
  {
    code: "ML-01",
    name: "Monument Lion",
    size: "Projeye özel",
    category: "Duvar Paneli",
    blurb: "Anıtsal ham taş dokusu — yatak başucu duvarında heykelsi, sıcak bir doğallık.",
    image: "/products/catalog/ml01-monument-lion-lifestyle.jpg",
    imageHover: "/products/catalog/ml01-monument-lion-closeup.jpg",
    i18n: {
      en: {
        size: "Custom",
        blurb: "A monumental raw-stone texture — sculptural, warm naturalness on a headboard wall.",
      },
      ru: {
        size: "Под проект",
        blurb: "Монументальная фактура необработанного камня — скульптурная, тёплая естественность на стене изголовья.",
      },
    },
  },
  {
    code: "CL-01",
    name: "Cross Line",
    size: "Projeye özel",
    category: "Duvar Paneli",
    blurb: "Çapraz çizgi rölyefi — şömine duvarında geometrik ritim, sakin bir modernlik.",
    image: "/products/catalog/cl01-cross-line-lifestyle.jpg",
    imageHover: "/products/catalog/cl01-cross-line-closeup.jpg",
    i18n: {
      en: {
        size: "Custom",
        blurb: "A cross-line relief — geometric rhythm on a fireplace wall, a calm modernity.",
      },
      ru: {
        size: "Под проект",
        blurb: "Рельеф перекрёстных линий — геометрический ритм на каминной стене, спокойная современность.",
      },
    },
  },
  {
    code: "VF-01",
    name: "Vertical Flute",
    size: "25 × 120 × 4 cm",
    category: "Duvar Paneli",
    blurb: "Dikey flüt oluk dokusu — oturma duvarında ışıkla nefes alan dingin bir ritim.",
    image: "/products/catalog/vf01-vertical-flute-lifestyle.jpg",
    imageHover: "/products/catalog/vf01-vertical-flute-closeup.jpg",
    i18n: {
      en: { blurb: "A vertical fluted-channel texture — a serene rhythm on a lounge wall that breathes with light." },
      ru: { blurb: "Вертикальная фактура каннелюр — безмятежный ритм на стене гостиной, дышащий светом." },
    },
  },
  {
    code: "AS-01",
    name: "Arc Stone",
    size: "50 × 50 × 5 cm",
    category: "Beton Zemin",
    blurb: "İçbükey kavisli kare panel — bahçe yolunda stepping stone, golden hour'da dramatik gölge oyunu.",
    image: "/products/catalog/as01-arc-stone-lifestyle.jpg",
    imageHover: "/products/catalog/as01-arc-stone-closeup.jpg",
    i18n: {
      en: {
        name: "Arc Stone",
        size: "50 × 50 × 5 cm",
        blurb: "A concave curved square panel — a stepping stone for the garden path with dramatic golden-hour shadow play.",
      },
      ru: {
        name: "Arc Stone",
        size: "50 × 50 × 5 cm",
        blurb: "Вогнутая квадратная панель — ступенчатый камень в саду с игрой теней в золотой час.",
      },
    },
  },
  {
    code: "PG-01",
    name: "Polygon Geometry",
    size: "Projeye özel",
    category: "Beton Zemin",
    blurb: "Çokgen geometri zemin karosu — bahçe yolunda golden hour'da uzun gölgeler düşüren mimari yüzey.",
    image: "/products/catalog/pg01-polygon-lifestyle.jpg",
    imageHover: "/products/catalog/pg01-polygon-closeup.jpg",
    i18n: {
      en: {
        size: "Custom",
        blurb: "A polygon-geometry floor tile — an architectural surface casting long golden-hour shadows along a garden path.",
      },
      ru: {
        size: "Под проект",
        blurb: "Напольная плитка с полигональной геометрией — архитектурная поверхность, отбрасывающая длинные тени садовой дорожки в золотой час.",
      },
    },
  },
  {
    code: "RCV-01",
    name: "Radius Curve",
    size: "Projeye özel",
    category: "Beton Zemin",
    blurb: "Radyus kavis zemin karosu — terasta yumuşak, akışkan bir desen, golden hour dokusu.",
    image: "/products/catalog/rcv01-radius-curve-lifestyle.jpg",
    imageHover: "/products/catalog/rcv01-radius-curve-closeup.jpg",
    i18n: {
      en: {
        size: "Custom",
        blurb: "A radius-curve floor tile — a soft, flowing pattern on the terrace with a golden-hour texture.",
      },
      ru: {
        size: "Под проект",
        blurb: "Напольная плитка с радиусной кривой — мягкий, текучий рисунок на террасе с фактурой золотого часа.",
      },
    },
  },
  {
    code: "UG-01",
    name: "Urban Grid",
    size: "Projeye özel",
    category: "Duvar Paneli",
    blurb: "Kentsel kare ızgara — güneşi süzüp mekâna kare kare ışık-gölge yağdıran cephe ve bahçe perdesi.",
    image: "/products/catalog/ug-01-yuz.jpg",
    imageHover: "/products/catalog/ug-01-koridor.jpg",
    i18n: {
      en: {
        size: "Custom",
        blurb: "An urban square grid — a facade and garden screen that filters the sun and scatters square-by-square light and shadow into the space.",
      },
      ru: {
        size: "Под проект",
        blurb: "Городская квадратная решётка — фасадный и садовый экран, фильтрующий солнце и рассыпающий по пространству свет и тень клетку за клеткой.",
      },
    },
  },
  {
    code: "VD-01",
    name: "Vertical Diamond",
    size: "25 × 120 × 5 cm",
    category: "Duvar Paneli",
    blurb: "Dikey diamond V-kabartma — bahçe ve cephe duvarında ışıkla derinleşen anıtsal bir ritim.",
    image: "/products/catalog/vd01-vertical-diamond-lifestyle.jpg",
    imageHover: "/products/catalog/vd01-vertical-diamond-closeup.jpg",
    i18n: {
      en: {
        name: "Vertical Diamond",
        size: "25 × 120 × 5 cm",
        blurb: "A vertical diamond V-relief — a monumental rhythm on garden and facade walls that deepens with light.",
      },
      ru: {
        name: "Vertical Diamond",
        size: "25 × 120 × 5 cm",
        blurb: "Вертикальный алмазный V-рельеф — монументальный ритм на садовой и фасадной стене, углубляющийся при свете.",
      },
    },
  },
  {
    code: "IP-01",
    name: "Impera Panel",
    size: "40 × 200 × 5 cm",
    category: "Duvar Paneli",
    blurb: "Yatay kaset blok rölyefi — bahçe ve cephe duvarında ışıkla derinleşen anıtsal bir ritim.",
    image: "/products/catalog/ip01-impera-lifestyle.jpg",
    imageHover: "/products/catalog/ip01-impera-closeup.jpg",
    i18n: {
      en: { name: "Impera Panel", blurb: "A horizontal coffered-block relief — a monumental rhythm on garden and facade walls that deepens with light." },
      ru: { name: "Impera Panel", blurb: "Горизонтальный кессонный рельеф — монументальный ритм на садовой и фасадной стене, углубляющийся при свете." },
    },
  },
];

// Saf Form — stüdyo çekimleri (nötr zemin, çıplak beton form)
export type SafFormItem = {
  name: string;
  category: string;
  image: string;
  imageHover: string;
  i18n?: Record<Locale, { name?: string }>;
};

export const safForm: SafFormItem[] = [
  {
    name: "Mantar Beton Sehpa",
    category: "Beton Mobilya",
    image: "/products/safform/mantar-sehpa.jpg",
    imageHover: "/products/safform/mantar-sehpa-closeup.jpg",
    i18n: { en: { name: "Mushroom Concrete Table" }, ru: { name: "Бетонный столик «Гриб»" } },
  },
  {
    name: "Küp Beton Sehpa",
    category: "Beton Mobilya",
    image: "/products/safform/kup-sehpa.jpg",
    imageHover: "/products/safform/kup-sehpa-closeup.jpg",
    i18n: { en: { name: "Cube Concrete Table" }, ru: { name: "Бетонный столик-куб" } },
  },
  {
    name: "Rebar Donatı Masası",
    category: "Beton Mobilya",
    image: "/products/safform/rebar-masa.jpg",
    imageHover: "/products/safform/rebar-masa-closeup.jpg",
    i18n: { en: { name: "Rebar Table" }, ru: { name: "Стол с арматурой" } },
  },
];

export function localizedSafForm(s: SafFormItem, lang: Lang) {
  if (lang === "tr" || !s.i18n) return { name: s.name };
  return { name: s.i18n[lang]?.name ?? s.name };
}

// Otel Projeleri — Stonova ürünlerinin lüks otel mekanlarında uygulaması
export type HotelProject = {
  title: string;
  scene: string;       // mekan tipi (Resepsiyon, Lounge ...)
  blurb: string;
  products: string[];  // sahnede kullanılan Stonova ürünleri
  image: string;
  i18n?: Record<Locale, { title?: string; scene?: string; blurb?: string }>;
};

export const hotelProjects: HotelProject[] = [
  {
    title: "Karşılama",
    scene: "Resepsiyon",
    blurb: "Resepsiyon arkası boydan boya Wave Vertical panel feature wall; girişte zeytin ağaçlı yuvarlak beton saksı.",
    products: ["Wave Vertical Panel", "Yuvarlak Beton Saksı"],
    image: "/products/hotel/resepsiyon.jpg",
    i18n: {
      en: { title: "Welcome", scene: "Reception", blurb: "A full-width Wave Vertical panel feature wall behind the desk; a round concrete planter with an olive tree at the entrance." },
      ru: { title: "Встреча", scene: "Ресепшн", blurb: "Стена Wave Vertical во всю ширину за стойкой; круглое бетонное кашпо с оливой у входа." },
    },
  },
  {
    title: "Bekleme & Lounge",
    scene: "Lounge",
    blurb: "Urban Grid beton perde günü süzüyor, ızgara ışık-gölge mekâna yayılıyor; ortada heykelsi beton sehpa.",
    products: ["Urban Grid Perde", "Beton Sehpa"],
    image: "/products/hotel/lounge.jpg",
    i18n: {
      en: { title: "Lounge", scene: "Lounge", blurb: "An Urban Grid concrete screen filters the day, scattering grid light across the space; a sculptural concrete table at the center." },
      ru: { title: "Лаундж", scene: "Лаундж", blurb: "Экран Urban Grid фильтрует свет, рассыпая сетку по пространству; скульптурный бетонный столик в центре." },
    },
  },
  {
    title: "Mekânı Bölmek",
    scene: "Cobogó Perde",
    blurb: "Cobogó perde blok lobi ile restoranı ayırıyor; güneş piramidal boşluklardan geçip zemine geometrik ışık düşürüyor.",
    products: ["Cobogó Perde Blok", "Yuvarlak Beton Saksı"],
    image: "/products/hotel/cobogo.jpg",
    i18n: {
      en: { title: "Dividing Space", scene: "Cobogó Screen", blurb: "A cobogó breeze-block screen separates lobby and restaurant; the sun passes through the pyramidal openings, casting geometric light on the floor." },
      ru: { title: "Зонирование", scene: "Экран Кобого", blurb: "Экран из блоков кобого разделяет лобби и ресторан; солнце проходит сквозь проёмы, рисуя геометрию света на полу." },
    },
  },
];

export function localizedHotelProject(h: HotelProject, lang: Lang) {
  if (lang === "tr" || !h.i18n) return { title: h.title, scene: h.scene, blurb: h.blurb };
  const t = h.i18n[lang];
  return { title: t?.title ?? h.title, scene: t?.scene ?? h.scene, blurb: t?.blurb ?? h.blurb };
}

export type Category = {
  title: string;
  desc: string;
  image: string;
  match: string[]; // bu kategoriye düşen ürün category değerleri (filtre eşlemesi)
  i18n?: Record<Locale, { title: string; desc: string }>;
};

export const categories: Category[] = [
  {
    title: "Beton Zemin",
    desc: "Bahçe yolu ve teras için mimari zemin karoları",
    image: "/products/catalog/pg01-polygon-lifestyle.jpg",
    match: ["Beton Zemin"],
    i18n: {
      en: { title: "Concrete Flooring", desc: "Architectural floor tiles for garden paths and terraces" },
      ru: { title: "Бетонные полы", desc: "Архитектурная напольная плитка для садовых дорожек и террас" },
    },
  },
  {
    title: "Sehpa & Mobilya",
    desc: "El dökümü beton sehpa, masa ve oturma parçaları",
    image: "/products/catalog/kup-01-iki-kadin.jpg",
    match: ["Beton Mobilya"],
    i18n: {
      en: { title: "Tables & Furniture", desc: "Hand-cast concrete tables, surfaces and seating pieces" },
      ru: { title: "Столики и мебель", desc: "Бетонные столики, столы и сиденья ручной отливки" },
    },
  },
  {
    title: "Beton Saksı",
    desc: "Yumuşak formlu el dökümü saksı ve büyük ağaç taşıyıcıları",
    image: "/products/catalog/yuvarlak-01-lifestyle.jpg",
    match: ["Beton Saksı"],
    i18n: {
      en: { title: "Concrete Planters", desc: "Hand-cast geometric and soft-form planters and tree vessels" },
      ru: { title: "Бетонные кашпо", desc: "Геометрические и мягкие кашпо ручной отливки и кадки для деревьев" },
    },
  },
  {
    title: "Beton Lavabo",
    desc: "Heykelsi dökme beton banyo ve mutfak lavaboları",
    image: "/products/catalog/fs-01-forma-sink-lifestyle.jpg",
    match: ["Beton Lavabo"],
    i18n: {
      en: { title: "Concrete Basins", desc: "Sculptural cast concrete bathroom and kitchen basins" },
      ru: { title: "Бетонные раковины", desc: "Скульптурные литые бетонные раковины для ванной и кухни" },
    },
  },
];

// Zanaat — atölyeden sinematik üretim kareleri
export type AtelierShot = {
  image: string;
  title: string;
  desc: string;
  i18n?: Record<Locale, { title: string; desc: string }>;
};

export const atelierShots: AtelierShot[] = [
  {
    image: "/products/atelier/atolye-kova-dokum.jpg",
    title: "Betonun Dökümü",
    desc: "Islak beton, dalga panel kalıbına elle dökülür.",
    i18n: {
      en: { title: "Pouring the Concrete", desc: "Wet concrete is poured by hand into the wave-panel mold." },
      ru: { title: "Заливка бетона", desc: "Влажный бетон вручную заливается в форму волновой панели." },
    },
  },
  {
    image: "/products/atelier/atolye-panel-trowel.jpg",
    title: "Yıldızın Doğuşu",
    desc: "Fasetalı panel kalıbı, mala altında yüzeyini bulur.",
    i18n: {
      en: { title: "Birth of the Star", desc: "The faceted panel mold finds its surface under the trowel." },
      ru: { title: "Рождение звезды", desc: "Фацетная форма панели обретает поверхность под кельмой." },
    },
  },
  {
    image: "/products/atelier/atolye-saksi-demold.jpg",
    title: "Kalıptan Forma",
    desc: "Fasetalı saksı, henüz nemliyken kalıbından çıkar.",
    i18n: {
      en: { title: "From Mold to Form", desc: "The faceted planter is released from its mold while still damp." },
      ru: { title: "От формы к изделию", desc: "Фацетное кашпо извлекают из формы, пока оно ещё влажное." },
    },
  },
  {
    image: "/products/atelier/atolye-yuzey-sanding.jpg",
    title: "Son Dokunuş",
    desc: "Biten yüzey, elle zımparalanıp pürüzsüzleştirilir.",
    i18n: {
      en: { title: "The Final Touch", desc: "The finished surface is hand-sanded smooth." },
      ru: { title: "Последний штрих", desc: "Готовая поверхность вручную шлифуется до гладкости." },
    },
  },
];

export type Value = {
  title: string;
  desc: string;
  i18n?: Record<Locale, { title: string; desc: string }>;
};

export const values: Value[] = [
  {
    title: "Dayanıklılık",
    desc: "Uzun ömürlü ve yüksek mukavemetli çözümler — zorlu iklim koşullarına karşı test edilmiş.",
    i18n: {
      en: { title: "Durability", desc: "Long-lasting, high-strength solutions — tested against harsh climate conditions." },
      ru: { title: "Долговечность", desc: "Долговечные, высокопрочные решения — испытанные в суровых климатических условиях." },
    },
  },
  {
    title: "Estetik",
    desc: "Zamansız, sade ve mimari uyum. Gösterişten ziyade denge, oran ve kusursuz uygulama.",
    i18n: {
      en: { title: "Aesthetics", desc: "Timeless, understated, architecturally coherent. Balance, proportion and flawless execution over flash." },
      ru: { title: "Эстетика", desc: "Вне времени, сдержанно, архитектурно гармонично. Баланс, пропорция и безупречное исполнение вместо показного блеска." },
    },
  },
  {
    title: "Özelleştirme",
    desc: "Projeye özel üretim ve esnek tasarım — ölçü, doku ve yüzey seçenekleriyle.",
    i18n: {
      en: { title: "Customisation", desc: "Project-specific production and flexible design — with options of dimension, texture and surface." },
      ru: { title: "Индивидуализация", desc: "Производство под проект и гибкий дизайн — с выбором размера, фактуры и поверхности." },
    },
  },
  {
    title: "Tutarlılık",
    desc: "Her projede aynı kalite standardı. Doğru malzeme, doğru uygulama, sürdürülebilir kalite.",
    i18n: {
      en: { title: "Consistency", desc: "The same quality standard on every project. The right material, the right application, sustainable quality." },
      ru: { title: "Постоянство", desc: "Единый стандарт качества в каждом проекте. Правильный материал, правильное применение, устойчивое качество." },
    },
  },
];

// — Yerelleştirme yardımcıları (component'ler aktif dile göre çağırır) —
// "tr" = mevcut TR alanları (default). "en"/"ru" = i18n map'ten, yoksa TR fallback.

import type { Lang } from "@/lib/i18n";

export const brandHoursI18n: Record<Lang, string> = {
  tr: "Her gün: 09:00 – 18:00",
  en: "Every day: 09:00 – 18:00",
  ru: "Ежедневно: 09:00 – 18:00",
};

export function localizedProduct(p: Product, lang: Lang) {
  if (lang === "tr" || !p.i18n) {
    return { name: p.name, blurb: p.blurb, features: p.features };
  }
  const tr = p.i18n[lang];
  return {
    name: tr?.name ?? p.name,
    blurb: tr?.blurb ?? p.blurb,
    features: tr?.features ?? p.features,
  };
}

export function localizedCollection(item: CollectionItem, lang: Lang) {
  if (lang === "tr" || !item.i18n) {
    return { name: item.name, size: item.size, blurb: item.blurb };
  }
  const tr = item.i18n[lang];
  return {
    name: tr?.name ?? item.name,
    size: tr?.size ?? item.size,
    blurb: tr?.blurb ?? item.blurb,
  };
}

export function localizedCategory(c: Category, lang: Lang) {
  if (lang === "tr" || !c.i18n) return { title: c.title, desc: c.desc };
  const tr = c.i18n[lang];
  return { title: tr?.title ?? c.title, desc: tr?.desc ?? c.desc };
}

export function localizedAtelierShot(s: AtelierShot, lang: Lang) {
  if (lang === "tr" || !s.i18n) return { title: s.title, desc: s.desc };
  const tr = s.i18n[lang];
  return { title: tr?.title ?? s.title, desc: tr?.desc ?? s.desc };
}

export function localizedValue(v: Value, lang: Lang) {
  if (lang === "tr" || !v.i18n) return { title: v.title, desc: v.desc };
  const tr = v.i18n[lang];
  return { title: tr?.title ?? v.title, desc: tr?.desc ?? v.desc };
}
