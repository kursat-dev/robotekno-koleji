import Link from "next/link";
import { Cizim } from "@/components/Cizimler";
import { AcikKart, Bolum, Gorsel, BolumBasligi, BosDurum, DuyuruSatiri, KadroKarti, KoyuKart, Sozcukler, UstEtiket, gecikme } from "@/components/Parcalar";
import { Simge } from "@/components/Simge";
import { ALANLAR, GORUSLER, ISTATISTIKLER, KURUMLAR, OZELLIKLER, PROGRAMLAR, SITE, SSS } from "@/lib/site";
import { etkinlikler, icerikListesi, kadroListesi, oneCikanHaber } from "@/lib/veri";

const KART3 = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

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
  const serit = KURUMLAR.length > 0 ? KURUMLAR : ALANLAR;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="desen relative overflow-hidden rounded-panel text-white">
        <div aria-hidden="true" className="halkalar absolute inset-0" />
        <div className="relative flex min-h-[calc(100svh-5.5rem)] flex-col px-5 pt-16 pb-5 sm:px-10 sm:pt-24 sm:pb-8 lg:min-h-[780px]">
          <UstEtiket acik className="giris mb-6">
            Akçaabat, Trabzon
          </UstEtiket>
          <h1 className="text-[64px] leading-[0.9] font-medium tracking-[-0.065em] sm:text-[104px] xl:text-[150px]">
            <span className="maske">
              <span style={gecikme(1)}>Gelecek</span>
            </span>
            <span className="maske mt-1 font-serif text-[0.68em] leading-[1.05] font-normal tracking-[-0.03em] italic sm:mt-2">
              <span style={gecikme(3)}>
                bu <span className="text-vurgu">okulda.</span>
              </span>
            </span>
          </h1>
          <div className="giris mt-8 flex flex-wrap gap-2.5" style={gecikme(6)}>
            <Link href="/erken-kayit" className="dugme dugme-acik">
              Erken Kayıt
            </Link>
            <Link href="/bursluluk-sinavi" className="dugme dugme-cam">
              Bursluluk Sınavı
            </Link>
          </div>
          <p className="giris mt-10 max-w-[400px] text-[16px] leading-[1.5] text-white/85 sm:text-[17px]" style={gecikme(7)}>
            Robotik kodlama, yazılım, yapay zekâ ve elektrik-elektronik atölyelerinde üreterek öğrenen nesiller yetiştiren özel mesleki ve
            teknik Anadolu lisesi.
          </p>

          <div className="mt-auto grid gap-2 pt-10 lg:grid-cols-[1.25fr_1fr_1fr_1fr] lg:items-end">
            <div className="giris rounded-kart bg-white p-5 text-murekkep" style={gecikme(8)}>
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-murekkep px-2 py-0.5 text-[11.5px] font-medium text-white">01</span>
                <span className="text-[19px] font-medium tracking-[-0.035em]">Uygulamalı eğitim</span>
                <span className="nabiz ml-auto size-2 rounded-full bg-vurgu" />
              </div>
              <p className="mt-3 text-[14.5px] leading-[1.45] text-ikincil">Modern laboratuvarlar ve inovasyon temelli atölye çalışmaları.</p>
            </div>
            {ISTATISTIKLER.length > 0
              ? ISTATISTIKLER.slice(0, 3).map((s, n) => (
                  <div key={s.etiket} className="giris flex items-center gap-3 rounded-kart bg-white px-5 py-4 text-murekkep" style={gecikme(9 + n)}>
                    <span className="rounded-full bg-murekkep px-2 py-0.5 text-[11.5px] font-medium text-white">{String(n + 2).padStart(2, "0")}</span>
                    <span className="text-[22px] font-medium tracking-[-0.04em]">{s.deger}</span>
                    <span className="text-[13.5px] leading-tight text-ikincil">{s.etiket}</span>
                  </div>
                ))
              : OZELLIKLER.slice(1, 4).map((o, n) => (
                  <div key={o.baslik} className="giris flex items-center gap-3 rounded-kart bg-white px-5 py-4 text-murekkep" style={gecikme(9 + n)}>
                    <span className="rounded-full bg-murekkep px-2 py-0.5 text-[11.5px] font-medium text-white">{String(n + 2).padStart(2, "0")}</span>
                    <span className="text-[17px] font-medium tracking-[-0.035em]">{o.baslik}</span>
                    <Simge ad="arti" boyut={16} className="ml-auto text-soluk" />
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* ---------- Kayan şerit ---------- */}
      <section className="overflow-hidden rounded-panel bg-yumusak py-9 sm:py-11" aria-label="Eğitim alanlarımız">
        <p className="px-5 text-center text-[17px] font-medium tracking-[-0.03em]">Geleceğin teknolojilerini üreten bir lise.</p>
        <p className="mt-1 px-5 text-center text-[13.5px] text-soluk">Atölyelerde, laboratuvarlarda ve sahada öğrenme.</p>
        <div className="kenar-solgun mt-7">
          <div className="kayan">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
                {serit.map((a) => (
                  <li key={a} className="flex items-center gap-3 px-7 text-[22px] font-semibold tracking-[-0.04em] whitespace-nowrap text-murekkep/80 sm:text-[26px]">
                    <Simge ad="yildiz" boyut={20} className="text-vurgu" />
                    {a}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Öne çıkan haber + son duyurular ---------- */}
      <Bolum id="gundem">
        <BolumBasligi etiket="Gündem" baslik="Okulumuzdan son gelişmeler." devam="Öne çıkan haber ve güncel duyurular tek bakışta." baglanti={{ ad: "Tüm haberler", yol: "/haberler" }} />
        <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
          <div data-belir>
            {manset ? (
              <KoyuKart i={manset} rozet="Öne çıkan haber" buyuk oncelik sizes="(min-width: 1024px) 60vw, 100vw" />
            ) : (
              <BosDurum>Henüz haber eklenmedi. Panelden eklenen ilk haber burada görünecek.</BosDurum>
            )}
          </div>
          <div className="flex flex-col">
            <div data-belir className="mb-4 flex items-center justify-between border-b border-cizgi pb-4">
              <h3 className="text-[21px] tracking-[-0.04em]">Son duyurular</h3>
              <Link href="/duyurular" className="inline-flex items-center gap-1 text-[14px] font-medium text-ikincil hover:text-vurgu">
                Tümü <Simge ad="ok" boyut={15} />
              </Link>
            </div>
            {duyurular.length > 0 ? (
              <ul className="flex flex-col gap-2">
                {duyurular.map((d, n) => (
                  <li key={d.id} data-belir style={gecikme(n + 1)}>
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

      {/* ---------- Okulun farkı ---------- */}
      <Bolum>
        <BolumBasligi
          duzen="ikiSutun"
          etiket="Robotekno farkı"
          baslik="Öğrenmenin ötesinde. Geleceğe atılan bir adım."
          devam="Atölye temelli eğitim, bireysel takip ve sektörle buluşmalar; hepsi tek bir okulda."
          baglanti={{ ad: "Bize ulaşın", yol: "/iletisim" }}
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {OZELLIKLER.map((o, n) => (
            <div key={o.baslik} data-belir style={gecikme(n)} className={["", "lg:mt-4", "lg:mt-8", "lg:mt-12"][n % 4]}>
              <div className="group kalkan rounded-kart bg-yumusak p-1.5">
                <div className="flex items-center justify-between px-3 pt-2 pb-2.5">
                  <span className="text-[12.5px] text-ikincil">{`{ ${o.etiket} }`}</span>
                  <span className="ok-daire !size-[26px]">
                    <Simge ad="capraz" boyut={13} />
                  </span>
                </div>
                <div className="grid h-[190px] place-items-center rounded-[15px] bg-white transition-transform duration-500 group-hover:scale-[0.98]">
                  <Cizim ad={o.cizim} />
                </div>
                <div className="px-3 pt-5 pb-4">
                  <h3 className="text-[20px] leading-[1.25] tracking-[-0.035em]">{o.baslik}</h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-ikincil">{o.metin}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Bolum>

      {/* ---------- Programlar (Lerova kurs kartları) ---------- */}
      <Bolum className="!px-0">
        <div className="px-5 sm:px-10">
          <BolumBasligi duzen="ortali" etiket="Okulumuzda" baslik="Geleceğe hazırlayan programlar." devam="Derslerin ötesinde, öğrencilerimizi hayata hazırlayan çalışmalar." />
        </div>
        <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:gap-4 sm:px-10">
          {PROGRAMLAR.map((pr, n) => (
            <li key={pr.baslik} data-belir style={gecikme(Math.min(n, 3))} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[31.5%]">
              <div className="group kalkan relative flex aspect-[4/5] min-h-[380px] w-full overflow-hidden rounded-kart bg-gece text-white">
                <Gorsel src={pr.gorsel ?? null} alt="" sizes="(min-width: 1024px) 32vw, 78vw" className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/0 via-[#0a0a0c]/25 to-[#0a0a0c]/85" />
                <span aria-hidden="true" className="absolute top-4 right-6 font-serif text-[88px] leading-none text-white/10 italic">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <div className="relative mt-auto w-full p-6">
                  <span className="grid size-11 place-items-center rounded-full border border-white/35 bg-white/10 backdrop-blur-sm transition-colors duration-300 group-hover:border-vurgu group-hover:bg-vurgu">
                    <Simge ad={pr.simge} boyut={20} />
                  </span>
                  <h3 className="mt-4 text-[26px] leading-[1.12] tracking-[-0.045em] sm:text-[30px]">{pr.baslik}</h3>
                  <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-[13px] text-white/75">
                    <span className="rounded-full bg-white px-3 py-1.5 text-[12.5px] font-medium text-murekkep">Program</span>
                    <span>{`{ ${String(n + 1).padStart(2, "0")} / ${String(PROGRAMLAR.length).padStart(2, "0")} }`}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center" data-belir>
          <Link href="/iletisim" className="dugme dugme-koyu">
            Bilgi alın
          </Link>
        </div>
      </Bolum>

      {/* ---------- Kayıt: üç adım ---------- */}
      <Bolum gri>
        <BolumBasligi duzen="ortali" baslik="Üç basit adım. Yeni bir başlangıç." />
        <div className="grid gap-x-4 gap-y-10 md:grid-cols-3">
          {[
            { ad: "Başvurun", metin: "Erken kayıt ya da bursluluk sınavı formunu birkaç dakikada doldurun.", sahne: "form" },
            { ad: "Görüşelim", metin: "Sizi arayalım; sorularınızı yanıtlayıp görüşme için gün belirleyelim.", sahne: "arama" },
            { ad: "Okulu gezin", metin: "Atölyelerimizi ve dersliklerimizi görün, kayıt koşullarını birlikte konuşalım.", sahne: "ziyaret" },
          ].map((a, n) => (
            <div key={a.ad} data-belir style={gecikme(n)}>
              <div aria-hidden="true" className="grid h-[250px] place-items-center overflow-hidden rounded-kart bg-gradient-to-b from-[#e9eaef] via-[#d9dbe3] to-[#b9bdcb] sm:h-[280px]">
                {a.sahne === "form" && (
                  <div className="w-[210px] rounded-2xl bg-white p-4 shadow-yuksek">
                    <p className="text-[12.5px] font-medium">Başvuru formu</p>
                    <div className="mt-3 flex items-center gap-2 rounded-lg border border-murekkep bg-yumusak px-3 py-2 text-[11.5px]">
                      <span className="size-1.5 rounded-full bg-vurgu" /> Erken kayıt
                    </div>
                    <div className="mt-1.5 rounded-lg border border-cizgi px-3 py-2 text-[11.5px] text-soluk">Bursluluk sınavı</div>
                    <div className="mt-3 rounded-lg bg-murekkep py-2 text-center text-[11.5px] font-medium text-white">Gönder</div>
                  </div>
                )}
                {a.sahne === "arama" && (
                  <div className="flex w-[230px] flex-col gap-2">
                    <div className="rounded-xl bg-white/55 px-3.5 py-2.5 text-[11.5px] text-ikincil">Başvurunuz alındı ✓</div>
                    <div className="flex items-center gap-3 rounded-xl bg-white px-3.5 py-3 shadow-yuksek">
                      <span className="grid size-8 place-items-center rounded-full bg-vurgu text-white">
                        <Simge ad="telefon" boyut={15} />
                      </span>
                      <span>
                        <span className="block text-[12.5px] font-medium">Sizi arıyoruz</span>
                        <span className="block text-[11px] text-soluk">Robotekno Koleji</span>
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/55 px-3.5 py-2.5 text-[11.5px] text-ikincil">Görüşme günü belirlenir</div>
                  </div>
                )}
                {a.sahne === "ziyaret" && (
                  <div className="w-[200px] rounded-2xl bg-white p-3 shadow-yuksek">
                    <div className="flex items-center justify-between px-1 pb-2 text-[12.5px] font-medium">
                      Okul ziyareti <span className="grid size-4 place-items-center rounded-full bg-[#1f9d61] text-white"><Simge ad="tamam" boyut={10} /></span>
                    </div>
                    <div className="desen relative h-[92px] overflow-hidden rounded-xl">
                      <div className="halkalar absolute inset-0" />
                    </div>
                    <div className="mt-2.5 flex items-center gap-2 px-1 text-[11.5px] text-ikincil">
                      <Simge ad="konum" boyut={13} className="text-vurgu" /> Akçaabat, Trabzon
                    </div>
                  </div>
                )}
              </div>
              <p className="mt-5 text-[12.5px] text-ikincil">{`{ adım ${String(n + 1).padStart(2, "0")} }`}</p>
              <h3 className="mt-2 text-[21px] tracking-[-0.035em]">{a.ad}</h3>
              <p className="mt-2 max-w-[300px] text-[15px] leading-[1.55] text-ikincil">{a.metin}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-2.5" data-belir>
          <Link href="/erken-kayit" className="dugme dugme-vurgu">
            Erken Kayıt
          </Link>
          <Link href="/bursluluk-sinavi" className="dugme dugme-cizgi">
            Bursluluk Sınavı
          </Link>
        </div>
      </Bolum>

      {/* ---------- Büyük marka yazısı ---------- */}
      <section className="overflow-hidden rounded-panel bg-white px-5 pt-16 pb-16 sm:px-10 sm:pt-24 sm:pb-24">
        <div className="@container relative mx-auto max-w-[1180px]">
          {/* Yazı boyutu kapsayıcının genişliğine bağlıdır (cqw); böylece her ekranda tam sığar ve ortada kalır. */}
          <p data-belir aria-hidden="true" className="text-center text-[22cqw] leading-[0.9] font-semibold tracking-[-0.075em] whitespace-nowrap text-murekkep select-none">
            robotekno
          </p>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="suzulen absolute top-[52%] left-1/2 -ml-[70px] h-[180px] w-[140px] overflow-hidden rounded-2xl border-4 border-white shadow-yuksek sm:top-[38%] sm:-ml-[105px] sm:h-[270px] sm:w-[210px]" style={{ "--r": "8deg" } as React.CSSProperties}>
              <div className="desen absolute inset-0" />
              <div className="halkalar absolute inset-0" />
              <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-medium text-murekkep">
                <span className="size-2 rounded-full bg-vurgu" /> Gelecek bu okulda
              </span>
            </div>
            <div className="suzulen absolute top-[78%] left-0 hidden w-[200px] rounded-2xl bg-yumusak p-4 shadow-yuksek sm:block" style={{ ...gecikme(1), "--r": "-3deg" } as React.CSSProperties}>
              <p className="text-[11.5px] text-ikincil">{`{ erken kayıt }`}</p>
              <p className="mt-2 text-[15px] leading-tight font-medium tracking-[-0.03em]">8, 9 ve 10. sınıflar için başvurular</p>
              <span className="mt-3 inline-block rounded-full border border-murekkep px-3 py-1 text-[11.5px] font-medium">Başvur</span>
            </div>
            <div className="suzulen absolute top-[70%] right-[4%] hidden sm:block" style={gecikme(2)}>
              <Cizim ad="kep" />
            </div>
          </div>
        </div>
        <div className="mt-28 max-w-[720px] sm:mt-44">
          <UstEtiket className="mb-5">Size göre</UstEtiket>
          <p data-belir="sozcuk" className="text-[26px] leading-[1.18] font-medium tracking-[-0.05em] sm:text-[38px]">
            <Sozcukler koyu="Hedefler. Emek. İlerleme." soluk="Her öğrencinin yolu kendine özgüdür; rehberlik ve bireysel takip ile bu yolda adım adım birlikte yürüyoruz." />
          </p>
        </div>
      </section>

      {/* ---------- Etkinlikler ---------- */}
      <Bolum className="!px-0">
        <div className="px-5 sm:px-10">
          <BolumBasligi etiket="Etkinlikler" baslik="Okulda neler oluyor?" devam="Yaklaşan ve geçmiş etkinliklerimize göz atın." baglanti={{ ad: "Tüm etkinlikler", yol: "/etkinlikler" }} />
        </div>
        {etkinlikListesi.length > 0 ? (
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:px-10 lg:grid lg:grid-cols-3 lg:overflow-visible">
            {etkinlikListesi.slice(0, 3).map((e, n) => (
              <div key={e.id} data-belir style={gecikme(n)} className="w-[84%] shrink-0 snap-center sm:w-[46%] lg:w-auto">
                <KoyuKart i={e} rozet="Etkinlik" sizes="(min-width: 1024px) 33vw, 84vw" />
              </div>
            ))}
          </div>
        ) : (
          <div className="px-5 sm:px-10">
            <BosDurum>Henüz etkinlik eklenmedi.</BosDurum>
          </div>
        )}
      </Bolum>

      {/* ---------- Kadro ---------- */}
      <Bolum>
        <BolumBasligi duzen="ikiSutun" etiket="Kadromuz" baslik="Deneyim, öğretme tutkusuyla buluşuyor." devam="Öğrencilerini yakından tanıyan, alanında deneyimli eğitimciler." baglanti={{ ad: "Tüm kadro", yol: "/kadro" }} />
        {kadro.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {kadro.map((k, n) => (
              <div key={k.id} data-belir style={gecikme(n)}>
                <KadroKarti k={k} sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
            ))}
          </div>
        ) : (
          <BosDurum>Kadro bilgileri yakında eklenecek.</BosDurum>
        )}
      </Bolum>

      {/* ---------- Görüşler: yalnızca gerçek görüş varsa ---------- */}
      {GORUSLER.length > 0 && (
        <Bolum gri>
          <BolumBasligi duzen="ortali" etiket="Görüşler" baslik="Küçük adımlar. Büyük değişimler." />
          <div className="mx-auto grid max-w-5xl gap-3 md:grid-cols-2">
            {GORUSLER.map((g, n) => (
              <figure key={g.ad} data-belir style={gecikme(n)} className="rounded-kart bg-white p-7 shadow-kart">
                <Simge ad="yildiz" boyut={22} className="text-vurgu" />
                <blockquote className="mt-4 text-[22px] leading-[1.25] tracking-[-0.04em]">“{g.metin}”</blockquote>
                <figcaption className="mt-6 border-t border-cizgi pt-4 text-[14.5px]">
                  <span className="font-medium">{g.ad}</span>
                  <span className="block text-[13.5px] text-soluk">{g.rol}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Bolum>
      )}

      {/* ---------- Başarılar ---------- */}
      <Bolum gri>
        <BolumBasligi etiket="Başarılar" baslik="Gurur duyduklarımız." devam="Öğrencilerimizin emeğiyle gelen dereceler ve ödüller." baglanti={{ ad: "Tüm başarılar", yol: "/basarilar" }} />
        {basarilar.length > 0 ? (
          <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {basarilar.map((b, n) => (
              <div key={b.id} data-belir style={gecikme(n)}>
                <AcikKart i={b} sizes={KART3} />
              </div>
            ))}
          </div>
        ) : (
          <BosDurum>Henüz başarı eklenmedi.</BosDurum>
        )}
      </Bolum>

      {/* ---------- Haberler ---------- */}
      {digerHaberler.length > 0 && (
        <Bolum>
          <BolumBasligi etiket="Haberler" baslik="Okul yaşamından kareler." devam="Derslerden, atölyelerden ve gezilerden haberler." baglanti={{ ad: "Tüm haberler", yol: "/haberler" }} />
          <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {digerHaberler.map((h, n) => (
              <div key={h.id} data-belir style={gecikme(n)}>
                <AcikKart i={h} sizes={KART3} />
              </div>
            ))}
          </div>
        </Bolum>
      )}

      {/* ---------- SSS + çağrı + iletişim bandı ---------- */}
      <section id="sss" className="scroll-mt-24 rounded-panel bg-white px-3 pt-16 pb-3 sm:px-7 sm:pt-24 sm:pb-7">
        <div className="px-2 sm:px-3">
          <BolumBasligi duzen="ortali" baslik="Merak ettikleriniz." devam="Kayıt ve burs hakkında sık sorulan sorular." />
        </div>
        <div className="flex flex-col gap-2">
          {SSS.map((s, n) => (
            <details key={s.soru} data-belir style={gecikme(n)} className="group rounded-[18px] bg-yumusak px-5 transition-colors open:bg-cerceve">
              <summary className="flex min-h-[66px] items-center justify-between gap-4 py-4 text-[18px] font-medium tracking-[-0.035em] sm:text-[20px]">
                {s.soru}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white transition-transform duration-300 group-open:rotate-45 group-open:bg-vurgu group-open:text-white">
                  <Simge ad="arti" boyut={16} />
                </span>
              </summary>
              <p className="max-w-3xl pb-6 text-[15.5px] leading-[1.55] text-ikincil">{s.yanit}</p>
            </details>
          ))}
        </div>

        <div data-belir className="relative mt-14 overflow-hidden rounded-kart bg-gradient-to-b from-[#f5f6f9] via-[#d3d6e0] to-[#8a90a5] px-4 py-20 sm:mt-20 sm:py-28">
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[26px] border-murekkep sm:size-[720px] sm:border-[34px]" />
          <div aria-hidden="true" className="donen absolute top-1/2 left-1/2 size-[860px] rounded-full border-[3px] border-dotted border-white/80 sm:size-[1040px]" />
          <div className="relative mx-auto max-w-md rounded-[22px] bg-white p-7 text-center shadow-yuksek sm:p-9">
            <UstEtiket className="justify-center">Kayıt dönemi</UstEtiket>
            <h2 className="mt-4 text-[28px] leading-[1.12] tracking-[-0.05em] sm:text-[34px]">Gelecek kendiliğinden kurulmaz.</h2>
            <p className="mt-3 text-[15px] leading-[1.55] text-ikincil">İlk adımı birlikte atalım: formu doldurun, sizi arayıp bilgi verelim.</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <Link href="/erken-kayit" className="dugme dugme-vurgu">
                Erken Kayıt
              </Link>
              <Link href="/bursluluk-sinavi" className="dugme dugme-cizgi">
                Bursluluk Sınavı
              </Link>
            </div>
          </div>
        </div>

        <div data-belir className="relative mt-3 grid gap-8 overflow-hidden rounded-kart bg-yumusak p-7 sm:p-12 lg:grid-cols-2 lg:items-center">
          <div aria-hidden="true" className="absolute -top-10 -right-10 size-44 rounded-full border-[18px] border-dashed border-cerceve" />
          <div className="relative">
            <h2 className="text-[30px] leading-[1.1] tracking-[-0.05em] sm:text-[40px]">Aklınıza takılan bir şey mi var?</h2>
            <p className="mt-3 max-w-sm text-[16px] leading-[1.5] text-ikincil">Arayın ya da WhatsApp’tan yazın; sorularınızı memnuniyetle yanıtlarız.</p>
          </div>
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2 rounded-[26px] bg-white p-2 shadow-kart">
              <a href={`tel:${SITE.telefonBaglanti}`} className="flex min-h-11 flex-1 items-center gap-2.5 px-4 text-[18px] font-medium tracking-[-0.03em] whitespace-nowrap">
                <Simge ad="telefon" className="text-vurgu" /> {SITE.telefon}
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="dugme dugme-koyu flex-1 sm:flex-none">
                WhatsApp’tan yazın
              </a>
            </div>
            <p className="mt-3 px-2 text-[13.5px] text-soluk">{SITE.calismaSaatleri.map((c) => `${c.gun} ${c.saat}`).join("  ·  ")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
