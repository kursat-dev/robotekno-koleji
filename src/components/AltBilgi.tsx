import Link from "next/link";
import { MENU, SITE } from "@/lib/site";
import { Marka } from "./Marka";
import { Simge } from "./Simge";

export function AltBilgi() {
  return (
    <footer className="mt-2 overflow-hidden rounded-panel bg-white sm:mt-3">
      <div className="grid gap-10 px-5 pt-12 pb-10 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:pt-16">
        <div>
          <Marka />
          <p className="mt-4 max-w-xs text-[15px] leading-[1.55] text-ikincil">{SITE.ad}</p>
          <div className="mt-5 flex gap-2">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="dugme dugme-cizgi !min-h-10 !px-4 !text-[13.5px]">
              Instagram
            </a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="dugme dugme-cizgi !min-h-10 !px-4 !text-[13.5px]">
              Facebook
            </a>
          </div>
        </div>
        <nav aria-label="Alt menü">
          <p className="etiket">Site</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {MENU.slice(1).map((m) => (
              <li key={m.yol}>
                <Link href={m.yol} className="text-ikincil hover:text-murekkep">
                  {m.ad}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="etiket">Kayıt</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            <li>
              <Link href="/erken-kayit" className="text-ikincil hover:text-murekkep">
                Erken Kayıt
              </Link>
            </li>
            <li>
              <Link href="/bursluluk-sinavi" className="text-ikincil hover:text-murekkep">
                Bursluluk Sınavı
              </Link>
            </li>
            <li>
              <Link href="/kvkk" className="text-ikincil hover:text-murekkep">
                KVKK Aydınlatma Metni
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="etiket">İletişim</p>
          <ul className="mt-4 space-y-3 text-[15px] text-ikincil">
            <li className="flex gap-2.5">
              <Simge ad="konum" className="mt-0.5 shrink-0 text-murekkep" />
              <span>{SITE.adres}</span>
            </li>
            <li>
              <a href={`tel:${SITE.telefonBaglanti}`} className="flex gap-2.5 hover:text-murekkep">
                <Simge ad="telefon" className="mt-0.5 shrink-0 text-murekkep" />
                {SITE.telefon}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.eposta}`} className="flex gap-2.5 break-all hover:text-murekkep">
                <Simge ad="eposta" className="mt-0.5 shrink-0 text-murekkep" />
                {SITE.eposta}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-cizgi px-5 py-5 text-[13px] text-soluk sm:px-10">
        <span>
          © {new Date().getFullYear()} {SITE.ad}
        </span>
        <Link href="/kvkk" className="hover:text-murekkep">
          Kişisel verilerin korunması
        </Link>
      </div>
      <div aria-hidden="true" className="pointer-events-none -mb-[0.24em] select-none px-3 text-center font-serif text-[23vw] leading-[0.8] tracking-[-0.04em] text-murekkep xl:text-[340px]">
        robotekno
      </div>
    </footer>
  );
}
