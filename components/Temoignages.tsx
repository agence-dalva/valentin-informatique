"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { avis, avisAccueil, AVIS_GOOGLE_URL } from "@/lib/avis";
import AnimatedSection from "./AnimatedSection";
import CarteAvis from "./CarteAvis";
import NoteGoogle from "./NoteGoogle";

export default function Temoignages() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const perPage = 3;
  const totalPages = Math.ceil((avisAccueil.length + 1) / perPage) // + 1 : la carte « tous les avis »;

  const navigate = (dir: number) => {
    setDirection(dir);
    setPage((p) => (p + dir + totalPages) % totalPages);
  };

  const visible = avisAccueil.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="avis" className="scroll-mt-12 py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-orange-700 font-semibold text-sm uppercase tracking-widest mb-3">Témoignages</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Ce que disent nos clients</h2>
          <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-5 sm:gap-8 bg-gray-900 text-white rounded-3xl px-8 py-7 shadow-xl">
            <p className="text-6xl font-bold leading-none">
              5<span className="text-2xl text-gray-300">/5</span>
            </p>
            <div className="text-center sm:text-left">
              <NoteGoogle size={28} />
              <p className="text-lg font-semibold mt-1">Plus de 200 avis sur Google</p>
            </div>
            <a
              href={AVIS_GOOGLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-gray-900 hover:bg-orange-50 font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap"
            >
              Voir sur Google
            </a>
          </div>
        </AnimatedSection>

        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait" custom={direction}>
            <m.div
              key={page}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visible.map((a) => (
                <CarteAvis key={a.nom} avis={a} />
              ))}
              {page === totalPages - 1 && (
                <Link
                  href="/avis"
                  className="group flex flex-col items-center justify-center text-center bg-orange-700 hover:bg-orange-800 text-white rounded-2xl p-7 transition-colors"
                >
                  <span className="text-3xl font-bold mb-2">{avis.length} avis à lire</span>
                  <span className="text-sm mb-4">Découvrez les retours de nos clients</span>
                  <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              )}
            </m.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-5 mt-10">
          <button type="button" aria-label="Avis précédents" onClick={() => navigate(-1)} className="p-3 rounded-full border border-gray-200 hover:border-orange-400 hover:text-orange-700 hover:bg-orange-50 transition-all">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-1">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Page d'avis ${i + 1}`}
                aria-current={i === page}
                onClick={() => { setDirection(i > page ? 1 : -1); setPage(i); }}
                className="h-6 min-w-6 flex items-center justify-center"
              >
                <span
                  className={`h-2 rounded-full transition-all duration-300 ${i === page ? "w-8 bg-orange-700" : "w-2 bg-gray-500"}`}
                />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Avis suivants" onClick={() => navigate(1)} className="p-3 rounded-full border border-gray-200 hover:border-orange-400 hover:text-orange-700 hover:bg-orange-50 transition-all">
            <ChevronRight size={20} />
          </button>
        </div>

        <p className="text-center mt-8">
          <Link href="/avis" className="text-orange-700 hover:text-orange-900 font-semibold underline">
            Lire les {avis.length} avis sélectionnés
          </Link>
        </p>
      </div>
    </section>
  );
}
