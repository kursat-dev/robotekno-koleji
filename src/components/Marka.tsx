import Link from "next/link";

export function Marka({ acik = false }: { acik?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Robotekno Koleji ana sayfa">
      <span className="relative grid size-[22px] place-items-center rounded-full border-2 border-current">
        <span className="size-2.5 rounded-full bg-vurgu" />
      </span>
      <span className={`text-[17px] font-semibold tracking-[-0.04em] ${acik ? "text-white" : "text-murekkep"}`}>
        Robotekno <span className="font-medium text-vurgu">Koleji</span>
      </span>
    </Link>
  );
}
