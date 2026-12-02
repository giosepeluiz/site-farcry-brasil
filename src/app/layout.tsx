import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://farcry.arqueirover.de"),
  title: {
    default: "Far Cry Brasil — Comunidade Oficial",
    template: "%s | Far Cry Brasil",
  },
  description:
    "Portal da Comunidade Oficial de Far Cry Brasil: linha do tempo completa com todos os 17 jogos da franquia, trilhas sonoras oficiais e onde comprar cada título.",
  icons: {
    icon: "/icons/favicon.ico",
  },
  openGraph: {
    title: "Far Cry Brasil — Comunidade Oficial",
    description:
      "Todos os 17 jogos da franquia Far Cry, trilhas sonoras oficiais no Spotify, Deezer, YouTube e Apple Music, e links de onde comprar.",
    url: "https://farcry.arqueirover.de",
    siteName: "Far Cry Brasil",
    images: [
      {
        url: "/images/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Comunidade Oficial de Far Cry Brasil",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} dark`}>
      <body className="font-sans bg-fc-bg text-fc-cream antialiased flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
