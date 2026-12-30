import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Avantages from "@/components/Avantages";
import Services from "@/components/Services";
import Temoignages from "@/components/Temoignages";
import Boutique from "@/components/Boutique";
import Localisation from "@/components/Localisation";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Fiche de la boutique pour les moteurs de recherche, invisible sur la page.
const boutique = {
  "@context": "https://schema.org",
  "@type": "ComputerStore",
  "@id": `${SITE_URL}/#boutique`,
  name: "Valentin Informatique",
  url: SITE_URL,
  image: `${SITE_URL}/Image%20boutique.jpg`,
  telephone: "+33666278108",
  email: "contact@valentin-informatique.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "6 Faubourg de Besançon",
    postalCode: "25200",
    addressLocality: "Montbéliard",
    addressCountry: "FR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "17:30",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:00" },
  ],
  sameAs: ["https://www.facebook.com/valentin.informatique", "https://www.instagram.com/valentininformatique/"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(boutique).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <Avantages />
        <Services />
        <Temoignages />
        <Boutique />
        <Localisation />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
