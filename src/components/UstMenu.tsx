"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MENU } from "@/lib/site";
import { Marka } from "./Marka";
import { Simge } from "./Simge";

/** Lerova'daki gibi üç ayrı beyaz sekme: marka, menü, kayıt düğmesi. */
export function UstMenu() {
  const yol = usePathname();
  const [acik, setAcik] = useState(false);
  const [sonYol, setSonYol] = useState(yol);
  if (sonYol !== yol) {
    setSonYol(yol);
    setAcik(false);
  }

  useEffect(() => {
    document.body.style.overflow = acik ? "hidden" : "";
    const tus = (e: KeyboardEvent) => e.key === "Escape" && setAcik(false);
    window.addEventListener("keydown", tus);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tus);
    };
  }, [acik]);

  const etkin = (y: string) => (y === "/" ? yol === "/" : yol === y || yol.startsWith(`${y}/`));
  const sekme = "rounded-[20px] bg-white/95 shadow-kart backdrop-blur-md";

  return (
    <header className="sticky top-2 z-50 sm:top-3">
      <div className="flex items-center justify-between gap-2">
        <div className={`${sekme} flex h-[52px] items-center px-4 sm:px-5`}>
          <Marka />
        </div>
        <nav aria-label="Ana menü" className={`${sekme} hidden h-[52px] items-center gap-0.5 px-1.5 lg:flex`}>
          {MENU.map((m) => (
            <Link
              key={m.yol}
              href={m.yol}
              aria-current={etkin(m.yol) ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors ${etkin(m.yol) ? "bg-cerceve text-murekkep" : "text-ikincil hover:text-murekkep"}`}
            >
              {m.ad}
            </Link>
          ))}
        </nav>
        <div className={`${sekme} flex h-[52px] items-center gap-1.5 px-1.5`}>
          <Link href="/bursluluk-sinavi" className="dugme dugme-cizgi hidden !min-h-10 xl:inline-flex">
            Bursluluk Sınavı
          </Link>
          <Link href="/erken-kayit" className="dugme dugme-vurgu hidden !min-h-10 sm:inline-flex">
            Erken Kayıt
          </Link>
          <button type="button" className="dugme dugme-koyu !min-h-10 lg:hidden" aria-expanded={acik} aria-controls="mobil-menu" onClick={() => setAcik((a) => !a)}>
            {acik ? "Kapat" : "Menü"}
            <Simge ad="arti" boyut={16} className={`transition-transform duration-300 ${acik ? "rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {acik && (
        <div id="mobil-menu" className="giris absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-[22px] bg-white p-3 shadow-yuksek [animation-duration:.45s] lg:hidden">
          <nav aria-label="Mobil menü" className="flex flex-col">
            {MENU.map((m, i) => (
              <Link
                key={m.yol}
                href={m.yol}
                aria-current={etkin(m.yol) ? "page" : undefined}
                className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-[19px] font-medium tracking-[-0.035em] ${etkin(m.yol) ? "bg-yumusak" : ""}`}
              >
                {m.ad}
                <span className="text-[12px] text-soluk">{`{ ${String(i + 1).padStart(2, "0")} }`}</span>
              </Link>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-cizgi pt-3">
            <Link href="/erken-kayit" className="dugme dugme-vurgu">
              Erken Kayıt
            </Link>
            <Link href="/bursluluk-sinavi" className="dugme dugme-cizgi">
              Bursluluk Sınavı
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
