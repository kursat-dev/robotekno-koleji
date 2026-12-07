"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function PanelMenu({ ogeler }: { ogeler: { ad: string; yol: string; rozet?: number }[] }) {
  const yol = usePathname();
  return (
    <nav aria-label="Yönetim menüsü" className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:overflow-visible">
      {ogeler.map((o) => {
        const etkin = o.yol === "/kurumyetkilipaneli" ? yol === o.yol : yol.startsWith(o.yol);
        return (
          <Link
            key={o.yol}
            href={o.yol}
            aria-current={etkin ? "page" : undefined}
            className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-[15px] font-medium whitespace-nowrap transition-colors ${
              etkin ? "bg-murekkep text-white" : "text-ikincil hover:bg-yumusak hover:text-murekkep"
            }`}
          >
            {o.ad}
            {o.rozet ? <span className="rounded-full bg-vurgu px-2 py-0.5 text-[12px] text-white">{o.rozet}</span> : null}
          </Link>
        );
      })}
    </nav>
  );
}
