"use client";
import { motion, useReducedMotion } from "framer-motion";

type Dir = "up" | "down" | "left" | "right";
const offset: Record<Dir, { x: number; y: number }> = {
  up: { x: 0, y: 32 }, down: { x: 0, y: -32 }, left: { x: -32, y: 0 }, right: { x: 32, y: 0 },
};

export function Reveal({ children, delay = 0, className, direction = "up" }: { children: React.ReactNode; delay?: number; className?: string; direction?: Dir }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}
// kept so ported pages keep their original import name
export const FadeInSection = Reveal;
