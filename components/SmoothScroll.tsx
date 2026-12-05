"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToSection, SCROLL_EVENT } from "@/lib/panels";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis();
    const tick = (time: number) => lenis?.raf(time * 1000);
    if (lenis) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(tick); }

    const scroll = (e: Event) => {
      const el = document.getElementById((e as CustomEvent<string>).detail);
      if (!el) return;
      if (lenis) { lenis.resize(); lenis.scrollTo(el, { duration: 1.4 }); }
      else el.scrollIntoView();
    };
    // Every in-page link (navbar, hero, footer) scrolls the same way.
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (!id || id === "main") return;
      e.preventDefault();
      scrollToSection(id);
    };
    window.addEventListener(SCROLL_EVENT, scroll);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener(SCROLL_EVENT, scroll);
      document.removeEventListener("click", click);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
