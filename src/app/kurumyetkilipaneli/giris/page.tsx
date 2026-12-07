import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Marka } from "@/components/Marka";
import { GirisFormu } from "@/components/yonetim/Formlar";
import { yonetici } from "@/lib/oturum";

export const metadata: Metadata = { title: "Yönetim Girişi", robots: { index: false, follow: false } };

export default async function GirisSayfasi() {
  if (await yonetici()) redirect("/kurumyetkilipaneli");
  return (
    <div className="grid min-h-dvh place-items-center p-4">
      <div className="w-full max-w-[400px] rounded-panel bg-white p-7 shadow-kart sm:p-9">
        <Marka />
        <h1 className="mt-8 text-[28px] tracking-[-0.05em]">Yönetim paneli</h1>
        <p className="mt-1.5 mb-6 text-[15px] text-ikincil">Devam etmek için giriş yapın.</p>
        <GirisFormu />
      </div>
    </div>
  );
}
