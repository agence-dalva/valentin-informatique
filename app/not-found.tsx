import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Page introuvable | Valentin Informatique",
  description: "Cette page n'existe pas ou a été déplacée.",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-24 text-center">
        <div className="max-w-lg">
          <p className="text-orange-700 font-bold text-6xl mb-6">404</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Cette page est introuvable</h1>
          <p className="text-gray-600 mb-10">
            Elle a peut-être été déplacée ou supprimée. Vous trouverez sûrement ce que vous cherchez ici :
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="bg-orange-700 hover:bg-orange-800 text-white font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              Retour à l&apos;accueil
            </Link>
            <Link
              href="/services"
              className="border border-gray-300 hover:border-orange-700 hover:text-orange-700 text-gray-800 font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              Voir nos services
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
