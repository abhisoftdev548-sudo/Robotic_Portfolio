"use client";
import { motion } from "framer-motion";
import { stack } from "@/data/stack";
import Reveal from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";
import { Icon } from "../ui/Icons";

export default function TechStack() {
  return (
    <div>
      <div>
        <div className="grid gap-5 md:grid-cols-2">
          {stack.map((c) => (
            <Reveal key={c.title} className="grid">
              <TiltCard max={12} className="p-6">
              <h3 className="mb-5 text-lg font-medium">{c.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {c.items.map((i) => (
                  <motion.li key={i.name} whileHover={{ y: -6, scale: 1.08, rotate: -2 }} style={{ ["--brand" as string]: i.color }}
                    className="flex items-center gap-2 rounded-xl border border-line bg-ink px-3 py-2 text-sm text-white transition-colors hover:border-[var(--brand)]">
                    <span className="text-[var(--brand)]"><Icon path={i.path} className="size-5" /></span>{i.name}
                  </motion.li>
                ))}
              </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
