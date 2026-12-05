"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { site } from "@/data/site";

const COLORS = ["#8B5CF6", "#22D3EE", "#34D399", "#FBBF24", "#FB7185"];

/** Giant name: letters jump and take colour near the pointer; click or tap to scatter them. */
export default function BigName() {
  const ref = useRef<HTMLDivElement>(null);
  const letters = site.brand.toUpperCase().split("");
  const all = () => Array.from(ref.current!.querySelectorAll<HTMLElement>("[data-l]"));
  const motionOk = () => window.matchMedia(MOTION_OK).matches;

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from("[data-wrap]", {
        yPercent: 120, rotate: 25, opacity: 0, duration: 1.1, stagger: 0.08, ease: "back.out(1.8)",
        scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none reset" },
      });
    });
  }, { scope: ref });

  const follow = (e: React.PointerEvent) => {
    all().forEach((el, i) => {
      // Measure the still wrapper so a moving letter doesn't change its own distance.
      const r = el.parentElement!.getBoundingClientRect();
      const near = Math.max(0, 1 - Math.abs(e.clientX - (r.left + r.width / 2)) / (r.width * 2.2));
      const move = motionOk();
      gsap.to(el, {
        y: move ? -near * r.height * 0.28 : 0, scaleY: move ? 1 + near * 0.25 : 1, rotate: move ? (i % 2 ? 8 : -8) * near : 0,
        color: near > 0.25 ? COLORS[i % COLORS.length] : "#FFFFFF", duration: 0.35, overwrite: "auto",
      });
    });
  };
  const reset = () => gsap.to(all(), { x: 0, y: 0, scaleY: 1, rotate: 0, color: "#FFFFFF", duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: true });
  const burst = () => {
    if (!motionOk()) return;
    all().forEach((el, i) => {
      gsap.timeline()
        .to(el, { x: gsap.utils.random(-60, 60), y: gsap.utils.random(-140, 40), rotate: gsap.utils.random(-180, 180), color: COLORS[i % COLORS.length], duration: 0.45, ease: "power3.out", overwrite: true })
        .to(el, { x: 0, y: 0, rotate: 0, color: "#FFFFFF", duration: 1.1, ease: "elastic.out(1, 0.5)" });
    });
  };

  return (
    <div ref={ref} data-finale onPointerMove={follow} onPointerLeave={reset} onPointerDown={burst}
      className="cursor-pointer select-none overflow-hidden border-t border-line pb-6 pt-28">
      <p className="sr-only">{site.brand}</p>
      <div aria-hidden="true" className="flex justify-center px-3 font-display font-bold leading-none" style={{ fontSize: `${145 / letters.length}vw` }}>
        {letters.map((l, i) => (
          <span key={i} data-wrap className="inline-block">
            <span data-l className="inline-block origin-bottom">{l}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
