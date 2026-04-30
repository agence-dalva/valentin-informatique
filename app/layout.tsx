import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Valentin Informatique - Site internet, Ordinateurs, Dépannage à Montbéliard",
  description:
    "Valentin Informatique à Montbéliard : création de sites internet, montage PC sur mesure, dépannage informatique, sablage et gravure sur verre.",
  keywords: "informatique, Montbéliard, site internet, dépannage, ordinateur, sablage, gravure",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
