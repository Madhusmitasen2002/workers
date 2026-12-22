import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono, Rokkitt } from "next/font/google";
import { CursorGrainBackdrop } from "@/components/layout/cursor-grain-backdrop";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const rokkitt = Rokkitt({
  variable: "--font-slab",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "DBC.AI — Earn Extra Income",
  description:
    "Join DBC.AI to earn extra income with flexible shifts, verified tasks, and instant payouts.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${rokkitt.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-transparent text-foreground">
        <CursorGrainBackdrop />
        {children}
      </body>
    </html>
  );
}
