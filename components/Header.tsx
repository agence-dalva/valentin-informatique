"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Menu, X, ExternalLink } from "lucide-react";

const navLinks = [
  { href: "/", label: "Accueil", external: false },
  { href: "/services", label: "Services", external: false },
  { href: "https://www.agence-dalva.fr", label: "Agence Dalva", external: true },
  { href: "/galerie", label: "Galerie", external: false },
  { href: "/#Contact", label: "Contact", external: false },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-white shadow-sm"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="flex items-center">
            <Image
              src="/Logo Valentin Informatiquev2.png"
              alt="Valentin Informatique"
              width={170}
              height={22}
              className="object-contain"
              preload
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.slice(0, -1).map((link) =>
              link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative text-gray-600 hover:text-orange-700 font-medium transition-colors duration-200 text-sm group inline-flex items-center gap-1"
                >
                  {link.label}
                  <ExternalLink size={12} className="opacity-60" />
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-700 group-hover:w-full transition-all duration-300" />
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-gray-600 hover:text-orange-700 font-medium transition-colors duration-200 text-sm group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-700 group-hover:w-full transition-all duration-300" />
                </Link>
              )
            )}
            <Link
              href="/#Contact"
              className="bg-orange-700 hover:bg-orange-800 text-white font-semibold text-sm px-5 py-2 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-orange-200"
            >
              Contact
            </Link>
          </nav>

          <button
            className="md:hidden p-2 text-gray-600 hover:text-orange-700 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-orange-700 font-medium py-3 px-3 rounded-lg hover:bg-orange-50 transition-all inline-flex items-center gap-2"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                    <ExternalLink size={14} className="opacity-60" />
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-gray-700 hover:text-orange-700 font-medium py-3 px-3 rounded-lg hover:bg-orange-50 transition-all"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
