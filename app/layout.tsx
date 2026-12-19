import type { Metadata } from "next";
import "./globals.css";
import { Geist, Barlow_Semi_Condensed, Unbounded } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-geist'});

const display = Barlow_Semi_Condensed({subsets:['latin'],weight:'800',style:'italic',variable:'--font-display'});
const card = Unbounded({subsets:['latin'],weight:['700','800'],variable:'--font-card'});

export const metadata: Metadata = { title: "Noemi + TJ · Our year", description: "Three moments from our first year. A Christmas gift for Noemi, from TJ." };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" className={cn("font-sans", geist.variable, display.variable, card.variable)}><body>{children}</body></html>;
}
