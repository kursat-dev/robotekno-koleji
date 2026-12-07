ALTER TABLE "basvurular" ADD COLUMN "tc_kimlik" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "basvurular" ADD COLUMN "ogrenci_telefon" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "basvurular" ADD COLUMN "sinav_oturumu" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "basvurular" ADD COLUMN "ileti_izni_zamani" timestamp with time zone;