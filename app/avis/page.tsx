import type { Metadata } from "next";
import Link from "next/link";
import CarteAvis from "@/components/CarteAvis";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NoteGoogle from "@/components/NoteGoogle";
import { avis, AVIS_GOOGLE_URL } from "@/lib/avis";

export const metadata: Metadata = {
  title: "Avis clients | Valentin Informatique à Montbéliard",
  description:
    "Dépannage, PC sur mesure, achat d'ordinateur : lisez les avis Google des clients de Valentin Informatique à Montbéliard. 5/5 sur plus de 200 avis.",
  alternates: { canonical: "/avis" },
};

export default function AvisPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 px-4 text-center">
          <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-4">Avis clients</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Ce que disent nos clients</h1>
          <NoteGoogle size={32} />
          <p className="text-xl font-semibold mt-3">5/5 · Plus de 200 avis sur Google</p>
          <p className="text-gray-300 mt-2">En voici {avis.length}, tels que nos clients les ont écrits.</p>
          <a
            href={AVIS_GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-white text-gray-900 hover:bg-orange-50 font-semibold px-7 py-3.5 rounded-full transition-colors"
          >
            Voir tous les avis sur Google
          </a>
        </section>

        <section aria-label="Liste des avis" className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-6">
            {avis.map((a) => (
              <CarteAvis key={a.nom} avis={a} className="mb-6 break-inside-avoid" />
            ))}
          </div>
        </section>

        <section className="py-16 px-4 bg-gradient-to-br from-orange-700 to-orange-800 text-white text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Et vous, de quoi avez-vous besoin ?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/#Contact"
              className="bg-white text-orange-800 font-semibold px-7 py-3.5 rounded-full hover:bg-orange-50 transition-colors"
            >
              Nous contacter
            </Link>
            <Link
              href="/services"
              className="border border-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors"
            >
              Voir nos services
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
