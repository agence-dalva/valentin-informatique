"use client";

import Link from "next/link";
import * as m from "motion/react-m";
import { ArrowRight, Monitor, Laptop, Wrench, HeartHandshake } from "lucide-react";
import NoteGoogle from "./NoteGoogle";

const tags = [
  { icon: Laptop, label: "Portables neuf & occasion" },
  { icon: Monitor, label: "PC sur mesure" },
  { icon: Wrench, label: "Réparations Win / Mac / Linux" },
  { icon: HeartHandshake, label: "Maintenance pro & particuliers" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white min-h-[92vh] flex items-center">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, #f97316 0%, transparent 50%), radial-gradient(circle at 80% 20%, #fb923c 0%, transparent 40%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <a
              href="#avis"
              className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl px-5 py-3 transition-colors"
            >
              <NoteGoogle size={20} />
              <span className="font-semibold">5/5 · Plus de 200 avis Google</span>
            </a>
          </m.div>

          <m.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            Votre expert <span className="text-orange-400">informatique</span> à Montbéliard
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl"
          >
            Depuis 2019 : vente d&apos;ordinateurs, assemblage sur mesure, dépannage toutes marques et interventions
            à domicile. Des solutions adaptées à vos besoins, avec le sérieux que vous méritez.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <Link
              href="/#Contact"
              className="group inline-flex items-center gap-2 bg-orange-700 hover:bg-orange-800 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5"
            >
              Nous contacter
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
            >
              Découvrir nos services
            </Link>
          </m.div>

          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-3"
          >
            {tags.map(({ icon: Icon, label }, i) => (
              <m.div
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 text-gray-300 text-sm px-4 py-2 rounded-full"
              >
                <Icon size={14} className="text-orange-400" />
                {label}
              </m.div>
            ))}
          </m.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <m.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </m.div>
      </div>
    </section>
  );
}
