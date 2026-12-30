import type { Metadata } from "next";
import { Geist } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Régénère les pages chaque jour (année du pied de page).
export const revalidate = 86400;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Dépannage informatique à Montbéliard | Valentin Informatique",
  description:
    "Dépannage informatique, PC sur mesure, vente d'ordinateurs, sablage et gravure sur verre à Montbéliard. 5/5 sur plus de 200 avis Google.",
  keywords: "informatique, Montbéliard, dépannage, ordinateur, sablage, gravure",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Valentin Informatique",
    images: ["/Image%20boutique.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
