"use client";

import { MotionConfig } from "motion/react";

/** Coupe les déplacements animés pour les visiteurs qui le demandent dans leur système. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
