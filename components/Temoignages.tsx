"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { avis, AVIS_GOOGLE_URL } from "@/lib/avis";
import AnimatedSection from "./AnimatedSection";
import NoteGoogle from "./NoteGoogle";

export default function Temoignages() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const perPage = 3;
  const totalPages = Math.ceil((avis.length + 1) / perPage) // + 1 : la carte « tous les avis »;

  const navigate = (dir: number) => {
    setDirection(dir);
    setPage((p) => (p + dir + totalPages) % totalPages);
  };

  const visible = avis.slice(page * perPage, page * perPage + perPage);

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
              Voir tous les avis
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
              {visible.map((t) => (
                <div
                  key={t.nom + t.texte}
                  className="relative bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-50 transition-all duration-300"
                >
                  <Quote className="absolute top-5 right-5 text-orange-200" size={28} />
                  <NoteGoogle size={14} className="mb-4" />
                  <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">&quot;{t.texte}&quot;</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-700 to-orange-800 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {t.nom[0]}
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 text-sm block">{t.nom}</span>
                      <span className="text-xs text-gray-500">Avis Google</span>
                    </div>
                  </div>
                </div>
              ))}
              {page === totalPages - 1 && (
                <a
                  href={AVIS_GOOGLE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center text-center bg-orange-700 hover:bg-orange-800 text-white rounded-2xl p-7 transition-colors"
                >
                  <span className="text-3xl font-bold mb-2">+200 avis</span>
                  <span className="text-sm mb-4">Lisez tous les autres sur Google</span>
                  <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </a>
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
      </div>
    </section>
  );
}
