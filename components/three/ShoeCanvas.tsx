"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, PresentationControls, useGLTF } from "@react-three/drei";
import { Color, MathUtils, type Group, type Mesh, type MeshStandardMaterial } from "three";
import { GlassBackdrop } from "@/components/three/GlassBackdrop";
import { apexRunner } from "@/data/products";
import { gsap, useGSAP } from "@/lib/gsap";

const MODEL = "/models/shoe.glb";
const COUNT = apexRunner.length;

// Values for a shoe 0, 1, 2 and 3 places away from the middle
const SCALE = [1, 0.62, 0.45, 0];
const BRIGHTNESS = [1, 0.4, 0.22, 0];

function along(values: number[], distance: number) {
  const i = Math.floor(distance);
  return MathUtils.lerp(values[i], values[Math.min(i + 1, 3)], distance - i);
}

// One copy of the shoe, painted: only light, colorless parts take the tint, so the gum sole and dark collar stay
function usePaintedShoe(tint: string) {
  const { scene } = useGLTF(MODEL);
  return useMemo(() => {
    const brightness = { value: 1 };
    const shoe = scene.clone();
    shoe.traverse((part) => {
      const mesh = part as Mesh;
      if (!mesh.isMesh) return;
      const material = (mesh.material as MeshStandardMaterial).clone();
      material.onBeforeCompile = (shader) => {
        shader.uniforms.tint = { value: new Color(tint) };
        shader.uniforms.brightness = brightness;
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform vec3 tint;\nuniform float brightness;")
          .replace(
            "#include <map_fragment>",
            `#include <map_fragment>
            float high = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
            float low = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
            float paint = smoothstep(0.12, 0.35, high) * (1.0 - smoothstep(0.3, 0.55, (high - low) / high));
            diffuseColor.rgb *= mix(vec3(1.0), tint, paint);`,
          )
          .replace("#include <opaque_fragment>", "outgoingLight *= brightness;\n#include <opaque_fragment>");
      };
      mesh.material = material;
    });
    const setBrightness = (value: number) => {
      brightness.value = value;
    };
    return { shoe, setBrightness };
  }, [scene, tint]);
}

type Ring = { position: number; turn: number };

function Shoe({ place, ring, active, calm }: { place: number; ring: React.RefObject<Ring>; active: boolean; calm: boolean }) {
  const spot = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const { shoe, setBrightness } = usePaintedShoe(apexRunner[place].tint);

  useFrame(({ viewport: { width, height } }) => {
    // How many places this shoe is from the middle. It wraps around, so the last one sits next to the first
    const offset = gsap.utils.wrap(-COUNT / 2, COUNT / 2, place - ring.current.position);
    const distance = Math.abs(offset);
    const size = Math.min(height * 0.4, width * 0.5); // fits both a monitor and a phone
    const next = Math.max(width * 0.33, size * 1.1);

    spot.current!.position.set(
      Math.sign(offset) * along([0, next, next * 1.5, next * 1.8], distance),
      height * along([0.07, -0.16, -0.42, -0.6], distance),
      -distance * 0.4,
    );
    spot.current!.scale.setScalar(size * along(SCALE, distance));
    spin.current!.rotation.y = ring.current.turn * Math.max(0, 1 - distance);
    setBrightness(along(BRIGHTNESS, distance));
  });

  return (
    <group ref={spot} rotation-z={0.5}>
      <group ref={spin}>
        {/* Drag to spin the middle shoe. Letting go brings back the side with the logo */}
        <PresentationControls global snap enabled={active} cursor={false} speed={1.6} polar={[-0.4, 0.5]}>
          <Float speed={calm ? 0 : 2} rotationIntensity={0.2} floatIntensity={0.3}>
            <primitive object={shoe} rotation={[0.12, -1.25, 0]} />
          </Float>
        </PresentationControls>
      </group>
    </group>
  );
}

function Carousel({ step }: { step: number }) {
  const ring = useRef<Ring>({ position: step, turn: 0 });
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useGSAP(
    () => {
      gsap.to(ring.current, { position: step, duration: calm ? 0 : 0.9, ease: "power3.inOut", overwrite: "auto" });
    },
    { dependencies: [step] },
  );

  useGSAP(() => {
    if (calm) return;
    // Scrolling turns the middle shoe from its heel to its side
    gsap.from(ring.current, {
      turn: -Math.PI * 1.2,
      ease: "sine.out",
      scrollTrigger: { trigger: ".hero", start: "88% bottom", end: "bottom bottom", scrub: 1 },
    });
  });

  return apexRunner.map(({ color }, place) => (
    <Shoe key={color} place={place} ring={ring} active={place === gsap.utils.wrap(0, COUNT, step)} calm={calm} />
  ));
}

// Draws constantly only while the shoes are on screen (live), to save battery
export default function ShoeCanvas({ live, step, onFail }: { live: boolean; step: number; onFail: () => void }) {
  return (
    <Canvas
      // The graphics driver can crash and take the drawing with it
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onFail)}
      frameloop={live ? "always" : "demand"}
      dpr={[1, 1.75]}
      camera={{ fov: 28, position: [0, 0, 5] }}
      style={{ touchAction: "pan-y" }} // sideways swipes spin the shoe, up and down still scrolls the page
    >
      <GlassBackdrop glow={apexRunner[gsap.utils.wrap(0, COUNT, step)].glow} />
      <Suspense fallback={null}>
        <Carousel step={step} />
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
