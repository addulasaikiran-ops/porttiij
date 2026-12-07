import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Sai Kiran Addula — Full-Stack Developer",
  description: "Sai Kiran Addula is a B.Tech CSE (AI & ML) student and full-stack developer building practical web products.",
  applicationName: "Sai Kiran Addula Portfolio",
  openGraph: { title: "Sai Kiran Addula — Full-Stack Developer", description: "Full-stack developer building products that ship.", type: "website" }
};
export const viewport: Viewport = { themeColor: "#08090B" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${inter.variable} ${space.variable} ${mono.variable}`}><body>{children}</body></html>;
}