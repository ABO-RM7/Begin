import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { styleFor } from "@/lib/games";
export const dynamic = "force-dynamic";

export default async function GameInfo({ params }: { params: { slug: string } }) {
  const g = await db.game.findUnique({ where: { slug: params.slug }, include: { cover: true } });
  if (!g || !g.enabled) notFound();
  const st = styleFor(g.slug);
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <Link href="/" className="text-sm text-ink/60">→ الرئيسية</Link>
      <div className="card mt-4 overflow-hidden">
        <div className="h-52 grid place-items-center text-7xl font-bold"
          style={{ background: g.cover ? `url(${g.cover.url}) center/cover` : st.soft, color: st.color }}>{!g.cover && st.icon}</div>
        <div className="p-8">
          <h1 className="text-3xl font-bold">{g.name}</h1>
          <p className="mt-3 text-ink/70">{g.description}</p>
          <h2 className="mt-8 mb-2 font-bold">القواعد</h2>
          <p className="whitespace-pre-line leading-8">{g.rules ?? "ستُضاف القواعد قريباً."}</p>
          <Link href={`/play/${g.slug}`} className="btn mt-8 text-white" style={{ background: st.color }}>ابدأ اللعبة</Link>
        </div>
      </div>
    </main>
  );
}
