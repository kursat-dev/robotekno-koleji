import Link from "next/link";

export default function Bulunamadi() {
  return (
    <div className="grid min-h-dvh place-items-center p-4">
      <div className="w-full max-w-md rounded-panel bg-white p-10 text-center shadow-kart">
        <p className="font-serif text-[88px] leading-none italic">404</p>
        <h1 className="mt-4 text-[26px] tracking-[-0.045em]">Aradığınız sayfa bulunamadı.</h1>
        <p className="mt-2 text-[15px] text-ikincil">Bağlantı değişmiş ya da sayfa kaldırılmış olabilir.</p>
        <Link href="/" className="dugme dugme-koyu mt-7">
          Ana sayfaya dön
        </Link>
      </div>
    </div>
  );
}
