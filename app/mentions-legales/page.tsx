import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales - Valentin Informatique",
  description: "Mentions légales du site Valentin Informatique à Montbéliard.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-16 px-4">
        <div className="max-w-3xl mx-auto prose prose-gray">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Mentions légales</h1>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Éditeur du site</h2>
            <div className="text-gray-700 space-y-1">
              <p><strong>Nom commercial :</strong> Valentin Informatique</p>
              <p><strong>Entreprise :</strong> Valentin Loll, entrepreneur individuel (EI)</p>
              <p><strong>SIRET :</strong> 844 862 102 00036</p>
              <p><strong>Directeur de la publication :</strong> Valentin Loll</p>
              <p><strong>Adresse :</strong> 6 Faubourg de Besançon, 25200 Montbéliard, France</p>
              <p><strong>Téléphone :</strong> <a href="tel:0666278108" className="text-orange-700 underline hover:text-orange-900">06 66 27 81 08</a></p>
              <p><strong>Email :</strong> <a href="mailto:contact@valentin-informatique.com" className="text-orange-700 underline hover:text-orange-900">contact@valentin-informatique.com</a></p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Hébergement</h2>
            <p className="text-gray-700">
              Ce site est hébergé par Vercel Inc., 340 Pine Street, Suite 701, San Francisco, CA 94104, USA.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Propriété intellectuelle</h2>
            <p className="text-gray-700 leading-relaxed">
              L&apos;ensemble du contenu de ce site (textes, images, logos) est la propriété de Valentin Informatique.
              Toute reproduction, même partielle, est interdite sans autorisation préalable.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Données personnelles</h2>
            <p className="text-gray-700 leading-relaxed">
              Les données collectées via le formulaire de contact (nom, email, téléphone, message) sont utilisées
              uniquement pour traiter votre demande. Elles nous sont transmises par e-mail via le service Resend
              (États-Unis). Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
              rectification et de suppression de vos données. Pour exercer ce droit, contactez-nous à{" "}
              <a href="mailto:contact@valentin-informatique.com" className="text-orange-700 underline hover:text-orange-900">
                contact@valentin-informatique.com
              </a>
              .
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Cookies</h2>
            <p className="text-gray-700 leading-relaxed">
              Ce site peut utiliser des cookies fonctionnels nécessaires au bon fonctionnement du site.
              Aucun cookie publicitaire n&apos;est utilisé.
              La carte Google Maps ne se charge que si vous cliquez sur « Afficher la carte » : Google peut alors
              recevoir votre adresse IP et déposer ses propres cookies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Responsabilité</h2>
            <p className="text-gray-700 leading-relaxed">
              Valentin Informatique s&apos;efforce d&apos;assurer l&apos;exactitude des informations publiées sur ce site,
              mais ne peut garantir leur exhaustivité ou leur mise à jour constante. Valentin Informatique ne
              saurait être tenu responsable de l&apos;utilisation faite des informations contenues sur ce site.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
