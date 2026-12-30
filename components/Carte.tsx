"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/** Google Maps ne se charge qu'après un clic : aucune donnée n'est envoyée à Google avant. */
export default function Carte() {
  const [visible, setVisible] = useState(false);

  if (visible) {
    return (
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2684.0!2d6.7987!3d47.5104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479191e3b9c5a5b3%3A0x0!2s6+Faubourg+de+Besan%C3%A7on%2C+25200+Montb%C3%A9liard!5e0!3m2!1sfr!2sfr!4v1700000000000"
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: "400px" }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title="Carte Valentin Informatique"
      />
    );
  }

  return (
    <div className="h-full min-h-[400px] bg-gray-100 flex flex-col items-center justify-center text-center p-8">
      <MapPin size={40} className="text-orange-700 mb-4" />
      <p className="font-semibold text-gray-900">6 Faubourg de Besançon, 25200 Montbéliard</p>
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="mt-5 bg-orange-700 hover:bg-orange-800 text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors"
      >
        Afficher la carte
      </button>
      <p className="text-gray-600 text-xs mt-3 max-w-xs">
        La carte est fournie par Google, qui peut alors recevoir votre adresse IP et déposer des cookies.
      </p>
    </div>
  );
}
