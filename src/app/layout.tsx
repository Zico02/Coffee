import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Tumble — coffee, from the bean to the cup",
  description: "A coffee roaster's site told as one scroll: beans fall into the grinder, the grounds fill the basket, the machine pulls a shot, and the cup lands in front of you. Built from the SmartDuke Studio prompt.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1c110b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
