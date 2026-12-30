"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import AnimatedSection from "./AnimatedSection";

const pcPhotos = [
  { src: "/IMG20221007004938.jpg", alt: "PC gaming blanc avec watercooling custom RGB bleu – vue overhead", label: "PC Gaming Full Custom · Watercooling RGB" },
  { src: "/IMG20221114165420.jpg", alt: "Setup gaming complet avec PC blanc custom et éclairage RGB violet", label: "Setup Gaming Complet · Ambiance RGB" },
  { src: "/IMG20230105231048.jpg", alt: "PC gaming blanc open frame avec watercooling et RGB bleu", label: "Open Frame Custom · Watercooling" },
  { src: "/IMG_1185.jpeg", alt: "PC gaming noir avec éclairage RGB multicolore", label: "PC Gaming Noir · RGB Multicolor" },
  { src: "/IMG_1722.jpeg", alt: "PC gaming blanc boîtier ouvert avec RGB multicolore", label: "PC Blanc Full RGB · ROG Build" },
  { src: "/IMG_2583.jpeg", alt: "Deux PC gaming blancs assemblés côte à côte", label: "Double Build · Twin Build Blanc" },
  { src: "/IMG_3820.jpeg", alt: "PC gaming blanc vue de côté avec RGB arc-en-ciel", label: "PC Bureautique / Gaming · Compact" },
];

export default function GaleriePhotos() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setLightbox((i) => (i !== null ? (i - 1 + pcPhotos.length) % pcPhotos.length : null));
  const next = () => setLightbox((i) => (i !== null ? (i + 1) % pcPhotos.length : null));
  const ouverte = lightbox !== null;

  useEffect(() => {
    if (!ouverte) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") setLightbox((i) => (i !== null ? (i - 1 + pcPhotos.length) % pcPhotos.length : null));
      if (e.key === "ArrowRight") setLightbox((i) => (i !== null ? (i + 1) % pcPhotos.length : null));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ouverte]);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {pcPhotos.map((photo, i) => (
          <AnimatedSection key={photo.src} delay={i * 0.07}>
            <button
              onClick={() => setLightbox(i)}
              className="group relative rounded-2xl overflow-hidden aspect-square bg-gray-100 w-full block hover:shadow-xl hover:shadow-orange-100 transition-all duration-400 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                loading={i < 4 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white text-xs font-semibold leading-tight">{photo.label}</p>
              </div>
            </button>
          </AnimatedSection>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Photo en grand"
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center px-4"
            onClick={() => setLightbox(null)}
          >
            <m.div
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
                  loading="eager"
                />
              </div>
              <p className="text-white text-center mt-4 font-medium">{pcPhotos[lightbox].label}</p>
              <p className="text-gray-400 text-center text-sm mt-1">{lightbox + 1} / {pcPhotos.length}</p>
            </m.div>

            <button type="button" autoFocus aria-label="Fermer" onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white/70 hover:text-white p-2">
              <X size={28} />
            </button>
            <button type="button" aria-label="Photo précédente" onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all">
              <ChevronLeft size={24} />
            </button>
            <button type="button" aria-label="Photo suivante" onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all">
              <ChevronRight size={24} />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
