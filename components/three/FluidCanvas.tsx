"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { MathUtils, type Mesh, type ShaderMaterial, Vector2 } from "three";

// at = when the photo is in the middle of the screen, counted in screens of scrolling. x = its place, from -0.5 (left) to 0.5 (right).
// tall = its height, 1 is the whole screen. speed = how fast it passes, near photos are faster. Later ones lie on top
const photos = [
  { src: "/images/run/three-runners.webp", at: 0.15, x: 0.27, tall: 0.46, speed: 0.8 },
  { src: "/images/campaign/gravel.webp", at: 0.2, x: -0.14, tall: 0.78, speed: 1 },
  { src: "/images/run/night-leap.webp", at: 0.9, x: 0.3, tall: 0.5, speed: 1.25 },
  { src: "/images/run/mid-stride.webp", at: 1.1, x: -0.3, tall: 0.4, speed: 0.85 },
  { src: "/images/posters/night.webp", at: 1.45, x: 0.08, tall: 0.8, speed: 1.05 },
  { src: "/images/run/headlights.webp", at: 1.95, x: -0.32, tall: 0.66, speed: 1.3 },
  { src: "/images/run/wet-road.webp", at: 2.15, x: 0.3, tall: 0.44, speed: 0.85 },
  { src: "/images/campaign/rain.webp", at: 2.6, x: -0.06, tall: 0.56, speed: 1 },
  { src: "/images/run/racer.webp", at: 3.05, x: 0.31, tall: 0.7, speed: 1.2 },
  { src: "/images/run/tunnel.webp", at: 3.3, x: -0.22, tall: 0.74, speed: 0.95 },
];
const SCREENS = 3.5; // the photos pass during the whole section
const LIQUID = 0.6; // the white starts to flow here
const COVERED = 0.92; // and fills the screen here

const photoVertex = /* glsl */ `
  varying vec2 vUv;
  uniform float bend;
  uniform float side; // which edge swings: -1 = left, 1 = right
  uniform float time;
  uniform vec2 view; // the size of the screen in the 3D world

  void main() {
    vUv = uv;
    vec4 place = modelMatrix * vec4(position, 1.0);
    float high = clamp(place.y / view.y * 2.0, -1.6, 1.6); // 0 = the middle of the screen, 1 = the top
    float loose = side < 0.0 ? 1.0 - uv.x : uv.x; // one edge is held, the other one is free, like a flag
    loose *= loose;

    place.x += side * bend * loose * (high * high * 0.75 - 0.22) * view.y * 0.5;
    place.z += bend * loose * cos(high * 1.4) * view.y * 0.22;
    place.y += bend * loose * 0.12 * view.y;
    // It never hangs completely still
    place.z += sin(uv.x * 3.0 + uv.y * 2.0 + time * 0.9) * 0.025 * view.y;
    gl_Position = projectionMatrix * viewMatrix * place;
  }
`;

const photoFragment = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D photo;
  uniform float bend;
  uniform float time;

  void main() {
    // A wave runs through the picture itself. Zoomed in a little, so the wave never reaches past the border
    vec2 wave = vec2(sin(vUv.y * 7.0 + time * 2.0), cos(vUv.x * 5.0 + time * 1.6)) * bend * 0.018;
    gl_FragColor = texture2D(photo, (vUv - 0.5) * 0.95 + 0.5 + wave);
  }
`;

const screenVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
  }
`;

// Drops of white that melt together: every drop adds its strength to a pixel, and the pixel turns white above a limit
const liquidFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float amount; // 0 = nothing, 1 = all white
  uniform float time;
  uniform float aspect;

  float drop(vec2 p, vec2 from, vec2 to, float size) {
    vec2 center = mix(from, to, smoothstep(0.0, 0.75, amount));
    center += 0.05 * vec2(sin(time * 0.7 + size * 40.0), cos(time * 0.6 + size * 30.0));
    float radius = size * (0.35 + amount * 0.55) * min(aspect / 1.5 + 0.2, 1.0); // smaller drops on a phone
    vec2 d = p - center;
    return radius * radius / dot(d, d);
  }

  void main() {
    vec2 p = vec2((vUv.x - 0.5) * aspect, vUv.y - 0.5);
    float w = aspect * 0.5;
    // Pull the space out of shape first, so the drops become arms and pools instead of circles
    p += 0.11 * vec2(sin(p.y * 6.0 + time * 0.5), cos(p.x * 5.0 - time * 0.4));
    p += 0.05 * vec2(sin(p.y * 11.0 - time * 0.3), sin(p.x * 9.0 + time * 0.35));

    float sum = drop(p, vec2(-w - 0.5, 0.3), vec2(-w * 0.72, 0.2), 0.36);
    sum += drop(p, vec2(-w - 0.4, -0.5), vec2(-w * 0.34, -0.36), 0.24);
    sum += drop(p, vec2(w + 0.5, 0.05), vec2(w * 0.66, 0.1), 0.36);
    sum += drop(p, vec2(w + 0.4, -0.6), vec2(w * 0.3, -0.44), 0.22);
    sum += drop(p, vec2(w * 0.3, 1.0), vec2(w * 0.18, 0.5), 0.2);
    sum += drop(p, vec2(-w * 0.2, -1.0), vec2(-w * 0.12, 0.04), 0.12);
    float close = smoothstep(0.62, 1.0, amount);
    sum += close * close * 1.3; // the last holes shrink and close
    gl_FragColor = vec4(vec3(1.0), smoothstep(0.88, 1.12, sum) * smoothstep(0.0, 0.04, amount));
  }
`;

type Flow = { position: number; bend: number; swing: number };

function Photo({ index, flow }: { index: number; flow: React.RefObject<Flow> }) {
  const mesh = useRef<Mesh>(null);
  const material = useRef<ShaderMaterial>(null);
  const { src, at, x, tall, speed } = photos[index];
  const photo = useTexture(src);
  const uniforms = useMemo(
    () => ({ photo: { value: photo }, bend: { value: 0 }, side: { value: Math.sign(x) }, time: { value: 0 }, view: { value: new Vector2() } }),
    [photo, x],
  );

  useFrame(({ clock, viewport: { width, height } }) => {
    const { position, bend } = flow.current;
    const { width: w, height: h } = photo.image as HTMLImageElement;
    const size = tall * height * MathUtils.clamp(width / height, 0.6, 1); // smaller on a phone
    mesh.current!.scale.set((size * w) / h, size, 1);
    mesh.current!.position.set(x * width, (position * SCREENS - at) * speed * height, 0);
    const { bend: pull, time, view } = material.current!.uniforms;
    pull.value = bend;
    time.value = clock.elapsedTime;
    view.value.set(width, height);
  });

  return (
    <mesh ref={mesh} renderOrder={index} frustumCulled={false}>
      <planeGeometry args={[1, 1, 24, 24]} />
      <shaderMaterial ref={material} args={[{ uniforms, vertexShader: photoVertex, fragmentShader: photoFragment }]} depthTest={false} />
    </mesh>
  );
}

function Scene({ progress }: { progress: React.RefObject<number> }) {
  const flow = useRef<Flow>({ position: progress.current, bend: 0, swing: 0 });
  const liquid = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ amount: { value: 0 }, time: { value: 0 }, aspect: { value: 1 } }), []);

  useFrame(({ clock, size }, delta) => {
    const step = Math.min(delta, 1 / 30); // after a pause the first step would be huge
    const now = flow.current;
    const before = now.position;
    now.position = MathUtils.damp(before, progress.current, 7, step);

    // A spring: scrolling pulls the photos out of shape, and they swing back past the middle a little
    const pull = MathUtils.clamp(((now.position - before) / step) * 2, -1, 1);
    now.swing += ((pull - now.bend) * 80 - now.swing * 8) * step;
    now.bend += now.swing * step;

    const { amount, time, aspect } = liquid.current!.uniforms;
    amount.value = MathUtils.clamp((now.position - LIQUID) / (COVERED - LIQUID), 0, 1);
    time.value = clock.elapsedTime;
    aspect.value = size.width / size.height;
  });

  return (
    <>
      {photos.map(({ src }, index) => (
        <Photo key={src} index={index} flow={flow} />
      ))}
      <mesh renderOrder={photos.length} frustumCulled={false}>
        <planeGeometry />
        <shaderMaterial ref={liquid} args={[{ uniforms, vertexShader: screenVertex, fragmentShader: liquidFragment }]} transparent depthTest={false} />
      </mesh>
    </>
  );
}

// Draws constantly only while the photos are on screen (live), to save battery
export default function FluidCanvas({ live, progress, onFail }: { live: boolean; progress: React.RefObject<number>; onFail: () => void }) {
  return (
    <Canvas
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onFail)}
      frameloop={live ? "always" : "demand"}
      dpr={[1, 1.75]}
      camera={{ fov: 35, position: [0, 0, 5] }}
    >
      <Suspense fallback={null}>
        <Scene progress={progress} />
      </Suspense>
    </Canvas>
  );
}
