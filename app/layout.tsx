import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = { title: "Noemi + TJ · Our year", description: "Three moments from our first year. A Christmas gift for Noemi, from TJ." };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" className={cn("font-sans", geist.variable)}><body>{children}</body></html>;
}
