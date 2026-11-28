import "./globals.css";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { db } from "@/lib/db";
const font = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-ar" });
export const metadata = { title: "منصة الألعاب" };
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="ar" dir="rtl"><body className={`${font.variable} font-sans`}>{children}</body></html>);
}
