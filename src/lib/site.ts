/**
 * Site geneli sabit bilgiler.
 * `yerTutucu: true` olan her şey okuldan gerçek bilgi gelince değiştirilecek.
 * Adres, telefon, e-posta ve sosyal medya bilgileri mevcut roboteknokoleji.com sitesinden alınmıştır.
 */
export const SITE = {
  ad: "Özel Akçaabat Robotekno Koleji",
  kisaAd: "Robotekno Koleji",
  slogan: "Gelecek bu okulda",
  aciklama:
    "Özel Akçaabat Robotekno Koleji: haberler, duyurular, etkinlikler, başarılar, bursluluk sınavı ve erken kayıt başvuruları.",
  adres: "Dürbinar Mah. Helim Topal Sok. No: 15/A Akçaabat / Trabzon",
  telefon: "0 850 241 88 61",
  telefonBaglanti: "+908502418861",
  eposta: "iletisim@roboteknokoleji.com",
  whatsapp: "https://wa.me/905402418861",
  instagram: "https://www.instagram.com/roboteknokoleji/",
  facebook: "https://www.facebook.com/RoboTekno-Koleji-102469005349546/",
  calismaSaatleri: [
    { gun: "Hafta içi", saat: "08.00 – 18.00" },
    { gun: "Cumartesi", saat: "08.00 – 16.00" },
    { gun: "Pazar", saat: "Kapalı" },
  ],
  haritaSorgu: "Dürbinar Mah. Helim Topal Sok. No: 15/A Akçaabat Trabzon",
} as const;

export const MENU = [
  { ad: "Ana Sayfa", yol: "/" },
  { ad: "Haberler", yol: "/haberler" },
  { ad: "Duyurular", yol: "/duyurular" },
  { ad: "Etkinlikler", yol: "/etkinlikler" },
  { ad: "Başarılar", yol: "/basarilar" },
  { ad: "Kadro", yol: "/kadro" },
  { ad: "İletişim", yol: "/iletisim" },
] as const;

/** Başvuru formlarında seçilebilen sınıflar. */
export const BASVURU_SINIFLARI = ["8. sınıf", "9. sınıf", "10. sınıf"] as const;

/** Ana sayfa istatistik satırı. Gerçek sayılar okuldan gelecek. */
export const ISTATISTIKLER: { deger: string; etiket: string; yerTutucu?: boolean }[] = [
  { deger: "—", etiket: "Öğrenci sayısı (eklenecek)", yerTutucu: true },
  { deger: "—", etiket: "Yarışma derecesi (eklenecek)", yerTutucu: true },
  { deger: "—", etiket: "Atölye ve laboratuvar (eklenecek)", yerTutucu: true },
];

/** Hero altındaki kayan şerit: okulun eğitim alanları (mevcut sitenin "Hakkımızda" sayfasından). */
export const ALANLAR = ["Robotik Kodlama", "Yazılım Geliştirme", "Yapay Zekâ Uygulamaları", "Elektrik-Elektronik", "İnovasyon Atölyeleri", "Kariyer Günleri"];

/** Katılınan yarışmalar / kurumlar şeridi. Boşsa bölüm gösterilmez. */
export const KURUMLAR: string[] = [];

/** Veli / öğrenci görüşleri. Yalnızca gerçek görüşler eklenir; boşsa bölüm gösterilmez. */
export const GORUSLER: { metin: string; ad: string; rol: string }[] = [];

/** Okulun öne çıkan yönleri (mevcut sitenin "Hakkımızda" sayfasındaki bilgilerden). */
export const OZELLIKLER: { etiket: string; cizim: "atolye" | "model" | "kariyer" | "rehberlik"; baslik: string; metin: string }[] = [
  {
    etiket: "atölye",
    cizim: "atolye",
    baslik: "Uygulamalı eğitim",
    metin: "Robotik kodlama, yazılım geliştirme, yapay zekâ uygulamaları ve elektrik-elektronik atölyeleri.",
  },
  {
    etiket: "model",
    cizim: "model",
    baslik: "Maarif Modeli",
    metin: "Türkiye Yüzyılı Maarif Modeli'nin değer, beceri ve yetkinlik temelli yaklaşımı.",
  },
  {
    etiket: "kariyer",
    cizim: "kariyer",
    baslik: "Kariyer Günleri",
    metin: "Akademisyen, mühendis, girişimci ve sektör temsilcileriyle buluşmalar.",
  },
  {
    etiket: "rehberlik",
    cizim: "rehberlik",
    baslik: "Bireysel takip",
    metin: "Her öğrenci için rehberlik ve bireysel gelişim takibi.",
  },
];

/**
 * Sık sorulan sorular. Yanıtlar mevcut sitedeki bilgilere dayanır;
 * yayına almadan önce okul tarafından teyit edilmelidir.
 */
export const SSS = [
  {
    soru: "Okula kabul nasıl yapılıyor?",
    yanit:
      "Kabulde taban ya da tavan puan uygulanmaz. LGS puanı dikkate alınır; kabul, veli ve öğrenciyle yapılan görüşme sonucunda belirlenir.",
  },
  {
    soru: "Servis hizmeti var mı?",
    yanit: "Evet, okulumuzun servis hizmeti bulunmaktadır. Güzergâhlar için okulla iletişime geçebilirsiniz.",
  },
  {
    soru: "Bursluluk sınavına nasıl başvurabilirim?",
    yanit:
      "Bu sitedeki Bursluluk Sınavı formunu doldurmanız yeterlidir. Başvurunuz bize ulaştıktan sonra sınav tarihi ve yeri için sizi ararız.",
  },
  {
    soru: "Erken kayıt kimler için?",
    yanit: "Erken kayıt başvurusu 8, 9 ve 10. sınıf öğrencileri için açıktır. Formu doldurduktan sonra sizinle iletişime geçeriz.",
  },
];
