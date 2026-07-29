// Stonova Design — statik UI metin sözlüğü (TR / EN / RU)
// Veri (ürün/koleksiyon vb.) çevirileri site-data.ts içindedir.

import type { Lang } from "@/lib/i18n";

// Ürün/koleksiyon kartı kategori rozetleri (site-data'daki TR kategori adı → çeviri)
export const categoryBadge: Record<Lang, Record<string, string>> = {
  tr: {
    "Duvar Paneli": "Duvar Paneli",
    "Beton Mobilya": "Beton Mobilya",
    "Beton Saksı": "Beton Saksı",
    "Beton Lavabo": "Beton Lavabo",
    "Beton Zemin": "Beton Zemin",
  },
  en: {
    "Duvar Paneli": "Wall Panel",
    "Beton Mobilya": "Concrete Furniture",
    "Beton Saksı": "Concrete Planter",
    "Beton Lavabo": "Concrete Basin",
    "Beton Zemin": "Concrete Flooring",
  },
  ru: {
    "Duvar Paneli": "Стеновая панель",
    "Beton Mobilya": "Бетонная мебель",
    "Beton Saksı": "Бетонное кашпо",
    "Beton Lavabo": "Бетонная раковина",
    "Beton Zemin": "Бетонный пол",
  },
};

export function catBadge(lang: Lang, cat: string): string {
  return categoryBadge[lang][cat] ?? cat;
}

type Dict = {
  nav: { products: string; collection: string; craft: string; about: string; contact: string };
  header: { quote: string };
  hero: {
    eyebrow: string;
    title1: string;
    title2: string;
    desc: string;
    ctaCollection: string;
    ctaQuote: string;
    scroll: string;
  };
  collection: { eyebrow: string; title: string; desc: string };
  products: {
    eyebrow: string;
    titlePre: string;
    titleStrong: string;
    desc: string;
    categories: Record<string, string>; // anahtar: TR kategori adı (site-data)
  };
  categories: { eyebrow: string; titlePre: string; titleStrong: string };
  atelier: {
    eyebrow: string;
    titleLine1: string;
    titleStrong: string;
    desc: string;
    bullets: string[];
  };
  craft: { eyebrow: string; titlePre: string; titleStrong: string; desc: string };
  quote: { line1: string; line2: string; sub: string };
  contact: {
    eyebrow: string;
    titleLine1: string;
    titleStrong: string;
    desc: string;
    whatsappLink: string;
  };
  form: {
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    productLabel: string;
    productPlaceholder: string;
    productCustom: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    note: string;
    sentTitle: string;
    sentDesc: string;
    sentReopen: string;
    waPrefix: string; // WhatsApp mesaj başlığı
    waName: string;
    waPhone: string;
    waProduct: string;
  };
  footer: {
    tagline: string;
    explore: string;
    contact: string;
    corporate: string;
    corporateLinks: { about: string; faq: string; kvkk: string; privacy: string; cookies: string };
    rights: string;
    badge: string;
    writeWhatsApp: string;
  };
  whatsappFloat: { label: string; text: string };
};

export const dict: Record<Lang, Dict> = {
  tr: {
    nav: {
      products: "Ürünler",
      collection: "Koleksiyon",
      craft: "Zanaat",
      about: "Hakkımızda",
      contact: "İletişim",
    },
    header: { quote: "Teklif Al" },
    hero: {
      eyebrow: "Mimari Beton",
      title1: "Mekanın",
      title2: "Cildi.",
      desc:
        "Duvar panelinden zemin karosuna, lavabоdan saksıya. El dökümü beton — mimari mekânlar için biricik form.",
      ctaCollection: "Koleksiyonu Keşfet",
      ctaQuote: "Projeniz İçin Teklif",
      scroll: "Kaydır ↓",
    },
    collection: {
      eyebrow: "Koleksiyon",
      title: "Mekânda Stonova",
      desc:
        "Ürünlerimizin gerçek mekânlardaki sinematik çekimleri. Kartın üzerine gelin — gündüzden geceye, dokuya yaklaşın.",
    },
    products: {
      eyebrow: "Ürünler",
      titlePre: "Tüm ",
      titleStrong: "ürünler",
      desc:
        "Her parça atölyemizde tek tek kalıba dökülür. Tutarlı tek renk, mimari geometri, dış mekana dayanıklı yüzey.",
      categories: {
        "Duvar Paneli": "Duvar Panelleri",
        "Beton Mobilya": "Beton Mobilya",
        "Beton Zemin": "Beton Zemin",
        "Beton Saksı": "Beton Saksı",
        "Beton Lavabo": "Beton Lavabo",
      },
    },
    categories: {
      eyebrow: "Kategoriler",
      titlePre: "Mekanınız için ",
      titleStrong: "beton dili",
    },
    atelier: {
      eyebrow: "Atölye",
      titleLine1: "Kalıptan mekana,",
      titleStrong: "elimizden geçerek.",
      desc:
        "Stonova'da her panel mimari bir karar. Tasarımcılarımız geometriyi çizer, kalıbı döker, yüzeyi elle bitirir. Seri üretim yok — her parçanın kendine ait bir dokusu var.",
      bullets: [
        "Çelik takviyeli, dış mekana dayanıklı beton",
        "Projeye özel ölçü ve doku seçenekleri",
        "Mimar ve peyzaj ekipleriyle birebir çalışma",
      ],
    },
    craft: {
      eyebrow: "Zanaat",
      titlePre: "Her form ",
      titleStrong: "elde doğar.",
      desc:
        "Stonova'da üretim bir tezgâh değil, bir atölye. Geometriyi çizen, kalıbı döken, yüzeyi elle bitiren ustaların izini her parçada görürsünüz.",
    },
    quote: {
      line1: "“Yüzeylerde denge,",
      line2: "mekânda karakter.”",
      sub: "Balanced surfaces. Distinctive spaces.",
    },
    contact: {
      eyebrow: "İletişim",
      titleLine1: "Projenize beton bir",
      titleStrong: "imza ekleyelim.",
      desc:
        "Villa, otel ya da peyzaj projeniz için ölçü, doku ve adet bazlı teklif alın. Aynı gün dönüş yapıyoruz.",
      whatsappLink: "WhatsApp'tan yazın",
    },
    form: {
      nameLabel: "Ad Soyad *",
      namePlaceholder: "Adınız",
      phoneLabel: "Telefon *",
      phonePlaceholder: "05XX XXX XX XX",
      productLabel: "İlgilendiğiniz ürün",
      productPlaceholder: "Seçiniz (opsiyonel)",
      productCustom: "Proje / Özel tasarım",
      messageLabel: "Mesajınız",
      messagePlaceholder: "Projeniz, ölçü veya adet hakkında kısaca...",
      submit: "WhatsApp'tan Gönder",
      note: "Tek tıkla WhatsApp'ta açılır, mesajınız hazır dolu gelir.",
      sentTitle: "WhatsApp'a yönlendirildiniz",
      sentDesc:
        "Açılan WhatsApp penceresinden mesajınızı göndermeniz yeterli — hazır dolduruldu. Aynı gün dönüş yapıyoruz.",
      sentReopen: "WhatsApp'ı tekrar aç",
      waPrefix: "Merhaba, Stonova için teklif talebim:",
      waName: "Ad",
      waPhone: "Telefon",
      waProduct: "Ürün",
    },
    footer: {
      tagline:
        "El dökümü mimari beton mobilya ve dış mekan tasarımı. Dış mekanda sessiz lüks.",
      explore: "Keşfet",
      contact: "İletişim",
      corporate: "Kurumsal",
      corporateLinks: {
        about: "Hakkımızda",
        faq: "Sıkça Sorulan Sorular",
        kvkk: "KVKK Aydınlatma Metni",
        privacy: "Gizlilik ve Güvenlik",
        cookies: "Çerez Politikası",
      },
      rights: "Tüm hakları saklıdır.",
      badge: "EL DÖKÜMÜ · MİMARİ BETON",
      writeWhatsApp: "WhatsApp'tan yazın",
    },
    whatsappFloat: {
      label: "WhatsApp'tan Yazın",
      text: "Merhaba, Stonova ürünleri hakkında bilgi almak istiyorum.",
    },
  },

  en: {
    nav: {
      products: "Products",
      collection: "Collection",
      craft: "Craft",
      about: "About",
      contact: "Contact",
    },
    header: { quote: "Get a Quote" },
    hero: {
      eyebrow: "Architectural Concrete",
      title1: "The Skin of",
      title2: "Space.",
      desc:
        "Wall panel to floor tile, basin to planter. Hand-cast concrete — a singular form for every architectural space.",
      ctaCollection: "Explore the Collection",
      ctaQuote: "Request a Quote",
      scroll: "Scroll ↓",
    },
    collection: {
      eyebrow: "Collection",
      title: "Stonova in Place",
      desc:
        "Cinematic shots of our pieces in real spaces. Hover over a card — from day to night, move in closer to the texture.",
    },
    products: {
      eyebrow: "Products",
      titlePre: "All ",
      titleStrong: "products",
      desc:
        "Each piece is cast by hand in our atelier, one at a time. Consistent single tone, architectural geometry, a surface built for the outdoors.",
      categories: {
        "Duvar Paneli": "Wall Panels",
        "Beton Mobilya": "Concrete Furniture",
        "Beton Zemin": "Concrete Flooring",
        "Beton Saksı": "Concrete Planters",
        "Beton Lavabo": "Concrete Basins",
      },
    },
    categories: {
      eyebrow: "Categories",
      titlePre: "A language of ",
      titleStrong: "concrete for your space",
    },
    atelier: {
      eyebrow: "Atelier",
      titleLine1: "From mold to space,",
      titleStrong: "shaped by our hands.",
      desc:
        "At Stonova every panel is an architectural decision. Our designers draw the geometry, pour the mold and finish the surface by hand. No mass production — every piece carries its own texture.",
      bullets: [
        "Steel-reinforced concrete built for the outdoors",
        "Custom dimensions and texture options",
        "One-to-one work with architects and landscape teams",
      ],
    },
    craft: {
      eyebrow: "Craft",
      titlePre: "Every form is ",
      titleStrong: "born by hand.",
      desc:
        "At Stonova production is not an assembly line but an atelier. In every piece you see the mark of the craftsmen who draw the geometry, pour the mold and finish the surface by hand.",
    },
    quote: {
      line1: "“Balance on the surface,",
      line2: "character in the space.”",
      sub: "Balanced surfaces. Distinctive spaces.",
    },
    contact: {
      eyebrow: "Contact",
      titleLine1: "Let's add a signature",
      titleStrong: "in concrete to your project.",
      desc:
        "Get a quote based on dimensions, texture and quantity for your villa, hotel or landscape project. We reply the same day.",
      whatsappLink: "Message us on WhatsApp",
    },
    form: {
      nameLabel: "Full Name *",
      namePlaceholder: "Your name",
      phoneLabel: "Phone *",
      phonePlaceholder: "+90 5XX XXX XX XX",
      productLabel: "Product of interest",
      productPlaceholder: "Select (optional)",
      productCustom: "Project / Custom design",
      messageLabel: "Your message",
      messagePlaceholder: "A few words about your project, dimensions or quantity...",
      submit: "Send via WhatsApp",
      note: "Opens in WhatsApp with one tap — your message arrives pre-filled.",
      sentTitle: "Redirected to WhatsApp",
      sentDesc:
        "Just send the pre-filled message from the WhatsApp window that opened. We reply the same day.",
      sentReopen: "Reopen WhatsApp",
      waPrefix: "Hello, my quote request for Stonova:",
      waName: "Name",
      waPhone: "Phone",
      waProduct: "Product",
    },
    footer: {
      tagline:
        "Hand-cast architectural concrete furniture and outdoor design. Quiet luxury, outdoors.",
      explore: "Explore",
      contact: "Contact",
      corporate: "Corporate",
      corporateLinks: {
        about: "About Us",
        faq: "Frequently Asked Questions",
        kvkk: "Data Protection Notice",
        privacy: "Privacy & Security",
        cookies: "Cookie Policy",
      },
      rights: "All rights reserved.",
      badge: "HAND-CAST · ARCHITECTURAL CONCRETE",
      writeWhatsApp: "Message us on WhatsApp",
    },
    whatsappFloat: {
      label: "Message on WhatsApp",
      text: "Hello, I'd like to learn more about Stonova products.",
    },
  },

  ru: {
    nav: {
      products: "Изделия",
      collection: "Коллекция",
      craft: "Ремесло",
      about: "О нас",
      contact: "Контакты",
    },
    header: { quote: "Запросить смету" },
    hero: {
      eyebrow: "Архитектурный бетон",
      title1: "Кожа",
      title2: "пространства.",
      desc:
        "От настенных панелей до напольной плитки, от раковины до кашпо. Бетон ручной отливки — уникальная форма для каждого архитектурного пространства.",
      ctaCollection: "Смотреть коллекцию",
      ctaQuote: "Запросить смету",
      scroll: "Листайте ↓",
    },
    collection: {
      eyebrow: "Коллекция",
      title: "Stonova в интерьере",
      desc:
        "Кинематографичные кадры наших изделий в реальных пространствах. Наведите курсор на карточку — от дня к ночи, ближе к фактуре.",
    },
    products: {
      eyebrow: "Изделия",
      titlePre: "Все ",
      titleStrong: "изделия",
      desc:
        "Каждое изделие отливается вручную в нашей мастерской по одному. Однородный тон, архитектурная геометрия, поверхность, устойчивая к внешней среде.",
      categories: {
        "Duvar Paneli": "Стеновые панели",
        "Beton Mobilya": "Бетонная мебель",
        "Beton Zemin": "Бетонные полы",
        "Beton Saksı": "Бетонные кашпо",
        "Beton Lavabo": "Бетонные раковины",
      },
    },
    categories: {
      eyebrow: "Категории",
      titlePre: "Язык ",
      titleStrong: "бетона для вашего пространства",
    },
    atelier: {
      eyebrow: "Мастерская",
      titleLine1: "От формы к пространству —",
      titleStrong: "через наши руки.",
      desc:
        "В Stonova каждая панель — архитектурное решение. Наши дизайнеры рисуют геометрию, заливают форму и вручную доводят поверхность. Никакого серийного производства — у каждого изделия своя фактура.",
      bullets: [
        "Армированный сталью бетон для наружного применения",
        "Индивидуальные размеры и варианты фактуры",
        "Прямая работа с архитекторами и ландшафтными командами",
      ],
    },
    craft: {
      eyebrow: "Ремесло",
      titlePre: "Каждая форма ",
      titleStrong: "рождается вручную.",
      desc:
        "В Stonova производство — это не конвейер, а мастерская. В каждом изделии виден след мастеров, которые рисуют геометрию, заливают форму и вручную доводят поверхность.",
    },
    quote: {
      line1: "«Баланс на поверхности,",
      line2: "характер в пространстве.»",
      sub: "Balanced surfaces. Distinctive spaces.",
    },
    contact: {
      eyebrow: "Контакты",
      titleLine1: "Добавим вашему проекту",
      titleStrong: "бетонную подпись.",
      desc:
        "Получите смету по размерам, фактуре и количеству для вашей виллы, отеля или ландшафтного проекта. Отвечаем в тот же день.",
      whatsappLink: "Напишите в WhatsApp",
    },
    form: {
      nameLabel: "Имя и фамилия *",
      namePlaceholder: "Ваше имя",
      phoneLabel: "Телефон *",
      phonePlaceholder: "+90 5XX XXX XX XX",
      productLabel: "Интересующее изделие",
      productPlaceholder: "Выберите (необязательно)",
      productCustom: "Проект / Индивидуальный дизайн",
      messageLabel: "Ваше сообщение",
      messagePlaceholder: "Кратко о вашем проекте, размерах или количестве...",
      submit: "Отправить в WhatsApp",
      note: "Открывается в WhatsApp одним касанием — сообщение уже заполнено.",
      sentTitle: "Перенаправление в WhatsApp",
      sentDesc:
        "Просто отправьте заполненное сообщение из открывшегося окна WhatsApp. Отвечаем в тот же день.",
      sentReopen: "Снова открыть WhatsApp",
      waPrefix: "Здравствуйте, мой запрос на смету для Stonova:",
      waName: "Имя",
      waPhone: "Телефон",
      waProduct: "Изделие",
    },
    footer: {
      tagline:
        "Архитектурная бетонная мебель ручной отливки и дизайн для улицы. Тихая роскошь под открытым небом.",
      explore: "Навигация",
      contact: "Контакты",
      corporate: "Компания",
      corporateLinks: {
        about: "О нас",
        faq: "Часто задаваемые вопросы",
        kvkk: "Уведомление о защите данных",
        privacy: "Конфиденциальность и безопасность",
        cookies: "Политика использования cookie",
      },
      rights: "Все права защищены.",
      badge: "РУЧНАЯ ОТЛИВКА · АРХИТЕКТУРНЫЙ БЕТОН",
      writeWhatsApp: "Напишите в WhatsApp",
    },
    whatsappFloat: {
      label: "Написать в WhatsApp",
      text: "Здравствуйте, хочу узнать больше об изделиях Stonova.",
    },
  },
};

export function t(lang: Lang) {
  return dict[lang];
}
