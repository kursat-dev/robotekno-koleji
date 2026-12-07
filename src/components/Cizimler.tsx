/** Özellik kartlarındaki sade çizimler (Lerova'daki illüstrasyonların karşılığı). Renkler: lacivert, turuncu ve açık tonlar. */
const L = "#0e1c33";
const T = "#ff5a2b";

export function Cizim({ ad }: { ad: "atolye" | "model" | "kariyer" | "rehberlik" | "kep" }) {
  const ortak = { width: 96, height: 96, viewBox: "0 0 96 96", fill: "none", "aria-hidden": true } as const;
  if (ad === "atolye")
    return (
      <svg {...ortak}>
        <rect x="24" y="26" width="48" height="44" rx="10" fill="#cfcbfa" stroke={L} strokeWidth="2.5" />
        <circle cx="39" cy="45" r="5" fill={L} />
        <circle cx="57" cy="45" r="5" fill={T} />
        <path d="M38 58h20" stroke={L} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M48 26V14M16 44v12M80 44v12" stroke={L} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="48" cy="12" r="4" fill="#ffe08a" stroke={L} strokeWidth="2.5" />
        <path d="M34 70v10M62 70v10" stroke={L} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  if (ad === "model")
    return (
      <svg {...ortak}>
        <path d="M48 16 82 34 48 52 14 34 48 16Z" fill="#bfe9d2" stroke={L} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M14 48 48 66l34-18" stroke={L} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 62 48 80l34-18" stroke={T} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (ad === "kariyer")
    return (
      <svg {...ortak}>
        <rect x="12" y="18" width="50" height="34" rx="9" fill="#cfcbfa" stroke={L} strokeWidth="2.5" />
        <path d="M24 52v10l12-10" fill="#cfcbfa" stroke={L} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="27" cy="35" r="3" fill={L} />
        <circle cx="37" cy="35" r="3" fill={L} />
        <circle cx="47" cy="35" r="3" fill={L} />
        <rect x="42" y="46" width="42" height="28" rx="8" fill={L} />
        <path d="M72 74v9l-10-9" fill={L} />
        <path d="M52 56h22M52 64h14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  if (ad === "rehberlik")
    return (
      <svg {...ortak}>
        <path d="M12 80h72" stroke={L} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="18" y="58" width="12" height="16" rx="3" fill="#bfe9d2" stroke={L} strokeWidth="2.5" />
        <rect x="36" y="46" width="12" height="28" rx="3" fill="#cfcbfa" stroke={L} strokeWidth="2.5" />
        <rect x="54" y="36" width="12" height="38" rx="3" fill="#ffe08a" stroke={L} strokeWidth="2.5" />
        <rect x="72" y="22" width="12" height="52" rx="3" fill={T} stroke={L} strokeWidth="2.5" />
        <path d="m14 44 20-12 16 6 26-22" stroke={L} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M66 16h10v10" stroke={L} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg {...ortak} width={120} height={120}>
      <path d="M48 22 88 40 48 58 8 40 48 22Z" fill={L} />
      <path d="M26 50v16c0 5 10 10 22 10s22-5 22-10V50L48 60 26 50Z" fill="#cfcbfa" stroke={L} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M84 42v24" stroke={L} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="84" cy="70" r="5" fill={T} stroke={L} strokeWidth="2.5" />
      <path d="m12 14 2.200 5.800L20 22l-5.800 2.200L12 30l-2.200-5.800L4 22l5.800-2.200L12 14Z" fill="#ffe08a" stroke={L} strokeWidth="1.800" strokeLinejoin="round" />
    </svg>
  );
}
