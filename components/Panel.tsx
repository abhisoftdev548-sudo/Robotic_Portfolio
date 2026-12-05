"use client";
import { useRef } from "react";
import { panels } from "@/lib/panels";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

export default function Panel({ panel, children }: { panel: (typeof panels)[number]; children: React.ReactNode }) {
  const { id, title, hint, side } = panel;
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.matchMedia().add(MOTION_OK, () => {
      section.querySelectorAll<HTMLElement>("[data-section-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 85%", once: true },
        });
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id={id} data-side={side} className="min-h-[70svh] border-t border-line py-16 sm:py-24">
      <div className="wrap">
        {/* The robot stands on the empty side. No overflow clipping here, so sticky cards work. */}
        <div className={`lg:w-[68%] ${side === "left" ? "lg:ml-auto" : ""}`}>
          <header data-section-reveal>
            <div>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
              <p className="mt-3 text-lg text-muted">{hint}</p>
            </div>
          </header>
          <div data-section-reveal className="pt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}
