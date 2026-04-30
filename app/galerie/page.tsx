"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ExternalLink, Star, ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

const pcPhotos = [
  { src: "/IMG20221007004938.jpg", alt: "PC gaming blanc avec watercooling custom RGB bleu – vue overhead", label: "PC Gaming Full Custom · Watercooling RGB" },
  { src: "/IMG20221114165420.jpg", alt: "Setup gaming complet avec PC blanc custom et éclairage RGB violet", label: "Setup Gaming Complet · Ambiance RGB" },
  { src: "/IMG20230105231048.jpg", alt: "PC gaming blanc open frame avec watercooling et RGB bleu", label: "Open Frame Custom · Watercooling" },
  { src: "/IMG_1185.jpeg", alt: "PC gaming noir avec éclairage RGB multicolore", label: "PC Gaming Noir · RGB Multicolor" },
  { src: "/IMG_1722.jpeg", alt: "PC gaming blanc boîtier ouvert avec RGB multicolore", label: "PC Blanc Full RGB · ROG Build" },
  { src: "/IMG_2583.jpeg", alt: "Deux PC gaming blancs assemblés côte à côte", label: "Double Build · Twin Build Blanc" },
  { src: "/IMG_3820.jpeg", alt: "PC gaming blanc vue de côté avec RGB arc-en-ciel", label: "PC Bureautique / Gaming · Compact" },
];

const pcAvis = [
  { client: "Gaëtan L.", note: 5, temoignage: "Super PC, je suis très satisfait du résultat !", initiale: "G" },
  { client: "David P.", note: 5, temoignage: "Délais plus que respecté, qualité au rendez-vous.", initiale: "D" },
  { client: "Paul B.", note: 5, temoignage: "PC top, personne à l'écoute, dépannage rapide.", initiale: "P" },
  { client: "Thomas V.", note: 5, temoignage: "Valentin est sympa, compétent et arrangeant.", initiale: "T" },
];

export default function GaleriePage() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setLightbox((i) => (i !== null ? (i - 1 + pcPhotos.length) % pcPhotos.length : null));
  const next = () => setLightbox((i) => (i !== null ? (i + 1) % pcPhotos.length : null));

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
              <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">Assemblages</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">PC sur mesure</h2>
              <p className="text-gray-500 mt-2">Gaming haute performance ou bureautique optimisé — chaque build est unique.</p>
            </AnimatedSection>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {pcPhotos.map((photo, i) => (
                <AnimatedSection key={photo.src} delay={i * 0.07}>
                  <button
                    onClick={() => setLightbox(i)}
                    className="group relative rounded-2xl overflow-hidden aspect-square bg-gray-100 w-full block hover:shadow-xl hover:shadow-orange-100 transition-all duration-400 hover:-translate-y-1 focus:outline-none"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-white text-xs font-semibold leading-tight">{photo.label}</p>
                    </div>
                  </button>
                </AnimatedSection>
              ))}
            </div>

            {/* Avis clients */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
              {pcAvis.map((pc, i) => (
                <AnimatedSection key={pc.client} delay={i * 0.1}>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all duration-300">
                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: pc.note }).map((_, j) => (
                        <Star key={j} size={13} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm italic mb-4">"{pc.temoignage}"</p>
                    <div className="flex items-center gap-2.5 pt-3 border-t border-gray-200">
                      <div className="w-9 h-9 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0">
                        {pc.initiale}
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900 text-sm block">{pc.client}</span>
                        <span className="text-xs text-gray-400">Avis vérifié</span>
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
              <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">En vidéo</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Nos builds en action</h2>
              <p className="text-gray-500 mt-2">Voyez nos assemblages prendre vie.</p>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {["/VID20230113214606.mp4", "/VID20231205153632.mp4"].map((src, i) => (
                <AnimatedSection key={src} delay={i * 0.15}>
                  <div className="rounded-2xl overflow-hidden bg-black shadow-xl shadow-gray-200">
                    <video
                      src={src}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-auto block"
                    />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Sites web */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <AnimatedSection className="mb-12">
              <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">Web</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Sites internet réalisés</h2>
              <p className="text-gray-500 mt-2">
                En partenariat avec{" "}
                <a href="https://www.agence-dalva.fr" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline font-medium">
                  l'Agence Dalva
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
                        <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-semibold">{site.categorie}</span>
                      </div>
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                        <ExternalLink size={16} />
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-5">{site.description}</p>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-700 font-semibold text-sm group/link"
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
        <section className="py-16 px-4 bg-gradient-to-br from-orange-500 to-orange-600 text-white text-center">
          <div className="max-w-2xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Vous avez un projet ?</h2>
              <p className="text-orange-100 mb-8 text-lg">PC sur mesure, réparation, maintenance… Parlons-en.</p>
              <Link href="/#Contact" className="inline-flex items-center gap-2 bg-white text-orange-600 font-semibold px-8 py-3.5 rounded-full hover:bg-orange-50 transition-colors hover:shadow-xl">
                Nous contacter <ArrowRight size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center px-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square sm:aspect-video rounded-2xl overflow-hidden">
                <Image
                  src={pcPhotos[lightbox].src}
                  alt={pcPhotos[lightbox].alt}
                  fill
                  className="object-contain"
                  sizes="90vw"
                  priority
                />
              </div>
              <p className="text-white text-center mt-4 font-medium">{pcPhotos[lightbox].label}</p>
              <p className="text-gray-400 text-center text-sm mt-1">{lightbox + 1} / {pcPhotos.length}</p>
            </motion.div>

            <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white/70 hover:text-white p-2">
              <X size={28} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all">
              <ChevronLeft size={24} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all">
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
