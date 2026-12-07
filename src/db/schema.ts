import { boolean, index, integer, pgTable, serial, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

const zaman = (ad: string) => timestamp(ad, { withTimezone: true, mode: "date" });

/** Haber, duyuru, etkinlik ve başarı kayıtları tek tabloda tutulur; `tur` sütunu ayırır. */
export const icerikler = pgTable(
  "icerikler",
  {
    id: serial("id").primaryKey(),
    tur: text("tur").notNull(), // haber | duyuru | etkinlik | basari
    baslik: text("baslik").notNull(),
    slug: text("slug").notNull(),
    ozet: text("ozet").notNull().default(""),
    icerik: text("icerik").notNull().default(""),
    gorsel: text("gorsel"),
    yer: text("yer"), // yalnızca etkinlikler
    tarih: zaman("tarih").notNull().defaultNow(),
    oneCikan: boolean("one_cikan").notNull().default(false),
    yayinda: boolean("yayinda").notNull().default(true),
    olusturma: zaman("olusturma").notNull().defaultNow(),
    guncelleme: zaman("guncelleme").notNull().defaultNow(),
  },
  (t) => [uniqueIndex("icerikler_tur_slug").on(t.tur, t.slug), index("icerikler_liste").on(t.tur, t.yayinda, t.tarih)],
);

export const kadro = pgTable("kadro", {
  id: serial("id").primaryKey(),
  ad: text("ad").notNull(),
  unvan: text("unvan").notNull().default(""),
  hakkinda: text("hakkinda").notNull().default(""),
  gorsel: text("gorsel"),
  sira: integer("sira").notNull().default(0),
  yayinda: boolean("yayinda").notNull().default(true),
  olusturma: zaman("olusturma").notNull().defaultNow(),
});

export const basvurular = pgTable(
  "basvurular",
  {
    id: serial("id").primaryKey(),
    tur: text("tur").notNull(), // bursluluk | erken_kayit
    ogrenciAd: text("ogrenci_ad").notNull(),
    sinif: text("sinif").notNull(),
    mevcutOkul: text("mevcut_okul").notNull().default(""),
    // Yalnızca bursluluk sınavı başvurusunda istenir.
    tcKimlik: text("tc_kimlik").notNull().default(""),
    ogrenciTelefon: text("ogrenci_telefon").notNull().default(""),
    sinavOturumu: text("sinav_oturumu").notNull().default(""),
    veliAd: text("veli_ad").notNull(),
    veliTelefon: text("veli_telefon").notNull(),
    veliEposta: text("veli_eposta").notNull().default(""),
    mesaj: text("mesaj").notNull().default(""),
    kvkkOnayZamani: zaman("kvkk_onay_zamani").notNull(),
    // Ticari elektronik ileti (SMS / e-posta) izni verildiyse zamanı; verilmediyse boş.
    iletiIzniZamani: zaman("ileti_izni_zamani"),
    durum: text("durum").notNull().default("yeni"), // yeni | arandi | tamamlandi
    olusturma: zaman("olusturma").notNull().defaultNow(),
  },
  (t) => [index("basvurular_liste").on(t.tur, t.olusturma)],
);

export const yoneticiler = pgTable("yoneticiler", {
  id: serial("id").primaryKey(),
  eposta: text("eposta").notNull().unique(),
  ad: text("ad").notNull().default(""),
  sifreHash: text("sifre_hash").notNull(),
  // İki adımlı doğrulama için ayrılmış alanlar (henüz kullanılmıyor).
  ikiAdimEtkin: boolean("iki_adim_etkin").notNull().default(false),
  ikiAdimGizli: text("iki_adim_gizli"),
  olusturma: zaman("olusturma").notNull().defaultNow(),
});

export const oturumlar = pgTable("oturumlar", {
  // Çerezdeki rastgele anahtarın SHA-256 özeti; anahtarın kendisi saklanmaz.
  id: text("id").primaryKey(),
  yoneticiId: integer("yonetici_id")
    .notNull()
    .references(() => yoneticiler.id, { onDelete: "cascade" }),
  sonKullanma: zaman("son_kullanma").notNull(),
  olusturma: zaman("olusturma").notNull().defaultNow(),
});

export const hizSinirlari = pgTable("hiz_sinirlari", {
  anahtar: text("anahtar").primaryKey(),
  sayac: integer("sayac").notNull().default(0),
  sifirlanma: zaman("sifirlanma").notNull(),
});

export type Icerik = typeof icerikler.$inferSelect;
export type KadroUyesi = typeof kadro.$inferSelect;
export type Basvuru = typeof basvurular.$inferSelect;
export type Yonetici = typeof yoneticiler.$inferSelect;
