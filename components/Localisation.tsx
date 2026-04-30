import AnimatedSection from "./AnimatedSection";

const horaires = [
  { jour: "Lundi", heures: "Fermé", ferme: true },
  { jour: "Mardi", heures: "10h00 – 17h30", ferme: false },
  { jour: "Mercredi", heures: "10h00 – 17h30", ferme: false },
  { jour: "Jeudi", heures: "10h00 – 17h30", ferme: false },
  { jour: "Vendredi", heures: "10h00 – 17h30", ferme: false },
  { jour: "Samedi", heures: "10h00 – 15h00", ferme: false },
  { jour: "Dimanche", heures: "Fermé", ferme: true },
];

function isCurrentDay(jour: string): boolean {
  const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  return jours[new Date().getDay()] === jour;
}

export default function Localisation() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">Itinéraire</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Nous trouver</h2>
          <p className="text-gray-500 mt-3">6 Faubourg de Besançon, 25200 Montbéliard</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatedSection direction="left">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 h-full">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-500">🕐</span>
                Horaires d'ouverture
              </h3>
              <div className="space-y-2">
                {horaires.map((h) => {
                  const isToday = isCurrentDay(h.jour);
                  return (
                    <div
                      key={h.jour}
                      className={`flex justify-between items-center py-2.5 px-4 rounded-xl transition-colors ${
                        isToday ? "bg-orange-50 border border-orange-200" : "hover:bg-gray-100"
                      }`}
                    >
                      <span className={`font-medium ${isToday ? "text-orange-600" : "text-gray-800"}`}>
                        {h.jour}
                        {isToday && (
                          <span className="ml-2 text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full">Aujourd'hui</span>
                        )}
                      </span>
                      <span className={`text-sm font-medium ${h.ferme ? "text-red-400" : isToday ? "text-orange-600" : "text-gray-600"}`}>
                        {h.heures}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="rounded-2xl overflow-hidden shadow-lg h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2684.0!2d6.7987!3d47.5104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479191e3b9c5a5b3%3A0x0!2s6+Faubourg+de+Besan%C3%A7on%2C+25200+Montb%C3%A9liard!5e0!3m2!1sfr!2sfr!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte Valentin Informatique"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
