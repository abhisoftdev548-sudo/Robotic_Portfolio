"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { site } from "@/data/site";
import SocialLinks from "../ui/SocialLinks";
import Magnetic from "../ui/Magnetic";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from("[data-in]", { opacity: 0, y: 24, duration: 0.7, stagger: 0.1, ease: "power3.out" });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="home"
      className="wrap grid min-h-svh content-center gap-6 pb-10 pt-[88px] lg:grid-cols-[1fr_1.15fr_0.85fr] lg:items-center">
      <div className="order-2 lg:order-1">
        <p data-in className="mb-4 flex items-center gap-3 font-display text-lg font-semibold text-violet">
          <span aria-hidden="true" className="h-0.5 w-8 bg-violet" />{site.role}
        </p>
        <h1 data-in className="text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl">
          Building Modern Web Experiences from <span className="text-violet">Frontend to Backend.</span>
        </h1>
      </div>

      <div className="relative order-1 h-[52svh] min-h-[360px] lg:order-2 lg:h-[76svh]">
        <div data-robot-home className="absolute inset-x-[12%] inset-y-0" />
      </div>

      <div className="order-3">
        {site.available && (
          <p data-in className="mb-4 inline-flex items-center gap-2 rounded-xl border border-line px-3 py-1.5 text-xs">
            <span className="marker size-2 bg-violet" aria-hidden="true" />{site.availability}
          </p>
        )}
        <p data-in className="text-muted">I&apos;m {site.name}, a Full Stack Web Developer passionate about building responsive web applications, developing backend systems and creating meaningful digital experiences.</p>
        <div data-in className="mt-5 flex flex-wrap items-center gap-3">
          <Magnetic><a href="#projects" className="btn-primary">Explore My Work</a></Magnetic>
          <Magnetic><a href="#connect" className="btn-ghost">Connect With Me</a></Magnetic>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
