import type { Metadata } from "next";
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

export default function Home() {
  return (
    <>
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
