"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useScroll, useReducedMotion } from "framer-motion";

/** Scroll progress bar + a ring that trails the mouse and grows over clickable things. */
export default function Effects() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 30 }), sy = useSpring(y, { stiffness: 350, damping: 30 });
  const [mouse, setMouse] = useState(false);
  const [over, setOver] = useState(false);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setMouse(true); x.set(e.clientX); y.set(e.clientY);
      setOver(!!(e.target as Element).closest?.("a,button,input,textarea"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  return (
    <>
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-violet" />
      {mouse && !reduce && (
        <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[65]">
          <motion.div animate={{ scale: over ? 1.8 : 1 }} className="-ml-4 -mt-4 size-8 rounded-xl border border-violet" />
        </motion.div>
      )}
    </>
  );
}
