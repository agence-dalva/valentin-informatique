"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const chargerAnimations = () => import("@/lib/motion-features").then((mod) => mod.default);

/**
 * Charge le moteur d'animation à part pour alléger les pages, et coupe les
 * déplacements animés pour les visiteurs qui le demandent dans leur système.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={chargerAnimations} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
