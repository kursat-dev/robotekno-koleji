const YOLLAR = {
  ok: "M5 12h14M13 6l6 6-6 6",
  capraz: "M7 17 17 7M8 7h9v9",
  arti: "M12 5v14M5 12h14",
  kapat: "M6 6l12 12M18 6 6 18",
  takvim: "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z",
  konum: "M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.900 7 11 7 11Zm0-8.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  telefon:
    "M6.500 3h3l1.500 4-2 1.500a12 12 0 0 0 6.500 6.500l1.500-2 4 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4.500 5a2 2 0 0 1 2-2Z",
  eposta: "M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 1 8 6 8-6",
  tamam: "M5 12.500 10 17.500 19 7",
  ampul: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.600.500 1 1.200 1 2.100h5c0-.900.400-1.600 1-2.100A6 6 0 0 0 12 3Z",
  dil: "M4 5h16v11H9l-5 4V5Zm4 4h8M8 12h5",
  bilim: "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3 12c0-2.200 4-4 9-4s9 1.800 9 4-4 4-9 4-9-1.800-9-4ZM12 3c2.200 0 4 4 4 9s-1.800 9-4 9-4-4-4-9 1.800-9 4-9Z",
  canta: "M4 8h16v11H4V8Zm5 0V5h6v3M4 13h16",
  oyun: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm12.500 0v7M13 16.500h7",
  deney: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3M7.500 15h9",
  yildiz: "M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800L12 3Z",
} as const;

export function Simge({ ad, boyut = 18, className }: { ad: keyof typeof YOLLAR; boyut?: number; className?: string }) {
  return (
    <svg
      width={boyut}
      height={boyut}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={YOLLAR[ad]} />
    </svg>
  );
}
