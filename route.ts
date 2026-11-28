import { db } from "@/lib/db";
export const dynamic = "force-dynamic";
export async function GET() {
  const games = await db.game.findMany({ where: { enabled: true }, orderBy: { sortOrder: "asc" },
    select: { id: true, slug: true, name: true, description: true, cover: { select: { url: true } } } });
  return Response.json(games);
}
