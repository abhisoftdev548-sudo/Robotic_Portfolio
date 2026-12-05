"use client";
import { Component, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Robot, { type Input, type Mood } from "./Robot";

const MOODS: Mood[] = ["happy", "wink", "surprised"];

class Boundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

/** The robot floats above the page and travels with you from section to section. */
export default function RobotStage() {
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<Input>({ x: 0, y: 0, lean: 0, hover: false, mood: "idle", since: 0 });
  const clicks = useRef(0);
  const [reduced, setReduced] = useState(false);
  const [, redraw] = useState(0);

  const react = () => {
    input.current.mood = MOODS[clicks.current++ % MOODS.length];
    input.current.since = performance.now();
    if (reduced) { redraw((n) => n + 1); setTimeout(() => redraw((n) => n + 1), 1500); }
  };

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(still);
    const pos = { x: 0, y: 0, s: 1, ready: false };
    let section = "", raf = 0, last = performance.now();
    const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener("pointermove", move, { passive: true });

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const el = box.current!;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const w = el.offsetWidth, h = el.offsetHeight;
      const home = document.querySelector("[data-robot-home]")!.getBoundingClientRect();
      let current: HTMLElement | null = null;
      for (const s of document.querySelectorAll<HTMLElement>("section[data-side]"))
        if (s.getBoundingClientRect().top < innerHeight * 0.55) current = s;

      const wide = innerWidth >= 1024;
      let x: number, y: number, s: number;
      if (!current) { // hero: centred in its free space
        x = home.left + home.width / 2; y = home.top + home.height / 2;
        s = wide ? Math.min(1.05, home.height / h) : Math.min(1, home.height / h, (home.width * 1.15) / w);
      } else if (wide) { // beside the open content
        const edge = Math.max(0, (innerWidth - 1152) / 2);
        const side = edge + Math.min(innerWidth, 1152) * 0.16;
        x = current.dataset.side === "left" ? side : innerWidth - side;
        y = innerHeight * 0.55; s = 0.8;
      } else { // small screens: a little companion in the corner
        s = 105 / w; x = innerWidth - 30; y = innerHeight - (h * s) / 2 - 8;
      }
      const k = still || !pos.ready ? 1 : 1 - Math.exp(-dt * 4);
      const dx = (x - pos.x) * k;
      pos.x += dx; pos.y += (y - pos.y) * k; pos.s += (s - pos.s) * k; pos.ready = true;
      el.style.transform = `translate3d(${pos.x - w / 2}px, ${pos.y - h / 2}px, 0) scale(${pos.s})`;
      // Step aside for the big name at the bottom of the page.
      const finale = document.querySelector("[data-finale]")?.getBoundingClientRect();
      const hide = !!finale && finale.top < innerHeight * 0.8;
      el.style.opacity = hide ? "0" : "1";
      el.style.visibility = hide ? "hidden" : "visible";
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      input.current.x = clamp((mouse.x - pos.x) / (innerWidth / 2));
      input.current.y = clamp((pos.y - mouse.y) / (innerHeight / 2));
      input.current.lean = still ? 0 : clamp(dx / 18);
      const id = current?.id ?? "home";
      if (section && id !== section) react(); // a little reaction on arriving somewhere new
      section = id;
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={box} className="pointer-events-none fixed left-0 top-0 z-40 h-[600px] w-[440px] opacity-0 transition-opacity duration-300">
      <Boundary>
        <Canvas resize={{ offsetSize: true }} dpr={[1, 1.75]} camera={{ position: [0, 0, 6.9], fov: 35 }} gl={{ alpha: true, antialias: true }}
          frameloop={reduced ? "demand" : "always"} aria-hidden="true" style={{ pointerEvents: "none" }}>
          <group position={[0, 0.2, 0]}><Robot input={input} reduced={reduced} /></group>
        </Canvas>
      </Boundary>
      {/* Only the robot's body is clickable, so the page around it stays usable. */}
      <button type="button" onClick={react} aria-label="Interact with the robot"
        onPointerEnter={() => { input.current.hover = true; }}
        onPointerLeave={() => { input.current.hover = false; }}
        className="pointer-events-auto absolute left-[27%] top-[18%] h-[64%] w-[46%] cursor-pointer" />
    </div>
  );
}
