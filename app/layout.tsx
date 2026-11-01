import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Drop.QI — 1% Mais Inteligente Todo Dia",
  description: "Uma curiosidade por dia, gerada por IA.",
  icons: {
    icon: [
      { url: "/logo/icones/favicon.ico", sizes: "any" },
      { url: "/logo/icones/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/logo/icones/icon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/logo/icones/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-dvh bg-cream font-sans text-ink antialiased">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
