import Link from "next/link";

export function PanelBasligi({ baslik, aciklama, eylem }: { baslik: string; aciklama?: string; eylem?: { ad: string; yol: string } }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[28px] leading-[1.15] tracking-[-0.05em] sm:text-[32px]">{baslik}</h1>
        {aciklama && <p className="mt-1.5 text-[15px] text-ikincil">{aciklama}</p>}
      </div>
      {eylem && (
        <Link href={eylem.yol} className="dugme dugme-koyu">
          + {eylem.ad}
        </Link>
      )}
    </div>
  );
}

export function Bildirim({ p }: { p: { kaydedildi?: string; silindi?: string } }) {
  const metin = p.kaydedildi ? "Kaydedildi." : p.silindi ? "Silindi." : null;
  if (!metin) return null;
  return (
    <p role="status" className="mb-5 rounded-2xl border border-[#abefc6] bg-[#ecfdf3] px-4 py-3 text-[15px] text-[#067647]">
      {metin}
    </p>
  );
}

export function Rozet({ children, ton = "gri" }: { children: React.ReactNode; ton?: "gri" | "yesil" | "turuncu" | "mavi" }) {
  const renk = {
    gri: "bg-yumusak text-ikincil",
    yesil: "bg-[#ecfdf3] text-[#067647]",
    turuncu: "bg-[#fff4f0] text-[#b93815]",
    mavi: "bg-[#eff8ff] text-[#175cd3]",
  }[ton];
  return <span className={`inline-block rounded-full px-2.5 py-1 text-[12.5px] font-medium whitespace-nowrap ${renk}`}>{children}</span>;
}

export function Bos({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-cizgi bg-yumusak/60 px-5 py-12 text-center text-[15px] text-ikincil">{children}</p>;
}
