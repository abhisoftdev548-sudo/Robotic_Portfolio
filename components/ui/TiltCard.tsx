"use client";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function TiltCard({ children, className = "", max = 6, color = "#8B5CF6" }: { children: React.ReactNode; className?: string; max?: number; color?: string }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  return (
    <motion.article
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, ["--accent" as string]: color }}
      whileHover={{ y: -6 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
        ry.set(((e.clientX - r.left) / r.width - 0.5) * max);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * max);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
      className={`accent-card group ${className}`}
    >
      <span aria-hidden="true" className="follow" />
      {children}
    </motion.article>
  );
}
