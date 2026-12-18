"use client";
import { motion, useSpring, useReducedMotion } from "motion/react";
export default function Float({ children }: { children: React.ReactNode }) {
  const x = useSpring(0),
    y = useSpring(0),
    reduce = useReducedMotion();
  return (
    <motion.div
      className="stage"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        y.set(((e.clientY - r.top) / r.height - 0.5) * 12);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
