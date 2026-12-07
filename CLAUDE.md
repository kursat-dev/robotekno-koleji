# Özel Akçaabat Robotekno Koleji — Web Sitesi

Bu dosya projenin kalıcı bağlamıdır. Kürşat ile Türkçe konuş.

## Proje

Özel Akçaabat Robotekno Koleji için yeni kurumsal web sitesi. Mevcut site https://roboteknokoleji.com çok kötü durumda; tamamen yenisi yazılıyor.

Okul müdürünün isteği: **haber sitesi niteliğinde**, günümüz teknolojisine uygun, modern bir tasarım.

## Sitede olması gerekenler

- Etkinlikler
- Başarılar
- Okul kadrosu
- Duyurular
- Haberler (ana sayfada öne çıkan haber + son duyurular listesi)
- Bursluluk sınavı başvuru formu
- Erken kayıt formu (8, 9 ve 10. sınıflar için)
- İletişim adresleri ve konum (harita)
- **Yönetici paneli:** müdür içerikleri kolayca ekleyip silebilmeli, yazıları düzenleyebilmeli, görsel yükleyebilmeli, başvuruları görebilmeli. Teknik bilgisi olmayan biri kullanacak; sade ve Türkçe olmalı.

## Tasarım

Temel: Framer şablonu **Lerova** (https://lerova.framer.website/). Yedekler sırasıyla Blended (https://blended-digital.framer.website/) ve Kendi (https://kendi.framer.media/).

Kürşat şablonun export'unu indirip proje klasörüne (ör. `referans/`) koyacak. Export **görsel referanstır** (renk, tipografi, boşluk, düzen); site temiz kodla yeniden yazılır, export çıktısının üstüne kurulmaz. Export'un lisansı/kullanılabilirliği dosyalar gelince kontrol edilecek.

Lerova bölümlerinin okuldaki karşılığı:

| Lerova bölümü | Robotekno'da |
|---|---|
| Hero + iki buton | Okul tanıtımı + "Erken Kayıt" / "Bursluluk Sınavı" |
| İstatistik satırı | Öğrenci sayısı, dereceler, yarışma başarıları |
| Logo şeridi | Katılınan yarışmalar/kurumlar |
| Kurs kartları | Etkinlikler |
| Eğitmen kartları | Okul kadrosu |
| Öğrenci yorumu | Veli/öğrenci görüşleri (yalnızca gerçek olanlar) |
| Blog kartları | Haberler (büyütülecek) |
| SSS | Kayıt ve burs hakkında sık sorulanlar |
| Bülten kutusu | Duyuru bandı ya da iletişim çağrısı |
| Contact | İletişim + harita |

Lerova'nın haber akışı zayıf. Hero'nun hemen altına Blended'in "Cover Story + Featured Articles" düzeninden uyarlanan bir bölüm eklenecek: **öne çıkan haber + yanında son duyurular listesi**.

Veliler çoğunlukla telefondan girecek; mobil görünüm önceliklidir.

## Teknik yapı

- **Çatı:** Next.js, tek proje. Yönetici paneli `/kurumyetkilipaneli` altında.
- **Barındırma:** Vercel. Alan adı (roboteknokoleji.com) Vercel'e bağlanacak.
- **Kod deposu:** GitHub.
- **Veritabanı:** Postgres, ücretsiz katman (Neon ya da Supabase). Drizzle ORM. Tablolar: `icerikler` (haber, duyuru, etkinlik, başarı tek tabloda; `tur` sütunu ayırır), `kadro`, `basvurular`, `yoneticiler`, `oturumlar`, `hiz_sinirlari`.
- **Görseller:** Vercel Blob ya da Supabase Storage; panelden yüklenir.
- **Başvurular:** Formlar veritabanına yazılır, panelde listelenir. Okul muhtemelen Google Sheets kullanıyor; istenirse oraya da aktarılır (Kürşat okuldan teyit edecek).

## Güvenlik (önemli — müdürün açık isteği)

- Şifreler hash'li saklanır; giriş denemeleri sınırlanır; oturum çerezleri `HttpOnly`, `Secure`, `SameSite`.
- Tüm formlarda sunucu tarafı doğrulama ve bot koruması.
- Dosya yüklemede tip ve boyut kontrolü.
- Güvenlik başlıkları (CSP dahil).
- Gizli anahtarlar yalnızca ortam değişkenlerinde; depoya girmez.
- **2FA:** şimdilik acil değil, ama sonradan eklenebilecek şekilde tasarla. Doğrulama e-postası için aday adres: iletisim@roboteknokoleji.com (sağlayıcı muhtemelen Google Workspace, teyit edilecek).

## KVKK

Başvuru formları öğrenci ve veli kişisel verisi toplar. Formlarda aydınlatma metni bağlantısı ve açık rıza onay kutusu bulunmalı. Metinleri Kürşat okuldan temin edecek; gelene kadar yer tutucu kullan.

## Kurallar

- **İçerik uydurma.** Haber, başarı, kadro ismi, istatistik, veli yorumu gibi gerçek içerik gelmediyse açıkça yer tutucu olduğu belli olan metin koy.
- Site ve panel dili Türkçe.
- Hedef: sitenin hızlıca, eksiksiz bitirilmesi; gereksiz karmaşıklıktan kaçın.

## Kürşat'tan beklenenler

- Lerova export'u (`referans/` klasörüne)
- Okul logosu ve kurumsal renkler
- İçerikler: kadro listesi, birkaç haber/duyuru, başarılar, adres, telefon
- KVKK metinleri
- Google Sheets kullanımı ve e-posta sağlayıcısı teyidi

## Mevcut durum ve komutlar

İlk sürüm yazıldı (Aralık 2026): ziyaretçi sitesi, başvuru formları ve `/kurumyetkilipaneli` paneli yerelde çalışıyor. Henüz yayına alınmadı; Git deposu, Neon, Vercel Blob ve Vercel kurulumu bekliyor.

- `npm run dev` — yerelde çalıştırır. `DATABASE_URL` yoksa gömülü Postgres (PGlite, `.veri/` klasörü) kullanılır; kurulum gerekmez.
- `npm run yonetici -- eposta "Ad Soyad"` — yönetici oluşturur / şifre sıfırlar (yerelde sunucu kapalıyken).
- `npm run ornek` — yalnızca yerelde, "yer tutucu" yazan örnek kayıtlar ekler.
- `npm run db:generate` / `npm run db:migrate` — şema değişince migrasyon üretir / `DATABASE_URL`'e uygular.
- Ortam değişkenleri: `.env.ornek`.

Kararlar:

- Next.js 16: `middleware` yerine `src/proxy.ts`. Kod yazmadan önce `node_modules/next/dist/docs/` okunmalı (bkz. `AGENTS.md`).
- CSP nonce tabanlıdır (`src/proxy.ts`); bu yüzden `cacheComponents` kapalı ve tüm sayfalar istek anında üretilir.
- Sabit metinler (adres, telefon, SSS, istatistikler, sınıf seçenekleri) `src/lib/site.ts` içindedir; `yerTutucu` işaretli olanlar okuldan gelecek.
- Yazı gövdesi düz metindir (paragraflar boş satırla ayrılır); HTML kabul edilmez.
- Görseller: üretimde Vercel Blob, yerelde `public/yuklemeler/`. Tür, dosyanın ilk baytlarından doğrulanır; en çok 4 MB.
- Bot koruması: tuzak alan + imzalı zaman damgası + IP başına hız sınırı. Gerekirse Turnstile eklenebilir.
- `referans/` depoya girmez (`.gitignore`).
- Panel adresi bilerek tahmin edilmesi zor seçildi (`/kurumyetkilipaneli`); sitede hiçbir yerden bağlantı verilmez, `robots.txt` içinde anılmaz. Asıl koruma yine giriştir.
- Renkler: ağırlıklı beyaz; koyu ton lacivert (`murekkep`), vurgu turuncu. Animasyonlar CSS ile yapılır; `[data-belir]` öğelerini `src/components/Animasyonlar.tsx` görünür olunca işaretler.
- Sırlar yalnızca `.env.local` içinde durur; `.env.ornek` depoya giren boş şablondur.
- Vercel Blob deposu **public** olmalı (site görselleri herkese açık).
