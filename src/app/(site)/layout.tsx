import { Animasyonlar } from "@/components/Animasyonlar";
import { AltBilgi } from "@/components/AltBilgi";
import { UstMenu } from "@/components/UstMenu";

export default function SiteDuzeni({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1440px] px-2 pb-2 sm:px-3 sm:pb-3">
      <a href="#icerik" className="dugme dugme-koyu sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]">
        İçeriğe geç
      </a>
      <UstMenu />
      <main id="icerik" className="mt-2 space-y-2 sm:mt-3 sm:space-y-3">
        {children}
      </main>
      <AltBilgi />
      <Animasyonlar />
    </div>
  );
}
