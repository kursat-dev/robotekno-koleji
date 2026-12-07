const TZ = "Europe/Istanbul";

export function tarihYaz(t: Date, saatli = false): string {
  return new Intl.DateTimeFormat("tr-TR", {
    timeZone: TZ,
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(saatli ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(t);
}

export function kisaTarih(t: Date): { gun: string; ay: string } {
  const p = new Intl.DateTimeFormat("tr-TR", { timeZone: TZ, day: "2-digit", month: "short" }).formatToParts(t);
  return { gun: p.find((x) => x.type === "day")!.value, ay: p.find((x) => x.type === "month")!.value };
}

/** <input type="datetime-local"> için İstanbul saatine göre değer. */
export function girdiTarihi(t: Date): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(t)
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** datetime-local değerini İstanbul saati (UTC+3) kabul ederek Date'e çevirir. */
export function girdidenTarih(s: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)) return null;
  const t = new Date(`${s}:00+03:00`);
  return Number.isNaN(t.getTime()) ? null : t;
}

const HARF: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };

export function slugYap(metin: string): string {
  const s = metin
    .toLocaleLowerCase("tr-TR")
    .replace(/[çğıöşüâîû]/g, (h) => HARF[h])
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
  return s || "icerik";
}

export function paragraflar(metin: string): string[] {
  return metin
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
