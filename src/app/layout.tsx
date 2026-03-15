import type { Metadata } from "next";
import { Manrope, Orbitron, Space_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "F&S Chassis Scandinavia | Crosskart på forespørsel",
  description:
    "Moderne crosskart nettbutikk for chassis og deler med forespørselsbasert checkout og faktura.",
  keywords: [
    "crosskart",
    "super crosskart",
    "chassis",
    "crosskart deler",
    "faktura",
    "forespørsel",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nb">
      <body
        className={`${manrope.variable} ${orbitron.variable} ${spaceMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
