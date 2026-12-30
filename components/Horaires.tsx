"use client";

import { useSyncExternalStore } from "react";

const horaires = [
  { jour: "Lundi", heures: "Fermé", ferme: true },
  { jour: "Mardi", heures: "10h00 – 17h30", ferme: false },
  { jour: "Mercredi", heures: "10h00 – 17h30", ferme: false },
  { jour: "Jeudi", heures: "10h00 – 17h30", ferme: false },
  { jour: "Vendredi", heures: "10h00 – 17h30", ferme: false },
  { jour: "Samedi", heures: "10h00 – 15h00", ferme: false },
  { jour: "Dimanche", heures: "Fermé", ferme: true },
];

const subscribe = () => () => {};
const jourActuel = () =>
  new Intl.DateTimeFormat("fr-FR", { weekday: "long", timeZone: "Europe/Paris" }).format(new Date());

export default function Horaires() {
  // Calculé dans le navigateur : la page est générée à l'avance, le jour serait sinon figé.
  const aujourdhui = useSyncExternalStore(subscribe, jourActuel, () => null);

  return (
    <div className="space-y-2">
      {horaires.map((h) => {
        const isToday = h.jour.toLowerCase() === aujourdhui;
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
                <span className="ml-2 text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full">Aujourd&apos;hui</span>
              )}
            </span>
            <span className={`text-sm font-medium ${h.ferme ? "text-red-400" : isToday ? "text-orange-600" : "text-gray-600"}`}>
              {h.heures}
            </span>
          </div>
        );
      })}
    </div>
  );
}
