"use server";

import { headers } from "next/headers";

export type ContactInput = {
  nom: string;
  email: string;
  telephone: string;
  message: string;
  /** Champ piège, invisible pour les visiteurs : seuls les robots le remplissent. */
  piege: string;
  /** Temps passé entre l'affichage du formulaire et l'envoi, en millisecondes. */
  duree: number;
};

export type ContactResult = { ok: true } | { ok: false; error: string };

const ERREUR_ENVOI =
  "Votre message n'a pas pu être envoyé. Appelez-nous au 06 66 27 81 08 ou écrivez à contact@valentin-informatique.com.";

// Limite par visiteur. La mémoire est propre à chaque instance du serveur :
// c'est un frein aux abus, pas une garantie absolue.
const FENETRE_MS = 10 * 60 * 1000;
const MAX_ENVOIS = 5;
// Limite tous visiteurs confondus : tient même si un robot change d'adresse IP.
const FENETRE_GLOBALE_MS = 60 * 60 * 1000;
const MAX_ENVOIS_GLOBAL = 30;
let envoisGlobaux: number[] = [];
const envois = new Map<string, number[]>();

function tropDEnvois(ip: string): boolean {
  const now = Date.now();
  for (const [cle, dates] of envois) {
    if (now - dates[dates.length - 1] > FENETRE_MS) envois.delete(cle);
  }
  const recents = (envois.get(ip) ?? []).filter((d) => now - d < FENETRE_MS);
  envoisGlobaux = envoisGlobaux.filter((d) => now - d < FENETRE_GLOBALE_MS);
  if (recents.length >= MAX_ENVOIS || envoisGlobaux.length >= MAX_ENVOIS_GLOBAL) return true;
  envoisGlobaux.push(now);
  envois.set(ip, [...recents, now]);
  return false;
}

function texte(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function envoyerMessage(input: ContactInput): Promise<ContactResult> {
  // Une Server Action est appelable par n'importe qui : rien de ce qui arrive n'est fiable.
  const nom = texte(input?.nom).replace(/\s+/g, " ");
  const email = texte(input?.email);
  const telephone = texte(input?.telephone);
  const message = texte(input?.message);

  if (texte(input?.piege) || typeof input?.duree !== "number" || !(input.duree >= 2000)) {
    return { ok: false, error: ERREUR_ENVOI };
  }
  if (!nom || nom.length > 100) return { ok: false, error: "Indiquez votre nom (100 caractères maximum)." };
  if (email.length > 254 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) {
    return { ok: false, error: "Indiquez une adresse e-mail valide." };
  }
  if (telephone && !/^[+\d\s().-]{6,25}$/.test(telephone)) {
    return { ok: false, error: "Indiquez un numéro de téléphone valide, ou laissez le champ vide." };
  }
  if (!message || message.length > 5000) {
    return { ok: false, error: "Écrivez votre message (5 000 caractères maximum)." };
  }

  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "inconnue";
  if (tropDEnvois(ip)) {
    return { ok: false, error: "Trop de messages envoyés. Réessayez dans quelques minutes ou appelez-nous." };
  }

  const { RESEND_API_KEY, CONTACT_EMAIL_TO, CONTACT_EMAIL_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_EMAIL_TO || !CONTACT_EMAIL_FROM) {
    console.error("Formulaire de contact : configuration Resend incomplète.");
    return { ok: false, error: ERREUR_ENVOI };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_EMAIL_FROM,
        to: [CONTACT_EMAIL_TO],
        reply_to: email,
        subject: `Message du site : ${nom}`,
        text: `Nom : ${nom}\nE-mail : ${email}\nTéléphone : ${telephone || "non indiqué"}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // Statut et code d'erreur seuls : aucune donnée personnelle dans les journaux.
      const detail: { name?: unknown } | null = await res.json().catch(() => null);
      console.error(`Formulaire de contact : Resend a répondu ${res.status} (${texte(detail?.name) || "sans détail"}).`);
      return { ok: false, error: ERREUR_ENVOI };
    }
    return { ok: true };
  } catch {
    console.error("Formulaire de contact : Resend est injoignable.");
    return { ok: false, error: ERREUR_ENVOI };
  }
}
