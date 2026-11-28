import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const db = new PrismaClient();
const PENDING = "ستُضاف قواعد هذه اللعبة قريباً.";
const games = [
  { slug: "seen-jeem", name: "سين جيم", description: "أسئلة في فئات متنوعة، وكل فريق يجمع النقاط بالإجابة الصحيحة.",
    rules: "يختار المضيف الفرق والفئات (حتى ست فئات).\nتتناوب الفرق على اختيار الأسئلة من اللوحة.\nلكل سؤال نقاط ومؤقت، ويمنح المضيف النقاط للفريق المجيب.\nيفوز الفريق صاحب أعلى مجموع نقاط." },
  { slug: "click", name: "كلك", description: "لعبة سرعة وتفاعل بين الفرق.", rules: PENDING },
  { slug: "kahoot", name: "كاهوت", description: "مسابقة أسئلة بخيارات متعددة.", rules: PENDING },
  { slug: "list", name: "اللستة", description: "اذكر أكبر عدد من عناصر القائمة.", rules: PENDING },
  { slug: "auction", name: "المزاد", description: "زايد بنقاطك واربح التحدي.", rules: PENDING },
  { slug: "no-repeat", name: "ممنوع التكرار", description: "قل إجابة جديدة في كل دور.", rules: PENDING },
];
async function main() {
  for (const [i, g] of games.entries())
    await db.game.upsert({ where: { slug: g.slug }, update: {}, create: { ...g, sortOrder: i } });
  const defaults: Record<string, unknown> = { platformName: "منصة الألعاب", defaultTimer: 30, maxTeams: 3, maxCategories: 6 };
  for (const [key, value] of Object.entries(defaults))
    await db.platformSetting.upsert({ where: { key }, update: {}, create: { key, value: value as any } });
  const u = process.env.ADMIN_USERNAME, p = process.env.ADMIN_PASSWORD;
  if (u && p) await db.adminUser.upsert({ where: { username: u }, update: {}, create: { username: u, passwordHash: await bcrypt.hash(p, 12) } });
}
main().finally(() => db.$disconnect());
