"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Mood = "idle" | "happy" | "surprised" | "wink";
export type Input = { x: number; y: number; lean: number; hover: boolean; mood: Mood; since: number };

const VIOLET = "#8B5CF6";

/** Studio reflections generated locally, so no HDR file is downloaded. */
function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.55;
    return () => { scene.environment = null; env.dispose(); pmrem.dispose(); };
  }, [gl, scene]);
  return null;
}

export default function Robot({ input, reduced }: { input: React.RefObject<Input>; reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const smile = useRef<THREE.Mesh>(null);
  const born = useRef<number | null>(null);

  const m = useMemo(() => ({
    shell: new THREE.MeshPhysicalMaterial({ color: "#f2f2f4", metalness: 0.15, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.18 }),
    silver: new THREE.MeshStandardMaterial({ color: "#a1a1aa", metalness: 0.95, roughness: 0.3 }),
    visor: new THREE.MeshStandardMaterial({ color: "#080808", metalness: 0, roughness: 0.55, envMapIntensity: 0.15 }),
    eye: new THREE.MeshBasicMaterial({ color: VIOLET, toneMapped: false }),
  }), []);
  const g = useMemo(() => ({
    head: new RoundedBoxGeometry(2, 1.5, 1.5, 8, 0.62),
    visor: new RoundedBoxGeometry(1.62, 0.92, 0.3, 6, 0.14),
  }), []);
  useEffect(() => () => { Object.values(m).forEach((x) => x.dispose()); Object.values(g).forEach((x) => x.dispose()); }, [m, g]);

  useFrame(({ clock }, dt) => {
    const s = input.current;
    const t = clock.elapsedTime;
    born.current ??= t;
    const r = root.current!, h = head.current!, e = eyes.current!;
    const k = reduced ? 1 : 1 - Math.exp(-dt * 7);
    const to = THREE.MathUtils.lerp;
    const move = reduced ? 0 : 1;

    // entrance
    const p = reduced ? 1 : Math.min(1, (t - born.current) / 1.4);
    const ease = 1 - Math.pow(1 - p, 3);
    // click reaction: a hop, plus a full spin for "happy"
    const age = (performance.now() - s.since) / 1000;
    const reacting = s.mood !== "idle" && age < 1.4;
    const mood: Mood = reacting ? s.mood : "idle";
    const jump = reacting && age < 0.7 ? Math.sin((age / 0.7) * Math.PI) * 0.22 * move : 0;
    const spin = mood === "happy" && age < 0.9 ? (1 - Math.pow(1 - age / 0.9, 3)) * Math.PI * 2 * move : 0;

    r.position.y = (1 - ease) * -2.5 + Math.sin(t * 1.4) * 0.09 * move + jump;
    r.scale.setScalar((0.7 + 0.3 * ease) * (s.hover ? 1.03 : 1));
    r.rotation.y = spin + s.lean * 0.7;
    r.rotation.z = to(r.rotation.z, -s.lean * 0.28, k); // leans into the direction it travels
    body.current!.rotation.y = to(body.current!.rotation.y, s.x * 0.2 * move, k);

    h.rotation.y = to(h.rotation.y, s.x * 0.55 * move, k);
    h.rotation.x = to(h.rotation.x, -s.y * 0.3 * move, k);
    h.rotation.z = to(h.rotation.z, (s.hover ? 0.09 : Math.sin(t * 0.7) * 0.02) * move, k);
    e.position.x = to(e.position.x, s.x * 0.12 * move, k);
    e.position.y = to(e.position.y, s.y * 0.08 * move, k);

    const blink = !reduced && t % 4.2 < 0.13 ? 0.1 : 1;
    let ly = blink, ry = blink, w = 1;
    if (mood === "happy") { ly = ry = 0.3; w = 1.25; }
    else if (mood === "surprised") { ly = ry = 1.35; w = 1.2; }
    else if (mood === "wink") { ly = 0.1; ry = 1; }
    else if (s.hover) { ly = ry = blink * 1.12; }
    left.current!.scale.set(w, ly, 1);
    right.current!.scale.set(w, ry, 1);
    smile.current!.scale.setScalar(to(smile.current!.scale.x, mood === "surprised" ? 0.55 : s.hover || mood !== "idle" ? 1.3 : 1, k));

    const wave = mood === "wink" ? 2.2 + Math.sin(t * 14) * 0.25 : 0.18 + Math.sin(t * 1.4) * 0.05 * move;
    armR.current!.rotation.z = to(armR.current!.rotation.z, wave, k);
    armL.current!.rotation.z = to(armL.current!.rotation.z, -0.18 - Math.sin(t * 1.4) * 0.05 * move, k);
  });

  return (
    <>
      <Studio />
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <directionalLight position={[-5, 1, -3]} intensity={2.2} color={VIOLET} />
      <group ref={root}>
        <group ref={head} position={[0, 0.62, 0]}>
          <mesh geometry={g.head} material={m.shell} />
          <mesh geometry={g.visor} material={m.visor} position={[0, -0.02, 0.66]} />
          <group position={[0, 0.05, 0.84]}>
            <group ref={eyes}>
              {[left, right].map((ref, i) => (
                <group key={i} ref={ref} position={[i ? 0.34 : -0.34, 0, 0]}>
                  <mesh material={m.eye} scale={[1, 1.15, 0.25]}><sphereGeometry args={[0.15, 32, 32]} /></mesh>
                </group>
              ))}
              <mesh ref={smile} material={m.eye} position={[0, -0.25, 0]} rotation={[0, 0, Math.PI * 1.2]}>
                <torusGeometry args={[0.11, 0.018, 8, 24, Math.PI * 0.6]} />
              </mesh>
            </group>
          </group>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 1.02, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <mesh material={m.silver}><cylinderGeometry args={[0.3, 0.3, 0.18, 40]} /></mesh>
              <mesh material={m.eye} position={[0, -side * 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.18, 0.022, 8, 40]} /></mesh>
            </group>
          ))}
          <mesh material={m.silver} position={[0, 0.86, 0]}><cylinderGeometry args={[0.03, 0.03, 0.26, 12]} /></mesh>
          <mesh material={m.eye} position={[0, 1.04, 0]}><sphereGeometry args={[0.08, 20, 20]} /></mesh>
        </group>

        <group ref={body}>
          <mesh material={m.silver} position={[0, -0.22, 0]}><cylinderGeometry args={[0.24, 0.3, 0.24, 32]} /></mesh>
          <mesh material={m.shell} position={[0, -0.9, 0]} scale={[1, 1, 0.8]}><capsuleGeometry args={[0.55, 0.25, 12, 40]} /></mesh>
          <mesh material={m.visor} position={[0, -0.78, 0.455]}><circleGeometry args={[0.17, 40]} /></mesh>
          <mesh material={m.eye} position={[0, -0.78, 0.47]}><torusGeometry args={[0.11, 0.02, 8, 40]} /></mesh>
          {[-1, 1].map((side) => (
            <group key={side} ref={side < 0 ? armL : armR} position={[side * 0.68, -0.55, 0]}>
              <mesh material={m.silver}><sphereGeometry args={[0.15, 24, 24]} /></mesh>
              <mesh material={m.shell} position={[side * 0.06, -0.43, 0]}><capsuleGeometry args={[0.14, 0.42, 8, 24]} /></mesh>
              <mesh material={m.silver} position={[side * 0.08, -0.86, 0]}><sphereGeometry args={[0.13, 24, 24]} /></mesh>
            </group>
          ))}
          <mesh material={m.silver} position={[0, -1.68, 0]}><cylinderGeometry args={[0.28, 0.14, 0.2, 32]} /></mesh>
          <mesh material={m.eye} position={[0, -1.84, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.2, 0.022, 8, 40]} /></mesh>
        </group>
      </group>
    </>
  );
}
