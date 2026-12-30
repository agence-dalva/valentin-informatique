"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const temoignages = [
  { nom: "Mike Ange", texte: "Merci à Valentin, personne accueillante et souriante. Il a su répondre à toutes mes questions et m'a conseillé avec professionnalisme. Je recommande vivement !", note: 5, initiale: "M" },
  { nom: "Amélie Masson", texte: "Soucieux du détail et de la qualité. Valentin a réalisé mon PC sur mesure avec un soin particulier. Le résultat est excellent, je suis très satisfaite.", note: 5, initiale: "A" },
  { nom: "Florence Delouvrier", texte: "Accueil très sympathique et service de qualité. Valentin a résolu mon problème informatique rapidement. Je n'hésiterai pas à faire appel à lui de nouveau.", note: 5, initiale: "F" },
  { nom: "Patricia Lecomte", texte: "Professionnalisme et sérieux au rendez-vous. Je recommande sans hésitation Valentin Informatique pour tous vos besoins informatiques.", note: 5, initiale: "P" },
  { nom: "Golden Vape", texte: "Un service impeccable. Valentin a su comprendre nos besoins et livrer un travail de qualité dans les délais. Très professionnel et à l'écoute.", note: 5, initiale: "G" },
  { nom: "Thomas V.", texte: "Valentin est un jeune entrepreneur sympa, compétent et arrangeant. Mon PC gaming est top, je suis ravi. Je recommande chaleureusement.", note: 5, initiale: "T" },
  { nom: "David P.", texte: "Délais plus que respectés, qualité au rendez-vous. L'assemblage de mon PC est parfait, tout fonctionne impeccablement. Merci Valentin !", note: 5, initiale: "D" },
  { nom: "Paul B.", texte: "PC top, personne à l'écoute, dépannage rapide. Valentin a été très réactif et efficace pour résoudre mon problème. Je recommande à 100%.", note: 5, initiale: "P" },
  { nom: "Gaëtan L.", texte: "Très bon service, Valentin est compétent et disponible. Mon PC a été assemblé avec soin et fonctionne parfaitement. Je suis très satisfait.", note: 5, initiale: "G" },
  { nom: "Jean-Pierre M.", texte: "Excellent rapport qualité/prix et service rapide. Valentin a réparé mon ordinateur en moins d'une journée. Boutique accueillante, je reviendrai !", note: 5, initiale: "J" },
  { nom: "Sophie R.", texte: "Intervention à domicile très rapide, Valentin est ponctuel et efficace. Mon Mac ne démarrait plus, réparé en une heure sur place. Super service !", note: 5, initiale: "S" },
  { nom: "Marc D.", texte: "J'ai pris la formule maintenance professionnelle, c'est un vrai plus pour mon entreprise. Plus aucune panne surprise, tout est géré en amont. Merci !", note: 5, initiale: "M" },
];

export default function Temoignages() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const perPage = 3;
  const totalPages = Math.ceil(temoignages.length / perPage);

  const navigate = (dir: number) => {
    setDirection(dir);
    setPage((p) => (p + dir + totalPages) % totalPages);
  };

  const visible = temoignages.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">Témoignages</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Ce que disent nos clients</h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={22} className="text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <p className="text-gray-500 font-medium">+200 avis · Note moyenne 5/5 sur Google</p>
          <a
            href="https://share.google/b7svRTruHxFeFupsj"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-orange-500 hover:text-orange-700 font-medium text-sm hover:underline"
          >
            Voir tous les avis Google →
          </a>
        </AnimatedSection>

        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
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
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: t.note }).map((_, i) => (
                      <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">&quot;{t.texte}&quot;</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {t.initiale}
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 text-sm block">{t.nom}</span>
                      <span className="text-xs text-gray-400">Avis Google vérifié ✓</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-5 mt-10">
          <button type="button" aria-label="Avis précédents" onClick={() => navigate(-1)} className="p-3 rounded-full border border-gray-200 hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50 transition-all">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Page d'avis ${i + 1}`}
                aria-current={i === page}
                onClick={() => { setDirection(i > page ? 1 : -1); setPage(i); }}
                className={`h-2 rounded-full transition-all duration-300 ${i === page ? "w-8 bg-orange-500" : "w-2 bg-gray-300"}`}
              />
            ))}
          </div>
          <button type="button" aria-label="Avis suivants" onClick={() => navigate(1)} className="p-3 rounded-full border border-gray-200 hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50 transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
