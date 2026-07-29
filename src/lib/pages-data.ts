// Kurumsal / yasal sayfa içerikleri (teklif modeli — mesafeli satış yok)

export type InfoPage = {
  slug: string;
  title: string;
  intro: string;
  sections: { h: string; p: string }[];
};

export const infoPages: InfoPage[] = [
  {
    slug: "hakkimizda",
    title: "Hakkımızda",
    intro:
      "Stonova Design, mimari yüzeyleri yalnızca bir kaplama unsuru olarak değil, mekânın bütünsel kimliğini belirleyen temel bir tasarım bileşeni olarak ele alır.",
    sections: [
      {
        h: "Misyonumuz",
        p: "Malzeme seçimi, üretim disiplini ve detay hassasiyeti süreçlerinin tamamında; kalite, sadelik ve tutarlılık öncelik olarak benimsenir. Amacımız, çağdaş mimarisinin ihtiyaçlarına uyum sağlayan, uzun ömürlü ve nitelikli yüzey çözümleri sunmaktır.",
      },
      {
        h: "Vizyonumuz",
        p: "Stonova Design'ın vizyonu; yüzey tasarımı alanında ölçülü lüks anlayışıyla tanınan, güvenilir ve ayırt edici bir marka olmaktır. Malzeme kalitesini mimari yaklaşımla bütünleştirerek, ulusal ve uluslararası projelerde tercih edilen bir çözüm ortağı olmayı hedefler. Stonova Design için lüks; gösterişten ziyade denge, oran ve kusursuz uygulama ile tanımlanır.",
      },
      {
        h: "Ürünlerimiz",
        p: "Stonova Design betonarme cephe kaplamaları; zorlu iklim koşullarına karşı yüksek dayanım sunarken, yapılara güçlü ve modern bir karakter kazandırır. Projeye özel ölçü ve yüzey seçenekleriyle, mimari tasarımın ayrılmaz bir parçası olarak konumlanır. Bu ürünler yalnızca bir kaplama değil, yapının kimliğini tanımlayan bir yüzeydir.",
      },
    ],
  },
  {
    slug: "kvkk",
    title: "KVKK Aydınlatma Metni",
    intro:
      "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerinizin işlenmesine ilişkin bilgilendirme.",
    sections: [
      {
        h: "Veri Sorumlusu",
        p: "Stonova Design, teklif ve iletişim talepleriniz kapsamında paylaştığınız ad, telefon ve mesaj bilgilerinizi yalnızca size dönüş yapmak amacıyla işler.",
      },
      {
        h: "İşleme Amacı",
        p: "Verileriniz; teklif sürecinin yürütülmesi, taleplerinizin yanıtlanması ve sizinle iletişim kurulması amacıyla işlenir. Üçüncü taraflarla pazarlama amacıyla paylaşılmaz.",
      },
      {
        h: "Haklarınız",
        p: "Verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme hakkına sahipsiniz. Talepleriniz için info@stonova.design adresine yazabilirsiniz.",
      },
    ],
  },
  {
    slug: "cerez-politikasi",
    title: "Çerez Politikası",
    intro:
      "Web sitemizde deneyiminizi iyileştirmek için sınırlı sayıda çerez kullanıyoruz.",
    sections: [
      {
        h: "Kullandığımız Çerezler",
        p: "Sitenin temel işlevleri için zorunlu çerezler kullanılır. Pazarlama veya üçüncü taraf takip çerezi kullanmıyoruz.",
      },
      {
        h: "Çerez Yönetimi",
        p: "Tarayıcı ayarlarınızdan çerezleri her zaman silebilir veya engelleyebilirsiniz. Bu, sitenin bazı işlevlerini etkileyebilir.",
      },
    ],
  },
  {
    slug: "gizlilik",
    title: "Gizlilik ve Güvenlik",
    intro: "Bilgilerinizin güvenliği bizim için önceliklidir.",
    sections: [
      {
        h: "Bilgi Güvenliği",
        p: "Paylaştığınız iletişim bilgileri güvenli bağlantı üzerinden iletilir ve yalnızca teklif sürecinde kullanılır.",
      },
      {
        h: "Saklama",
        p: "Verileriniz, talebinizin sonuçlanması için gereken süre boyunca saklanır ve sonrasında talep üzerine silinir.",
      },
    ],
  },
];

export const faq = [
  {
    q: "Ürünler dış mekana dayanıklı mı?",
    a: "Evet. Tüm panel ve saksılarımız çelik takviyeli, donmaya ve UV'ye dayanıklı beton ile üretilir. Bahçe, teras ve cephe kullanımına uygundur.",
  },
  {
    q: "Özel ölçü veya renk yaptırabilir miyim?",
    a: "Kesinlikle. Projeye özel ölçü, doku ve yüzey rengi üretiyoruz. Teklif formundan veya WhatsApp'tan detayları paylaşın.",
  },
  {
    q: "Nasıl sipariş veriyorum?",
    a: "Stonova proje bazlı çalışır. Beğendiğiniz ürün için 'Teklif Al' butonundan talep oluşturursunuz; ölçü ve adede göre fiyat ve teslim süresi paylaşırız.",
  },
  {
    q: "Teslimat ve montaj yapıyor musunuz?",
    a: "Türkiye geneline kargo ve anlaşmalı nakliye ile gönderim yapıyoruz. Büyük projelerde montaj desteği sağlanabilir.",
  },
  {
    q: "Minimum sipariş adedi var mı?",
    a: "Duvar panellerinde m² bazlı çalışıyoruz. Tekil ürünlerde minimum adet yoktur; proje ölçeğine göre fiyatlandırma yaparız.",
  },
];
