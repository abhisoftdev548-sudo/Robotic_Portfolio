"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { nav, site } from "@/data/site";
import SocialLinks from "./ui/SocialLinks";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      let current = nav[0].id;
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = nav[nav.length - 1].id;
      setActive(current);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink">
      <nav aria-label="Main" className="wrap flex h-[72px] items-center justify-between">
        <a href="#home" className="font-display text-lg font-bold">{site.brand}<span className="text-violet">.</span></a>
        <ul className="hidden gap-1 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? "location" : undefined}
                className={`relative block px-4 py-2 text-sm transition-colors hover:text-white ${active === n.id ? "text-white" : "text-muted"}`}>
                {n.label}
                {active === n.id && <motion.span layoutId="nav-mark" className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-violet" />}
              </a>
            </li>
          ))}
        </ul>
        <SocialLinks className="hidden md:flex" />
        <button className="btn border-line px-4 py-2 md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="border-t border-line bg-ink md:hidden">
            <ul className="wrap py-3">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block py-3 ${active === n.id ? "text-violet" : "text-white"}`}>{n.label}</a>
                </li>
              ))}
            </ul>
            <SocialLinks className="wrap pb-5" />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
