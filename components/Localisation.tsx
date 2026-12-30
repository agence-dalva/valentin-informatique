import AnimatedSection from "./AnimatedSection";
import Carte from "./Carte";
import Horaires from "./Horaires";

export default function Localisation() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-orange-700 font-semibold text-sm uppercase tracking-widest mb-3">Itinéraire</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Nous trouver</h2>
          <p className="text-gray-500 mt-3">6 Faubourg de Besançon, 25200 Montbéliard</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatedSection direction="left">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 h-full">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-700">🕐</span>
                Horaires d&apos;ouverture
              </h3>
              <Horaires />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="rounded-2xl overflow-hidden shadow-lg h-full min-h-[400px]">
              <Carte />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
