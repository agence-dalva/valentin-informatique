import { Zap, Star, Headphones } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const avantages = [
  {
    icon: Zap,
    title: "Service rapide",
    description:
      "Rien n'est plus désagréable que se retrouver sans matériel. Nous intervenons dans les meilleurs délais pour vous dépanner rapidement.",
  },
  {
    icon: Star,
    title: "Satisfaction avant tout",
    description:
      "Des prestations de qualité au meilleur prix. Votre satisfaction est notre priorité absolue, du premier contact à la livraison finale.",
  },
  {
    icon: Headphones,
    title: "Toujours à votre écoute",
    description:
      "Disponible du mardi au samedi, de 10h à 17h30 (samedi jusqu'à 15h). Nous prenons le temps d'écouter et de comprendre vos besoins.",
  },
];

export default function Avantages() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">Pourquoi nous choisir</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Ce qui nous distingue</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {avantages.map((item, i) => {
            const Icon = item.icon;
            return (
              <AnimatedSection key={item.title} delay={i * 0.15} direction="up">
                <div className="group relative bg-white border border-gray-100 rounded-2xl p-8 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/60 transition-all duration-500 hover:-translate-y-1 h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                  <div className="relative">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-100 group-hover:bg-orange-500 rounded-xl mb-5 transition-colors duration-300">
                      <Icon className="text-orange-500 group-hover:text-white transition-colors duration-300" size={26} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-500 leading-relaxed text-sm">{item.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
