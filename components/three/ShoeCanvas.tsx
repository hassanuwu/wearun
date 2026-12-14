"use client";

import { Suspense, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, PresentationControls, useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { gsap, useGSAP } from "@/lib/gsap";

const MODEL = "/models/shoe.glb";

function Shoe() {
  const turntable = useRef<Group>(null);
  const { scene } = useGLTF(MODEL);
  // How much of the 3D world fits on screen, so the shoe fills a phone and a monitor equally well
  const { width, height } = useThree((state) => state.viewport);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useGSAP(() => {
    if (calm) return;
    // Scrolling turns the shoe from its heel to its side
    gsap.from(turntable.current!.rotation, {
      y: -Math.PI * 1.2,
      ease: "sine.out",
      scrollTrigger: { trigger: ".hero", start: "88% bottom", end: "bottom bottom", scrub: 1 },
    });
  });

  return (
    <group ref={turntable} scale={Math.min(width / 2.3, height / 1.6)}>
      {/* Drag to spin. Letting go brings back the side with the logo */}
      <PresentationControls global snap speed={1.6} polar={[-0.4, 0.5]}>
        <Float speed={calm ? 0 : 2} rotationIntensity={0.25} floatIntensity={0.35}>
          <primitive object={scene} rotation={[0.12, -1.25, 0.14]} />
        </Float>
      </PresentationControls>
    </group>
  );
}

// Draws constantly only while the shoe is on screen (live), to save battery
export default function ShoeCanvas({ live }: { live: boolean }) {
  return (
    <Canvas
      frameloop={live ? "always" : "demand"}
      dpr={[1, 1.75]}
      camera={{ fov: 28, position: [0, 0, 5] }}
      style={{ touchAction: "pan-y" }} // sideways swipes spin the shoe, up and down still scrolls the page
    >
      <Suspense fallback={null}>
        <Shoe />
        {/* One strong lamp for shape, then soft studio lights to reflect: front, above, and copper behind on the right */}
        <directionalLight position={[-2, 4, 4]} intensity={1.6} />
        <Environment resolution={256} frames={1}>
          <Lightformer intensity={4} position={[0, 4, 1]} rotation-x={Math.PI / 2} scale={[7, 3, 1]} />
          <Lightformer intensity={1.6} position={[-2, 1, 5]} scale={[6, 4, 1]} />
          <Lightformer intensity={4} color="#ffa869" position={[4, 0.5, -2]} scale={[2, 4, 1]} />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
