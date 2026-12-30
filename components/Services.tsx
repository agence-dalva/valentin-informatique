import { Laptop, Monitor, Wrench, HeartHandshake } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";

const services = [
  {
    icon: Laptop,
    title: "Ordinateurs portables",
    description:
      "Vente d'ordinateurs portables neufs et reconditionnés, sélectionnés pour leur fiabilité. Pour les étudiants, les professionnels ou la famille.",
    link: "/services#vente",
    linkLabel: "Nos ordinateurs portables",
    accent: "from-orange-400 to-orange-600",
  },
  {
    icon: Monitor,
    title: "PC sur mesure",
    description:
      "Assemblage d'ordinateurs de bureau sur mesure — gaming haute performance ou bureautique optimisé. Chaque composant est choisi selon votre usage et budget.",
    link: "/services#pc-sur-mesure",
    linkLabel: "Nos PC sur mesure",
    accent: "from-amber-400 to-orange-500",
  },
  {
    icon: Wrench,
    title: "Dépannage & réparations",
    description:
      "Diagnostic et réparation pour Windows, Mac et Linux. Interventions en boutique ou à domicile pour particuliers et entreprises.",
    link: "/services#depannage",
    linkLabel: "Notre dépannage",
    accent: "from-orange-500 to-red-500",
  },
  {
    icon: HeartHandshake,
    title: "Maintenance & entretien",
    description:
      "Formules de maintenance préventive et curative pour particuliers et professionnels. Sécurité, sauvegardes, mises à jour — on s'occupe de tout.",
    link: "/services#maintenance",
    linkLabel: "Notre maintenance",
    accent: "from-orange-300 to-orange-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-orange-700 font-semibold text-sm uppercase tracking-widest mb-3">Ce que nous faisons</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Nos services</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Depuis 2019, une gamme complète de services informatiques pour particuliers et professionnels à Montbéliard.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.title} delay={i * 0.12} direction="up">
                <div className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-orange-100 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col border border-gray-100">
                  <div className={`bg-gradient-to-br ${service.accent} p-6 flex items-center justify-center`}>
                    <Icon className="text-white" size={36} />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-gray-900 mb-3 text-lg leading-snug">{service.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1">{service.description}</p>
                    <Link
                      href={service.link}
                      className="mt-5 text-orange-700 hover:text-orange-900 font-semibold text-sm inline-flex items-center gap-1 group/link"
                    >
                      {service.linkLabel}
                      <span className="group-hover/link:translate-x-1 transition-transform inline-block">→</span>
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection className="mt-14 text-center">
          <div className="inline-flex items-center gap-3 bg-white border border-orange-200 rounded-2xl px-6 py-4 shadow-sm">
            <span className="text-2xl">🌐</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900">Besoin d&apos;un site internet ?</p>
              <p className="text-xs text-gray-500">Confiez-le à notre partenaire</p>
            </div>
            <a
              href="https://www.agence-dalva.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 bg-orange-700 hover:bg-orange-800 text-white font-semibold text-sm px-5 py-2 rounded-full transition-all hover:shadow-md whitespace-nowrap"
            >
              Agence Dalva →
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
