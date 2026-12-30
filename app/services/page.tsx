import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, Globe, Laptop, Monitor, Phone, ShieldCheck, Wrench } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Services informatiques à Montbéliard | Valentin Informatique",
  description:
    "Dépannage Windows, Mac et Linux, nettoyage et maintenance, PC sur mesure, ordinateurs neufs et reconditionnés : nos services informatiques à Montbéliard.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    id: "depannage",
    icon: Wrench,
    titre: "Dépannage et réparation",
    texte:
      "Votre ordinateur est lent, bloqué ou cassé ? Apportez-le à la boutique : nous cherchons la panne et voyons avec vous la solution la plus adaptée.",
    points: [
      "Ordinateurs sous Windows, Mac et Linux",
      "En boutique ou à domicile",
      "À distance, en urgence ou sur rendez-vous",
      "Pour les particuliers et les professionnels",
    ],
    lien: { href: "/#Contact", label: "Décrire votre panne" },
  },
  {
    id: "maintenance",
    icon: ShieldCheck,
    titre: "Nettoyage et maintenance",
    texte:
      "Virus, logiciels indésirables, lenteurs : un ordinateur entretenu est plus rapide et dure plus longtemps. Nos formules s'adaptent à votre usage.",
    points: [
      "Suppression des virus et des logiciels indésirables",
      "Mises à jour et sécurité",
      "Sauvegarde de vos données",
      "Formules de maintenance pour les particuliers et les professionnels",
    ],
    lien: { href: "/#Contact", label: "Demander conseil" },
  },
  {
    id: "pc-sur-mesure",
    icon: Monitor,
    titre: "PC sur mesure",
    texte:
      "Jeu, travail ou usage quotidien : nous choisissons chaque composant selon vos besoins et votre budget, puis nous assemblons votre PC avec soin.",
    points: [
      "PC gamer ou de bureau",
      "Composants choisis avec vous",
      "Montage et câblage soignés",
    ],
    lien: { href: "/galerie", label: "Voir nos réalisations" },
  },
  {
    id: "vente",
    icon: Laptop,
    titre: "Vente de matériel neuf et reconditionné",
    texte:
      "Venez voir le matériel en boutique et repartez avec un ordinateur qui correspond vraiment à ce que vous en ferez.",
    points: [
      "Ordinateurs portables neufs et reconditionnés",
      "Écrans, claviers, souris et imprimantes",
      "Clés USB, câbles et adaptateurs",
      "Coin occasions",
    ],
    lien: { href: "/#Contact", label: "Nous demander un modèle" },
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 px-4">
          <div
            className="absolute inset-0 opacity-15"
            style={{ backgroundImage: "radial-gradient(circle at 30% 60%, #f97316 0%, transparent 50%)" }}
          />
          <div className="relative max-w-4xl mx-auto text-center">
            <AnimatedSection>
              <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-4">Nos services</p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-5">Services informatiques à Montbéliard</h1>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Du dépannage au PC sur mesure, pour les particuliers et les professionnels.
              </p>
              <nav aria-label="Liste des services" className="flex flex-wrap justify-center gap-3 mt-8">
                {services.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-sm px-4 py-2 rounded-full transition-colors"
                  >
                    {s.titre}
                  </a>
                ))}
                <a
                  href="#site-internet"
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-sm px-4 py-2 rounded-full transition-colors"
                >
                  Site internet
                </a>
              </nav>
            </AnimatedSection>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 divide-y divide-gray-200">
          {services.map(({ id, icon: Icon, titre, texte, points, lien }) => (
            <section key={id} id={id} className="scroll-mt-16 py-16">
              <AnimatedSection className="grid md:grid-cols-2 gap-8 md:gap-14">
                <div>
                  <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="text-orange-700" size={26} aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{titre}</h2>
                  <p className="text-gray-600 leading-relaxed">{texte}</p>
                </div>
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-7 flex flex-col justify-between gap-6">
                  <ul className="space-y-3">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-gray-700">
                        <Check size={18} className="text-orange-700 mt-1 shrink-0" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={lien.href}
                    className="inline-flex items-center gap-2 text-orange-700 hover:text-orange-900 font-semibold"
                  >
                    {lien.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </AnimatedSection>
            </section>
          ))}
        </div>

        <section id="site-internet" className="scroll-mt-16 px-4 pb-16">
          <AnimatedSection className="max-w-6xl mx-auto">
            <div className="bg-gray-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center gap-8">
              <Globe size={44} className="text-orange-400 shrink-0" aria-hidden="true" />
              <div className="flex-1">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">Besoin d&apos;un site internet ?</h2>
                <p className="text-gray-300 leading-relaxed">
                  La création de sites internet est assurée par l&apos;Agence Dalva, notre partenaire. Présentez-lui votre
                  projet directement sur son site.
                </p>
              </div>
              <a
                href="https://www.agence-dalva.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-orange-700 hover:bg-orange-800 font-semibold px-7 py-3.5 rounded-full transition-colors whitespace-nowrap"
              >
                Voir l&apos;Agence Dalva
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </AnimatedSection>
        </section>

        <section className="py-16 px-4 bg-gradient-to-br from-orange-700 to-orange-800 text-white text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Une question, un devis ?</h2>
          <p className="mb-8 text-lg">Appelez-nous ou passez à la boutique, du mardi au samedi.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:0666278108"
              className="inline-flex items-center gap-2 bg-white text-orange-800 font-semibold px-7 py-3.5 rounded-full hover:bg-orange-50 transition-colors"
            >
              <Phone size={18} aria-hidden="true" />
              06 66 27 81 08
            </a>
            <Link
              href="/#Contact"
              className="inline-flex items-center border border-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors"
            >
              Nous écrire
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
