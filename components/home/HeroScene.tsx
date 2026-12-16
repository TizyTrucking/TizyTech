"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";

export type SceneStage = "logo" | "laptop" | "none";

const MARK_W = 2.1;
const MARK_H = MARK_W * (1066 / 960);

/** Stage "logo": the real Tizy Tech Z-ribbon as stacked layers (depth), brackets pulsing in front. */
function LogoCore({ group }: { group: React.RefObject<THREE.Group> }) {
  const [main, left, right] = useTexture(["/brand/tizy-mark-main.png", "/brand/tizy-bracket-left.png", "/brand/tizy-bracket-right.png"]);
  [main, left, right].forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; });
  const brackets = useRef<THREE.Group>(null);
  const wobble = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (wobble.current) wobble.current.rotation.y = Math.sin(t * 0.7) * 0.55;
    if (brackets.current) brackets.current.position.z = 0.3 + Math.sin(t * 2) * 0.04;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.1} floatIntensity={0.4}>
        <group ref={wobble}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <mesh key={i} position={[0, 0, -i * 0.03]}>
              <planeGeometry args={[MARK_W, MARK_H]} />
              <meshBasicMaterial map={main} color="#1a2fb0" transparent alphaTest={0.05} toneMapped={false} />
            </mesh>
          ))}
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[MARK_W, MARK_H]} />
            <meshBasicMaterial map={main} transparent alphaTest={0.05} toneMapped={false} />
          </mesh>
          <group ref={brackets} position={[0, 0, 0.3]}>
            {[left, right].map((tex, i) => (
              <mesh key={i}>
                <planeGeometry args={[MARK_W, MARK_H]} />
                <meshBasicMaterial map={tex} transparent alphaTest={0.05} toneMapped={false} />
              </mesh>
            ))}
          </group>
        </group>
      </Float>
    </group>
  );
}

/** Stage "laptop": floating laptop with holographic dashboard and glass widgets. */
function LaptopScene({ group }: { group: React.RefObject<THREE.Group> }) {
  const screen = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 320;
    const g = c.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 512, 320);
    grad.addColorStop(0, "#0A2647"); grad.addColorStop(1, "#04152D");
    g.fillStyle = grad; g.fillRect(0, 0, 512, 320);
    g.fillStyle = "rgba(86,180,233,0.9)";
    [60, 110, 80, 150, 120, 180, 140].forEach((h, i) => g.fillRect(40 + i * 34, 280 - h, 22, h));
    g.strokeStyle = "#CBE3F5"; g.lineWidth = 3; g.beginPath();
    [200, 170, 185, 120, 135, 80, 95].forEach((y, i) => (i ? g.lineTo(280 + i * 32, y) : g.moveTo(280, y)));
    g.stroke();
    g.fillStyle = "rgba(255,255,255,0.14)"; g.fillRect(280, 30, 200, 36); g.fillRect(40, 30, 200, 36);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  return (
    <group ref={group} scale={0} rotation={[0.1, -0.5, 0]}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
        <RoundedBox args={[3.1, 0.12, 2]} radius={0.05} position={[0, -0.6, 0]}><meshStandardMaterial color="#c9d6e2" metalness={0.9} roughness={0.25} /></RoundedBox>
        <group position={[0, -0.54, -1]} rotation={[-0.22, 0, 0]}>
          <RoundedBox args={[3.1, 2, 0.08]} radius={0.05} position={[0, 1, 0]}><meshStandardMaterial color="#0A2647" metalness={0.85} roughness={0.3} /></RoundedBox>
          <mesh position={[0, 1, 0.05]}><planeGeometry args={[2.9, 1.8]} /><meshBasicMaterial map={screen} toneMapped={false} /></mesh>
        </group>
        {[[-2.0, 1.2, 0.6], [2.0, 0.6, 0.8], [1.6, 1.9, -0.2]].map((pos, i) => (
          <Float key={i} speed={2 + i * 0.4} floatIntensity={1.2}>
            <RoundedBox args={[0.9, 0.55, 0.04]} radius={0.06} position={pos as [number, number, number]}>
              <meshPhysicalMaterial color="#DDF0FC" transparent opacity={0.55} roughness={0.1} clearcoat={1} />
            </RoundedBox>
          </Float>
        ))}
        {[[-1.4, 2.0, 0.3], [2.3, 1.4, 0.2], [-2.3, 0.2, 0.2]].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]}><sphereGeometry args={[0.07, 16, 16]} /><meshStandardMaterial color="#56B4E9" emissive="#56B4E9" emissiveIntensity={2} /></mesh>
        ))}
      </Float>
    </group>
  );
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function useScrollProgress() {
  const p = useRef(0);
  useEffect(() => {
    const on = () => { p.current = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9))); };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return p;
}

/** Logo is shown while the timed sequence is on its logo step; scrolling scrubs logo -> laptop + camera orbit/zoom. */
function Rig({ stage }: { stage: SceneStage }) {
  const stageRef = useRef(stage);
  stageRef.current = stage;
  const progress = useScrollProgress();
  const core = useRef<THREE.Group>(null);
  const laptop = useRef<THREE.Group>(null);
  const cs = useRef(0);
  const ls = useRef(0);

  useFrame(({ camera, clock }, d) => {
    const p = progress.current;
    const logoWanted = stageRef.current === "logo" ? 1 : 0;
    cs.current = THREE.MathUtils.damp(cs.current, logoWanted * (1 - smooth(0.12, 0.5, p)), 6, d);
    ls.current = THREE.MathUtils.damp(ls.current, smooth(0.35, 0.8, p), 6, d);
    if (core.current) {
      core.current.scale.setScalar(Math.max(0.0001, cs.current));
      core.current.visible = cs.current > 0.01;
    }
    if (laptop.current) {
      laptop.current.scale.setScalar(Math.max(0.0001, ls.current * 0.78));
      laptop.current.visible = ls.current > 0.01;
    }
    camera.position.x = Math.sin(p * Math.PI) * 1.1 + Math.sin(clock.getElapsedTime() * 0.4) * 0.3 * (1 - p);
    camera.position.z = 7.4 - p * 1.4;
    camera.lookAt(0, 0.1, 0);
  });

  return (<><LogoCore group={core} /><LaptopScene group={laptop} /></>);
}

export default function HeroScene({ active, stage }: { active: boolean; stage: SceneStage }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.2, 7.4], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -1, 3]} intensity={18} color="#56B4E9" />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2} position={[-6, 1, 2]} scale={[3, 8, 1]} color="#CBE3F5" />
        <Lightformer form="rect" intensity={2} position={[6, 0, 2]} scale={[3, 8, 1]} color="#56B4E9" />
      </Environment>
      <Suspense fallback={null}><Rig stage={stage} /></Suspense>
    </Canvas>
  );
}
