import type { Metadata } from "next";
import {
  Bebas_Neue,
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Special_Elite
} from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap"
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-special",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap"
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "LE_REVENDHEURE | Journal d'horlogerie rare",
  description:
    "Catalogue horloger clandestin, galerie argentique et maison indépendante pour pièces anciennes."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${bebas.variable} ${specialElite.variable} ${cormorant.variable} ${plexMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
