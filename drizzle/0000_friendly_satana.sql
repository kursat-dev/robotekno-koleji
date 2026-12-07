CREATE TABLE "basvurular" (
	"id" serial PRIMARY KEY NOT NULL,
	"tur" text NOT NULL,
	"ogrenci_ad" text NOT NULL,
	"sinif" text NOT NULL,
	"mevcut_okul" text DEFAULT '' NOT NULL,
	"veli_ad" text NOT NULL,
	"veli_telefon" text NOT NULL,
	"veli_eposta" text DEFAULT '' NOT NULL,
	"mesaj" text DEFAULT '' NOT NULL,
	"kvkk_onay_zamani" timestamp with time zone NOT NULL,
	"durum" text DEFAULT 'yeni' NOT NULL,
	"olusturma" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hiz_sinirlari" (
	"anahtar" text PRIMARY KEY NOT NULL,
	"sayac" integer DEFAULT 0 NOT NULL,
	"sifirlanma" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "icerikler" (
	"id" serial PRIMARY KEY NOT NULL,
	"tur" text NOT NULL,
	"baslik" text NOT NULL,
	"slug" text NOT NULL,
	"ozet" text DEFAULT '' NOT NULL,
	"icerik" text DEFAULT '' NOT NULL,
	"gorsel" text,
	"yer" text,
	"tarih" timestamp with time zone DEFAULT now() NOT NULL,
	"one_cikan" boolean DEFAULT false NOT NULL,
	"yayinda" boolean DEFAULT true NOT NULL,
	"olusturma" timestamp with time zone DEFAULT now() NOT NULL,
	"guncelleme" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "kadro" (
	"id" serial PRIMARY KEY NOT NULL,
	"ad" text NOT NULL,
	"unvan" text DEFAULT '' NOT NULL,
	"hakkinda" text DEFAULT '' NOT NULL,
	"gorsel" text,
	"sira" integer DEFAULT 0 NOT NULL,
	"yayinda" boolean DEFAULT true NOT NULL,
	"olusturma" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "oturumlar" (
	"id" text PRIMARY KEY NOT NULL,
	"yonetici_id" integer NOT NULL,
	"son_kullanma" timestamp with time zone NOT NULL,
	"olusturma" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "yoneticiler" (
	"id" serial PRIMARY KEY NOT NULL,
	"eposta" text NOT NULL,
	"ad" text DEFAULT '' NOT NULL,
	"sifre_hash" text NOT NULL,
	"iki_adim_etkin" boolean DEFAULT false NOT NULL,
	"iki_adim_gizli" text,
	"olusturma" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "yoneticiler_eposta_unique" UNIQUE("eposta")
);
--> statement-breakpoint
ALTER TABLE "oturumlar" ADD CONSTRAINT "oturumlar_yonetici_id_yoneticiler_id_fk" FOREIGN KEY ("yonetici_id") REFERENCES "public"."yoneticiler"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "basvurular_liste" ON "basvurular" USING btree ("tur","olusturma");--> statement-breakpoint
CREATE UNIQUE INDEX "icerikler_tur_slug" ON "icerikler" USING btree ("tur","slug");--> statement-breakpoint
CREATE INDEX "icerikler_liste" ON "icerikler" USING btree ("tur","yayinda","tarih");