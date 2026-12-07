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

/** Bursluluk sınavı için son başvuru tarihi. Boş bırakılırsa sitede gösterilmez. */
export const BURSLULUK_SON_BASVURU = "10 Ocak 2027";

/**
 * Bursluluk sınavı oturumları. Boş bırakılırsa formda oturum sorulmaz.
 */
export const SINAV_OTURUMLARI: string[] = ["10 Ocak 2027, saat 10.00"];

/** Kişisel verilerde veri sorumlusu olan şirketin unvanı (okulun kendi onay metninden). */
export const VERI_SORUMLUSU = "Ünallar Özel Eğitim Hizmetleri Ticaret Limited Şirketi";

/** Erken kayıt formunda seçilebilen sınıflar. */
export const BASVURU_SINIFLARI = ["8. sınıf", "9. sınıf", "10. sınıf"] as const;

/** Bursluluk sınavına başvurabilen sınıflar. */
export const BURSLULUK_SINIFLARI: readonly string[] = ["8. sınıf", "9. sınıf"];

/**
 * Ana sayfa hero'sundaki sayılar (ör. { deger: "450+", etiket: "Öğrenci" }).
 * Gerçek sayılar gelene kadar boş; boşken hero'da okulun öne çıkan yönleri gösterilir.
 */
export const ISTATISTIKLER: { deger: string; etiket: string }[] = [];

/** Hero altındaki kayan şerit: okulun eğitim alanları (mevcut sitenin "Hakkımızda" sayfasından). */
export const ALANLAR = ["Robotik Kodlama", "Yazılım Geliştirme", "Yapay Zekâ Uygulamaları", "Elektrik-Elektronik", "İnovasyon Atölyeleri", "Kariyer Günleri"];

/**
 * Ana sayfadaki "programlar" şeridi (başlıklar okulun mevcut sitesinden).
 * `gorsel` kartın zeminindeki fotoğraftır (public/marka/program/). Şimdilik Lerova şablonunun
 * temsilî görselleri kullanılıyor; okulun kendi fotoğrafları gelince aynı adla değiştirilir.
 */
export const PROGRAMLAR: { baslik: string; simge: "ampul" | "dil" | "bilim" | "canta" | "oyun" | "deney"; gorsel?: string }[] = [
  { baslik: "Girişimcilik ve Proje Eğitimi", simge: "ampul", gorsel: "/marka/program/girisimcilik.jpg" },
  { baslik: "Etkili Yabancı Dil", simge: "dil", gorsel: "/marka/program/yabanci-dil.jpg" },
  { baslik: "Bilimsel Projeler", simge: "bilim", gorsel: "/marka/program/bilimsel-projeler.jpg" },
  { baslik: "İş Dünyası Birliği", simge: "canta", gorsel: "/marka/program/is-dunyasi.jpg" },
  { baslik: "Zekâ ve Akıl Oyunları", simge: "oyun", gorsel: "/marka/program/akil-oyunlari.jpg" },
  { baslik: "Laboratuvar Uygulamaları", simge: "deney", gorsel: "/marka/program/laboratuvar.jpg" },
];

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

/** Sık sorulan sorular. İlk dört soru okulun mevcut sitesindeki metinlerdir (yalnızca yazım düzeltildi). */
export const SSS = [
  {
    soru: "Okula alım şartları nelerdir?",
    yanit:
      "Okulumuzda devlet liseleri gibi tavan puan ve taban puan sistemi yoktur. LGS puanı tabii ki önemli; ancak öğrenci sınav stresiyle yapamamış ya da yüksek puanlı devlet liselerine girememiş olabilir. Alım, okul yönetiminin veli ve öğrenciyle birlikte gerçekleştireceği sözlü mülakatla yapılır.",
  },
  {
    soru: "Okula hangi öğrenci profillerini alacaksınız?",
    yanit:
      "Okulumuza diğer okullardan farklı olarak teknolojiyi seven, bu alanlarda meraklı, hem akademik hem de teknolojik bilgiye eğilimi olan, öğrenmeyi seven ve öğrendiğini teknolojiyi kullanarak üretmeyi arzulayan nitelikli öğrenciler alınacaktır.",
  },
  {
    soru: "Servis imkânınız var mı?",
    yanit:
      "Evet, var. Evden okula, okuldan eve hizmetiyle anlaşmış olduğumuz turizm firmamız güvenilir ve dürüsttür. Öğrencinin güvende olması esas gayemizdir.",
  },
  {
    soru: "Kontenjanınız kaçtır?",
    yanit: "İlk sene kontenjanımız 300 kişiliktir. Genel kontenjanımız 700 ile 800 kişi aralığındadır.",
  },
  {
    soru: "Bursluluk sınavına nasıl başvurabilirim?",
    yanit:
      "8 ve 9. sınıf öğrencileri bu sitedeki Bursluluk Sınavı formunu doldurarak başvurabilir. Sınav 10 Ocak 2027 günü saat 10.00’da yapılacaktır. Başvurunuz bize ulaştıktan sonra bilgi vermek için sizi ararız.",
  },
  {
    soru: "Erken kayıt kimler için?",
    yanit: "Erken kayıt başvurusu 8, 9 ve 10. sınıf öğrencileri için açıktır. Formu doldurduktan sonra sizinle iletişime geçeriz.",
  },
];
