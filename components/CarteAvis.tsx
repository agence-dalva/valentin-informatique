import { Quote } from "lucide-react";
import type { Avis } from "@/lib/avis";
import NoteGoogle from "./NoteGoogle";

export default function CarteAvis({ avis, className = "" }: { avis: Avis; className?: string }) {
  return (
    <div
      className={`relative bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-50 transition-all duration-300 ${className}`}
    >
      <Quote className="absolute top-5 right-5 text-orange-200" size={28} aria-hidden="true" />
      <NoteGoogle size={14} className="mb-4" />
      <p className="text-gray-700 text-sm leading-relaxed mb-5 italic whitespace-pre-line">« {avis.texte} »</p>
      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
        <div
          aria-hidden="true"
          className="w-10 h-10 bg-gradient-to-br from-orange-700 to-orange-800 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
        >
          {avis.nom[0]}
        </div>
        <div>
          <span className="font-semibold text-gray-900 text-sm block">{avis.nom}</span>
          <span className="text-xs text-gray-500">Avis Google</span>
        </div>
      </div>
    </div>
  );
}
