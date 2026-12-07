import Link from "next/link";
import { MENU, SITE } from "@/lib/site";
import { Marka } from "./Marka";
import { Simge } from "./Simge";

const baglanti = "text-ikincil transition-colors hover:text-vurgu";

export function AltBilgi() {
  return (
    <footer className="mt-2 rounded-panel bg-white px-5 pt-12 pb-7 sm:mt-3 sm:px-10 sm:pt-16">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <Marka />
          <p className="mt-4 max-w-[230px] text-[15px] leading-[1.5] text-ikincil">Üreten, düşünen ve geliştiren nesiller için.</p>
          <p className="mt-7 text-[15px] font-medium">Bizi izleyin</p>
          <div className="mt-3 flex gap-2">
            {[
              { ad: "Instagram", yol: SITE.instagram },
              { ad: "Facebook", yol: SITE.facebook },
              { ad: "WhatsApp", yol: SITE.whatsapp },
            ].map((s) => (
              <a key={s.ad} href={s.yol} target="_blank" rel="noopener noreferrer" className="rounded-full bg-yumusak px-3.5 py-2 text-[13px] font-medium text-ikincil transition-colors hover:bg-murekkep hover:text-white">
                {s.ad}
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Alt menü">
          <p className="text-[16px] font-medium tracking-[-0.03em]">Keşfet</p>
          <ul className="mt-5 space-y-3 text-[15px]">
            {MENU.map((m) => (
              <li key={m.yol}>
                <Link href={m.yol} className={baglanti}>
                  {m.ad}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-[16px] font-medium tracking-[-0.03em]">Kayıt</p>
          <ul className="mt-5 space-y-3 text-[15px]">
            <li>
              <Link href="/erken-kayit" className={baglanti}>
                Erken Kayıt
              </Link>
            </li>
            <li>
              <Link href="/bursluluk-sinavi" className={baglanti}>
                Bursluluk Sınavı
              </Link>
            </li>
            <li>
              <Link href="/#sss" className={baglanti}>
                Sık Sorulanlar
              </Link>
            </li>
            <li>
              <Link href="/kvkk" className={baglanti}>
                KVKK Aydınlatma Metni
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-[16px] font-medium tracking-[-0.03em]">İletişim</p>
          <ul className="mt-5 space-y-3 text-[15px] text-ikincil">
            <li className="flex gap-2.5">
              <Simge ad="konum" className="mt-0.5 shrink-0 text-murekkep" />
              <span>{SITE.adres}</span>
            </li>
            <li>
              <a href={`tel:${SITE.telefonBaglanti}`} className={`flex gap-2.5 ${baglanti}`}>
                <Simge ad="telefon" className="mt-0.5 shrink-0 text-murekkep" />
                {SITE.telefon}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.eposta}`} className={`flex gap-2.5 break-all ${baglanti}`}>
                <Simge ad="eposta" className="mt-0.5 shrink-0 text-murekkep" />
                {SITE.eposta}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-2 border-t border-cizgi pt-6 text-[14px] text-ikincil">
        <span>
          © {new Date().getFullYear()} {SITE.ad}. Tüm hakları saklıdır.
        </span>
        <Link href="/kvkk" className="hover:text-vurgu">
          Kişisel verilerin korunması
        </Link>
      </div>
    </footer>
  );
}
