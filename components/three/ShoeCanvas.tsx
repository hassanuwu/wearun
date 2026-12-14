"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, PresentationControls, useGLTF } from "@react-three/drei";
import { Color, MathUtils, Vector3, type Group, type Mesh, type MeshStandardMaterial } from "three";
import { GlassBackdrop } from "@/components/three/GlassBackdrop";
import { CarbonPlate } from "@/components/three/CarbonPlate";
import { playTechStory, startShot, type Shot } from "@/components/three/techStory";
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
    const xray = { value: 0 };
    const shoe = scene.clone();
    shoe.traverse((part) => {
      const mesh = part as Mesh;
      if (!mesh.isMesh) return;
      const material = (mesh.material as MeshStandardMaterial).clone();
      material.onBeforeCompile = (shader) => {
        shader.uniforms.tint = { value: new Color(tint) };
        shader.uniforms.brightness = brightness;
        shader.uniforms.xray = xray;
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform vec3 tint;\nuniform float brightness;\nuniform float xray;")
          .replace(
            "#include <map_fragment>",
            `#include <map_fragment>
            float high = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
            float low = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
            float paint = smoothstep(0.12, 0.35, high) * (1.0 - smoothstep(0.3, 0.55, (high - low) / high));
            diffuseColor.rgb *= mix(vec3(1.0), tint, paint);`,
          )
          .replace(
            "#include <opaque_fragment>",
            // X-ray: only the outline of the shoe stays, where its surface turns away from you
            `float rim = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
            outgoingLight = mix(outgoingLight * brightness, rim * vec3(0.8, 0.86, 0.95), xray);
            diffuseColor.a = mix(1.0, 0.05 + rim * 0.75, xray);
            #include <opaque_fragment>`,
          );
      };
      material.transparent = true;
      mesh.material = material;
    });
    const setLook = (light: number, seeThrough: number) => {
      brightness.value = light;
      xray.value = seeThrough;
    };
    return { shoe, setLook };
  }, [scene, tint]);
}

type Ring = { position: number; turn: number };

const held = new Vector3();

type ShoeProps = {
  place: number;
  ring: React.RefObject<Ring>;
  shot: React.RefObject<Shot>;
  active: boolean;
  calm: boolean;
};

function Shoe({ place, ring, shot, active, calm }: ShoeProps) {
  const spot = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const model = useRef<Group>(null);
  const { tint, glow } = apexRunner[place];
  const { shoe, setLook } = usePaintedShoe(tint);

  useFrame(({ viewport: { width, height } }) => {
    // How many places this shoe is from the middle. It wraps around, so the last one sits next to the first
    const offset = gsap.utils.wrap(-COUNT / 2, COUNT / 2, place - ring.current.position);
    const distance = Math.abs(offset);
    const size = Math.min(height * 0.4, width * 0.5); // fits both a monitor and a phone
    const next = Math.max(width * 0.33, size * 1.1);

    const { alone, zoom, x, y, turn, tilt, roll, partX, partY, partZ, xray, title } = shot.current;
    const middle = Math.max(0, 1 - distance);
    const phone = width < height;
    // In the engineering story the shoe shrinks to fit the screen on a phone, or on a narrow window
    const fit = MathUtils.lerp(1, phone ? 0.7 : Math.min(1, (width * 0.183) / size), alone);
    const away = 1 + alone * (1 - middle); // the side shoes slide out of the picture

    spot.current!.visible = middle > 0 || alone < 1;
    spot.current!.position.set(
      Math.sign(offset) * along([0, next, next * 1.5, next * 1.8], distance) * away,
      height * along([0.02, -0.16, -0.42, -0.6], distance) * away,
      -distance * 0.4,
    );
    spot.current!.scale.setScalar(size * along(SCALE, distance) * MathUtils.lerp(1, zoom, middle) * fit);
    spot.current!.rotation.z = MathUtils.lerp(0.5, roll, middle);
    spin.current!.rotation.set(tilt * middle, (ring.current.turn + turn) * middle, 0);
    setLook(along(BRIGHTNESS, distance) * (1 - alone * (1 - middle)), xray * middle);

    // In the ad a narrow screen has text below the shoe instead of beside it, so the shoe moves up
    const lift = title * MathUtils.clamp((2 - width / height) * 0.2, 0, 0.2);
    // Slide the shoe so the part being explained stays at the chosen spot on the screen
    model.current!.localToWorld(held.set(partX, partY, partZ));
    spot.current!.position.x += ((phone ? 0 : x * width) - held.x) * alone * middle;
    spot.current!.position.y += ((phone ? y + 0.07 * alone : y) * height + lift * height - held.y) * middle;
    spot.current!.position.z -= held.z * alone * middle;
  });

  return (
    <group ref={spot}>
      <group ref={spin}>
        {/* Drag to spin the middle shoe. Letting go brings back the side with the logo */}
        <PresentationControls global snap enabled={active} cursor={false} speed={1.6} polar={[-0.4, 0.5]}>
          <Float speed={calm ? 0 : 2} rotationIntensity={0.2} floatIntensity={0.3}>
            <group ref={model} rotation={[0.12, -1.25, 0]}>
              <primitive object={shoe} />
              {active && <CarbonPlate glow={glow} shot={shot} />}
            </group>
          </Float>
        </PresentationControls>
      </group>
    </group>
  );
}

function Carousel({ step, shot }: { step: number; shot: React.RefObject<Shot> }) {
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
      scrollTrigger: { trigger: ".run", start: "88% bottom", end: "bottom bottom", scrub: 1 },
    });
    playTechStory(shot.current);
  });

  return apexRunner.map(({ color }, place) => (
    <Shoe
      key={color}
      place={place}
      ring={ring}
      shot={shot}
      active={place === gsap.utils.wrap(0, COUNT, step)}
      calm={calm}
    />
  ));
}

// Draws constantly only while the shoes are on screen (live), to save battery
export default function ShoeCanvas({ live, step, onFail }: { live: boolean; step: number; onFail: () => void }) {
  const shot = useRef<Shot>({ ...startShot });

  return (
    <Canvas
      // The graphics driver can crash and take the drawing with it
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onFail)}
      frameloop={live ? "always" : "demand"}
      dpr={[1, 1.75]}
      camera={{ fov: 28, position: [0, 0, 5] }}
      style={{ touchAction: "pan-y" }} // sideways swipes spin the shoe, up and down still scrolls the page
    >
      <GlassBackdrop glow={apexRunner[gsap.utils.wrap(0, COUNT, step)].glow} shot={shot} />
      <Suspense fallback={null}>
        <Carousel step={step} shot={shot} />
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
