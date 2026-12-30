"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle, Phone, Mail, MapPin } from "lucide-react";
import { envoyerMessage } from "@/app/actions";
import AnimatedSection from "./AnimatedSection";

export default function ContactForm() {
  const [form, setForm] = useState({ nom: "", email: "", telephone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");
  const [piege, setPiege] = useState("");
  const afficheA = useRef(0);

  useEffect(() => {
    afficheA.current = Date.now();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErreur("");
    try {
      const result = await envoyerMessage({ ...form, piege, duree: Date.now() - afficheA.current });
      if (result.ok) {
        setStatus("success");
        setForm({ nom: "", email: "", telephone: "", message: "" });
      } else {
        setErreur(result.error);
      }
    } catch {
      setErreur("Connexion impossible. Réessayez, ou appelez-nous au 06 66 27 81 08.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="Contact" className="py-24 px-4 bg-gray-900 text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 0% 100%, #f97316 0%, transparent 50%), radial-gradient(circle at 100% 0%, #fb923c 0%, transparent 40%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-3">Parlons-en</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Contactez-nous</h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Un projet ? Une panne ? Une question ? Envoyez-nous un message et nous vous répondrons rapidement.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <AnimatedSection direction="left" className="lg:col-span-2 space-y-6">
            {[
              { icon: Phone, label: "Téléphone", value: "06 66 27 81 08", href: "tel:0666278108" },
              { icon: Mail, label: "Email", value: "contact@valentin-informatique.com", href: "mailto:contact@valentin-informatique.com" },
              { icon: MapPin, label: "Adresse", value: "6 Faubourg de Besançon\n25200 Montbéliard", href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-gray-400 text-xs font-medium uppercase tracking-wide mb-1">{label}</p>
                  {href ? (
                    <a href={href} className="text-white font-medium hover:text-orange-400 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-white font-medium whitespace-pre-line">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="mt-4 pt-6 border-t border-white/10">
              <p className="text-gray-400 text-sm mb-3">Retrouvez-nous sur les réseaux :</p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/valentin.informatique"
                  aria-label="Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-orange-500 border border-white/10 rounded-xl flex items-center justify-center text-gray-300 hover:text-white transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/valentininformatique/"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-orange-500 border border-white/10 rounded-xl flex items-center justify-center text-gray-300 hover:text-white transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/10 border border-white/20 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                  >
                    <CheckCircle className="text-orange-400 mx-auto mb-5" size={56} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message envoyé !</h3>
                  <p className="text-gray-400 mb-8">Nous vous répondrons dans les plus brefs délais.</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-orange-400 hover:text-orange-300 font-medium hover:underline"
                  >
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="nom" className="block text-sm font-medium text-gray-300 mb-2">
                        Nom <span className="text-orange-400">*</span>
                      </label>
                      <input
                        id="nom"
                        name="nom"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        value={form.nom}
                        onChange={handleChange}
                        placeholder="Votre nom"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label htmlFor="telephone" className="block text-sm font-medium text-gray-300 mb-2">
                        Téléphone
                      </label>
                      <input
                        id="telephone"
                        name="telephone"
                        type="tel"
                        maxLength={25}
                        autoComplete="tel"
                        value={form.telephone}
                        onChange={handleChange}
                        placeholder="06 XX XX XX XX"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      E-mail <span className="text-orange-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message <span className="text-orange-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      maxLength={5000}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Décrivez votre demande..."
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition resize-none"
                    />
                  </div>
                  {/* Champ piège pour les robots, caché aux visiteurs et aux lecteurs d'écran */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="piege">Ne pas remplir</label>
                    <input
                      id="piege"
                      name="piege"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={piege}
                      onChange={(e) => setPiege(e.target.value)}
                    />
                  </div>
                  <p role="alert" className="text-sm text-red-300 empty:hidden">{erreur}</p>
                  <button
                    type="submit"
                    aria-label={loading ? "Envoi en cours" : undefined}
                    disabled={loading}
                    className="w-full bg-orange-500 hover:bg-orange-400 disabled:bg-orange-800 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={18} />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
