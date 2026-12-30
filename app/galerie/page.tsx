import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import GaleriePhotos from "@/components/GaleriePhotos";
import NoteGoogle from "@/components/NoteGoogle";
import { avis } from "@/lib/avis";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Galerie - Valentin Informatique",
  description: "PC sur mesure, gaming et bureautique, assemblés par Valentin Informatique à Montbéliard.",
  alternates: { canonical: "/galerie" },
};

const sites = [
  {
    nom: "Golden Vape",
    description: "Boutique de cigarettes électroniques à Lure. Site vitrine moderne avec catalogue produits.",
    url: "http://www.golden-vape.fr",
    categorie: "Site vitrine",
  },
  {
    nom: "RED-70",
    description: "Entreprise artisanale en Haute-Saône spécialisée dans la rénovation intérieure.",
    url: "https://www.red-70.com/",
    categorie: "Site vitrine",
  },
];

// Avis des clients dont le PC a été monté par la boutique.
const pcAvis = avis.filter((a) => ["David Planchon", "Paul Brisswalter", "Thomas V."].includes(a.nom));

export default function GaleriePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-24 px-4">
          <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle at 30% 60%, #f97316 0%, transparent 50%)" }} />
          <div className="relative max-w-3xl mx-auto text-center">
            <AnimatedSection>
              <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-4">Nos réalisations</p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">Galerie</h1>
              <p className="text-gray-300 max-w-xl mx-auto">
                Ordinateur sur mesure, Gamer ou Bureautique — chaque projet est unique et réalisé avec soin.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Photo Grid PC */}
        <section className="py-24 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <AnimatedSection className="mb-12">
              <p className="text-orange-700 font-semibold text-sm uppercase tracking-widest mb-2">Assemblages</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">PC sur mesure</h2>
              <p className="text-gray-500 mt-2">Gaming haute performance ou bureautique optimisé — chaque build est unique.</p>
            </AnimatedSection>

            <GaleriePhotos />

            {/* Avis clients */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
              {pcAvis.map((pc, i) => (
                <AnimatedSection key={pc.nom} delay={i * 0.1}>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all duration-300">
                    <NoteGoogle size={13} className="mb-3" />
                    <p className="text-gray-600 text-sm italic mb-4">&quot;{pc.texte}&quot;</p>
                    <div className="flex items-center gap-2.5 pt-3 border-t border-gray-200">
                      <div className="w-9 h-9 bg-gradient-to-br from-orange-700 to-orange-800 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0">
                        {pc.nom[0]}
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900 text-sm block">{pc.nom}</span>
                        <span className="text-xs text-gray-500">Avis Google</span>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Vidéos */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <AnimatedSection className="mb-12">
              <p className="text-orange-700 font-semibold text-sm uppercase tracking-widest mb-2">En vidéo</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Nos builds en action</h2>
              <p className="text-gray-500 mt-2">Voyez nos assemblages prendre vie.</p>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {["/VID20230113214606", "/VID20231205153632"].map((src, i) => (
                <AnimatedSection key={src} delay={i * 0.15}>
                  <div className="rounded-2xl overflow-hidden bg-black shadow-xl shadow-gray-200">
                    <video
                      src={`${src}.mp4`}
                      poster={`${src}.jpg`}
                      aria-label={`Vidéo ${i + 1} d'un PC assemblé par nos soins`}
                      controls
                      muted
                      playsInline
                      preload="none"
                      className="w-full h-auto block"
                    />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Sites web */}
        <section id="sites" className="scroll-mt-16 py-20 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <AnimatedSection className="mb-12">
              <p className="text-orange-700 font-semibold text-sm uppercase tracking-widest mb-2">Web</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Sites internet réalisés</h2>
              <p className="text-gray-500 mt-2">
                En partenariat avec{" "}
                <a href="https://www.agence-dalva.fr" target="_blank" rel="noopener noreferrer" className="text-orange-700 hover:underline font-medium">
                  l&apos;Agence Dalva
                </a>
                .
              </p>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
              {sites.map((site, i) => (
                <AnimatedSection key={site.nom} delay={i * 0.15}>
                  <div className="group border border-gray-200 rounded-2xl p-7 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-50 transition-all duration-400 hover:-translate-y-1 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 text-xl mb-1">{site.nom}</h3>
                        <span className="text-xs bg-orange-100 text-orange-800 px-3 py-1 rounded-full font-semibold">{site.categorie}</span>
                      </div>
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500 group-hover:bg-orange-700 group-hover:text-white transition-all duration-300">
                        <ExternalLink size={16} />
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-5">{site.description}</p>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-orange-700 hover:text-orange-900 font-semibold text-sm group/link"
                    >
                      Visiter le site
                      <span className="group-hover/link:translate-x-1 transition-transform inline-block">→</span>
                    </a>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-br from-orange-700 to-orange-800 text-white text-center">
          <div className="max-w-2xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Vous avez un projet ?</h2>
              <p className="text-orange-50 mb-8 text-lg">PC sur mesure, réparation, maintenance… Parlons-en.</p>
              <Link href="/#Contact" className="inline-flex items-center gap-2 bg-white text-orange-800 font-semibold px-8 py-3.5 rounded-full hover:bg-orange-50 transition-colors hover:shadow-xl">
                Nous contacter <ArrowRight size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
