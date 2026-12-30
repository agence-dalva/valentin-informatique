import { Star } from "lucide-react";

/** Cinq étoiles pleines, lues « 5 étoiles sur 5 » par les lecteurs d'écran. */
export default function NoteGoogle({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <span role="img" aria-label="5 étoiles sur 5" className={`inline-flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
      ))}
    </span>
  );
}
