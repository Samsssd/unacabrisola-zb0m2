import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const bodyFont = Inter({ subsets: ["latin"], display: "swap", variable: "--font-body-src" });
const displayFont = Space_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-display-src" });

export const metadata: Metadata = {
  title: "Unacabrisola — MacBook Pro reconditionnés à prix cassés",
  description: "Boutique en ligne de MacBook Pro reconditionnés. Chaque machine est unique, avec son état et ses caractéristiques détaillés. Des prix imbattables sur du matériel Apple reconditionné.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
