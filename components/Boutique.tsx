import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Award } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function Boutique() {
  return (
    <section className="py-24 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">Venez nous voir</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Notre boutique</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          <AnimatedSection direction="left" className="h-full">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-gray-200 relative h-full min-h-[420px]">
              <Image
                src="/Image boutique.jpg"
                alt="Boutique Valentin Informatique à Montbéliard"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-lg flex items-center gap-2">
                <Award size={16} className="text-orange-500" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Valentin Informatique</p>
                  <p className="text-gray-500 text-xs">Ouvert depuis 2019</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="space-y-5">
              <p className="text-gray-600 leading-relaxed text-lg">
                Venez nous rendre visite dans notre boutique au cœur de Montbéliard.
                Un accueil chaleureux, des conseils sur mesure et des solutions adaptées
                à chaque profil — particulier, gamer, ou professionnel.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Nous vendons des ordinateurs portables <strong>neufs et reconditionnés</strong>,
                assemblons des PC de bureau ou gamer sur mesure, réparons sous <strong>Windows, Mac et Linux</strong>,
                intervenons <strong>à domicile</strong> et proposons des formules de <strong>maintenance</strong> pour
                les pros et particuliers.
              </p>

              <div className="space-y-4 mt-6">
                {[
                  { icon: MapPin, content: "6 Faubourg de Besançon, 25200 Montbéliard", href: "https://maps.google.com/?q=6+Faubourg+de+Besançon+Montbéliard" },
                  { icon: Phone, content: "06 66 27 81 08", href: "tel:0666278108" },
                  { icon: Mail, content: "contact@valentin-informatique.com", href: "mailto:contact@valentin-informatique.com" },
                  { icon: Clock, content: "Mar–Ven : 10h–17h30  ·  Sam : 10h–15h", href: null },
                ].map(({ icon: Icon, content, href }) => (
                  <div key={content} className="flex items-center gap-4 group">
                    <div className="w-11 h-11 bg-orange-100 group-hover:bg-orange-500 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300">
                      <Icon size={18} className="text-orange-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    {href ? (
                      <a href={href} className="text-gray-700 hover:text-orange-500 transition-colors font-medium">{content}</a>
                    ) : (
                      <span className="text-gray-700 font-medium">{content}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <a
                  href="tel:0666278108"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-orange-200"
                >
                  <Phone size={16} />
                  Appeler maintenant
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
