import Link from "next/link";
import { AcikKart, BolumBasligi, Bolum, BosDurum, DuyuruSatiri, KadroKarti, KoyuKart } from "@/components/Parcalar";
import { Simge } from "@/components/Simge";
import { GORUSLER, ISTATISTIKLER, KURUMLAR, OZELLIKLER, SITE, SSS } from "@/lib/site";
import { etkinlikler, icerikListesi, kadroListesi, oneCikanHaber } from "@/lib/veri";

export default async function AnaSayfa() {
  const [manset, duyurular, etkinlikListesi, basarilar, kadro, haberler] = await Promise.all([
    oneCikanHaber(),
    icerikListesi("duyuru", 5),
    etkinlikler(6),
    icerikListesi("basari", 3),
    kadroListesi(4),
    icerikListesi("haber", 4),
  ]);
  const digerHaberler = haberler.filter((h) => h.id !== manset?.id).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="desen relative overflow-hidden rounded-panel text-white">
        <div aria-hidden="true" className="halkalar absolute inset-0" />
        <div className="relative flex min-h-[calc(100svh-5.5rem)] flex-col px-5 pt-14 pb-5 sm:px-10 sm:pt-20 sm:pb-8 lg:min-h-[760px]">
          <p className="mb-6 flex items-center gap-2 text-[12.5px] font-medium uppercase tracking-[0.02em] text-white/85">
            <Simge ad="yildiz" boyut={14} className="text-vurgu" />
            Akçaabat, Trabzon
          </p>
          <h1 className="text-[62px] leading-[0.9] font-medium tracking-[-0.065em] sm:text-[104px] xl:text-[150px]">
            Gelecek
            <span className="mt-1 block font-serif text-[0.68em] leading-[1] font-normal tracking-[-0.03em] italic sm:mt-2">bu okulda.</span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <Link href="/erken-kayit" className="dugme dugme-acik">
              Erken Kayıt
            </Link>
            <Link href="/bursluluk-sinavi" className="dugme dugme-cam">
              Bursluluk Sınavı
            </Link>
          </div>
          <p className="mt-10 max-w-[400px] text-[16px] leading-[1.5] text-white/85 sm:text-[17px]">
            Robotik kodlama, yazılım, yapay zekâ ve elektrik-elektronik atölyelerinde üreterek öğrenen nesiller yetiştiren özel mesleki ve
            teknik Anadolu lisesi.
          </p>

          <div className="mt-auto grid gap-2 pt-10 lg:grid-cols-[1.25fr_1fr_1fr_1fr] lg:items-end">
            <div className="rounded-kart bg-white p-5 text-murekkep">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-murekkep px-2 py-0.5 text-[11.5px] font-medium text-white">01</span>
                <span className="text-[19px] font-medium tracking-[-0.035em]">Uygulamalı eğitim</span>
              </div>
              <p className="mt-3 text-[14.5px] leading-[1.45] text-ikincil">Modern laboratuvarlar ve inovasyon temelli atölye çalışmaları.</p>
            </div>
            {ISTATISTIKLER.map((s, n) => (
              <div key={s.etiket} className="flex items-center gap-3 rounded-kart bg-white px-5 py-4 text-murekkep">
                <span className="rounded-full bg-murekkep px-2 py-0.5 text-[11.5px] font-medium text-white">{String(n + 2).padStart(2, "0")}</span>
                <span className="text-[22px] font-medium tracking-[-0.04em]">{s.deger}</span>
                <span className={`text-[13.5px] leading-tight ${s.yerTutucu ? "text-soluk italic" : "text-ikincil"}`}>{s.etiket}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Öne çıkan haber + son duyurular */}
      <Bolum id="gundem">
        <BolumBasligi etiket="gündem" baslik="Okulumuzdan son gelişmeler." devam="Öne çıkan haber ve güncel duyurular." />
        <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
          <div>
            {manset ? (
              <KoyuKart i={manset} rozet="Öne çıkan haber" buyuk oncelik sizes="(min-width: 1024px) 60vw, 100vw" />
            ) : (
              <BosDurum>Henüz haber eklenmedi. Yönetim panelinden eklenen ilk haber burada görünecek.</BosDurum>
            )}
          </div>
          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-between border-b border-cizgi pb-4">
              <h3 className="text-[21px] tracking-[-0.04em]">Son duyurular</h3>
              <Link href="/duyurular" className="inline-flex items-center gap-1 text-[14px] font-medium text-ikincil hover:text-murekkep">
                Tümü <Simge ad="ok" boyut={15} />
              </Link>
            </div>
            {duyurular.length > 0 ? (
              <ul className="-mx-2.5 flex flex-col">
                {duyurular.map((d) => (
                  <li key={d.id}>
                    <DuyuruSatiri i={d} />
                  </li>
                ))}
              </ul>
            ) : (
              <BosDurum>Henüz duyuru eklenmedi.</BosDurum>
            )}
          </div>
        </div>
      </Bolum>

      {/* Öne çıkan yönler */}
      <Bolum gri>
        <BolumBasligi etiket="okulumuz" baslik="Öğrenmenin ötesinde." devam="Üreten, düşünen ve geliştiren nesiller için atölye temelli bir lise eğitimi." />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {OZELLIKLER.map((o) => (
            <div key={o.baslik} className="rounded-kart bg-white p-6">
              <p className="etiket">{`{ ${o.etiket} }`}</p>
              <h3 className="mt-10 text-[20px] leading-[1.25] tracking-[-0.035em]">{o.baslik}</h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-ikincil">{o.metin}</p>
            </div>
          ))}
        </div>
        {KURUMLAR.length > 0 && (
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-[19px] font-medium tracking-[-0.03em] text-soluk">
            {KURUMLAR.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        )}
      </Bolum>

      {/* Etkinlikler */}
      <Bolum>
        <BolumBasligi etiket="etkinlikler" baslik="Okulda neler oluyor?" devam="Yaklaşan ve geçmiş etkinlikler." baglanti={{ ad: "Tüm etkinlikler", yol: "/etkinlikler" }} />
        {etkinlikListesi.length > 0 ? (
          <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
            {etkinlikListesi.slice(0, 3).map((e) => (
              <div key={e.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
                <KoyuKart i={e} rozet="Etkinlik" sizes="(min-width: 1024px) 33vw, 82vw" />
              </div>
            ))}
          </div>
        ) : (
          <BosDurum>Henüz etkinlik eklenmedi.</BosDurum>
        )}
      </Bolum>

      {/* Başarılar */}
      <Bolum gri>
        <BolumBasligi etiket="başarılar" baslik="Gurur duyduklarımız." devam="Öğrencilerimizin emeğiyle gelen dereceler ve ödüller." baglanti={{ ad: "Tüm başarılar", yol: "/basarilar" }} />
        {basarilar.length > 0 ? (
          <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {basarilar.map((b) => (
              <AcikKart key={b.id} i={b} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        ) : (
          <BosDurum>Henüz başarı eklenmedi.</BosDurum>
        )}
      </Bolum>

      {/* Kadro */}
      <Bolum>
        <BolumBasligi etiket="kadro" baslik="Okul kadromuz." devam="Deneyimini öğrencileriyle paylaşan eğitimciler." baglanti={{ ad: "Tüm kadro", yol: "/kadro" }} />
        {kadro.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
            {kadro.map((k) => (
              <KadroKarti key={k.id} k={k} sizes="(min-width: 1024px) 25vw, 50vw" />
            ))}
          </div>
        ) : (
          <BosDurum>Kadro bilgileri yakında eklenecek.</BosDurum>
        )}
      </Bolum>

      {/* Görüşler: yalnızca gerçek görüş varsa */}
      {GORUSLER.length > 0 && (
        <Bolum gri>
          <BolumBasligi ortali etiket="görüşler" baslik="Velilerimiz ve öğrencilerimiz anlatıyor." />
          <div className="mx-auto grid max-w-5xl gap-3 md:grid-cols-2">
            {GORUSLER.map((g) => (
              <figure key={g.ad} className="rounded-kart bg-white p-7 shadow-kart">
                <blockquote className="text-[21px] leading-[1.28] tracking-[-0.04em]">“{g.metin}”</blockquote>
                <figcaption className="mt-6 border-t border-cizgi pt-4 text-[14.5px]">
                  <span className="font-medium">{g.ad}</span>
                  <span className="block text-[13.5px] text-soluk">{g.rol}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Bolum>
      )}

      {/* Diğer haberler */}
      {digerHaberler.length > 0 && (
        <Bolum>
          <BolumBasligi etiket="haberler" baslik="Diğer haberler." devam="Okul yaşamından kareler ve gelişmeler." baglanti={{ ad: "Tüm haberler", yol: "/haberler" }} />
          <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {digerHaberler.map((h) => (
              <AcikKart key={h.id} i={h} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </Bolum>
      )}

      {/* SSS */}
      <Bolum gri={digerHaberler.length > 0}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <p className="etiket mb-4">{`{ sık sorulanlar }`}</p>
            <h2 className="text-[28px] leading-[1.16] tracking-[-0.05em] sm:text-[38px]">Kayıt ve burs hakkında merak edilenler.</h2>
            <p className="mt-4 max-w-sm text-[15.5px] leading-[1.55] text-ikincil">
              Aradığınız yanıtı bulamadıysanız bizi arayın ya da WhatsApp’tan yazın.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={`tel:${SITE.telefonBaglanti}`} className="dugme dugme-koyu">
                <Simge ad="telefon" boyut={16} /> {SITE.telefon}
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="dugme dugme-cizgi">
                WhatsApp
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {SSS.map((s) => (
              <details key={s.soru} className="group rounded-kart border border-cizgi bg-white px-5 open:shadow-kart">
                <summary className="flex min-h-[64px] items-center justify-between gap-4 py-4 text-[17px] font-medium tracking-[-0.03em]">
                  {s.soru}
                  <Simge ad="arti" className="shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-5 text-[15.5px] leading-[1.55] text-ikincil">{s.yanit}</p>
              </details>
            ))}
          </div>
        </div>
      </Bolum>

      {/* Çağrı */}
      <section className="relative overflow-hidden rounded-panel bg-gradient-to-b from-[#f5f6f9] via-[#d3d6e0] to-[#8a90a5] px-4 py-16 sm:py-24">
        <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[26px] border-murekkep sm:size-[720px] sm:border-[34px]" />
        <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 sm:size-[1100px]" />
        <div className="relative mx-auto max-w-md rounded-[22px] bg-white p-7 text-center shadow-yuksek sm:p-9">
          <p className="etiket flex items-center justify-center gap-2">
            <Simge ad="yildiz" boyut={13} className="text-vurgu" /> Kayıt dönemi
          </p>
          <h2 className="mt-4 text-[28px] leading-[1.12] tracking-[-0.05em] sm:text-[34px]">Geleceğe ilk adımı birlikte atalım.</h2>
          <p className="mt-3 text-[15px] leading-[1.55] text-ikincil">Formu doldurun, sizi arayıp bilgi verelim.</p>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <Link href="/erken-kayit" className="dugme dugme-koyu">
              Erken Kayıt
            </Link>
            <Link href="/bursluluk-sinavi" className="dugme dugme-cizgi">
              Bursluluk Sınavı
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
