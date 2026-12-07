"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** [data-belir] taşıyan öğeler görüş alanına girince .gorundu sınıfını ekler (CSS geçişleri globals.css içinde). */
export function Animasyonlar() {
  const yol = usePathname();
  useEffect(() => {
    const gozcu = new IntersectionObserver(
      (kayitlar) => {
        for (const k of kayitlar) {
          if (k.isIntersecting) {
            k.target.classList.add("gorundu");
            gozcu.unobserve(k.target);
          }
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 },
    );
    document.querySelectorAll("[data-belir]:not(.gorundu)").forEach((oge) => gozcu.observe(oge));
    return () => gozcu.disconnect();
  }, [yol]);
  return null;
}
