import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { KadroFormu } from "@/components/yonetim/Formlar";
import { PanelBasligi } from "@/components/yonetim/Ortak";
import { vt, schema } from "@/db";
import { yoneticiGerekli } from "@/lib/oturum";

export default async function KisiDuzenle({ params }: { params: Promise<{ id: string }> }) {
  await yoneticiGerekli();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const db = await vt();
  const [kayit] = await db.select().from(schema.kadro).where(eq(schema.kadro.id, id));
  if (!kayit) notFound();
  return (
    <div className="max-w-3xl">
      <PanelBasligi baslik="Kişiyi düzenle" />
      <KadroFormu kayit={kayit} />
    </div>
  );
}
