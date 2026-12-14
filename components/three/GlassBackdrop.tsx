"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, Color, type ShaderMaterial } from "three";
import type { Shot } from "@/components/three/techStory";
import { apex } from "@/lib/lettering";

// Covers the whole canvas, whatever the camera does
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy * 2.0, 1.0, 1.0);
  }
`;

// Runs once for every pixel: soft lights in a dark room, seen through a sheet of ribbed glass
const fragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float time;
  uniform float aspect;
  uniform vec3 glow;
  uniform sampler2D name;
  uniform float nameRatio; // width divided by height
  uniform float quiet; // 0 = the shop screen, 1 = the engineering story: no name, no ribs, only soft studio light
  uniform sampler2D title; // the elegant name of the ad
  uniform float titleRatio;
  uniform float titleShow; // 0 = gone, 1 = visible
  uniform float sweep; // where the light passing over the name is, from left (0) to right (1)

  float light(vec2 p, vec2 center, vec2 size) {
    vec2 d = (p - center) / size;
    return exp(-dot(d, d));
  }

  vec3 room(vec2 p) {
    float wide = min(aspect / 1.4, 1.0); // on a narrow phone the lights overlap, so dim and shrink them
    vec3 color = mix(vec3(0.012, 0.015, 0.022), vec3(0.045, 0.055, 0.075), p.y);
    color += glow * 0.3 * light(p, vec2(aspect * 0.5 + sin(time * 0.3) * 0.06, 0.52), vec2(0.5 * wide, 0.36));
    color += wide * vec3(0.2, 0.24, 0.31) * light(p, vec2(aspect * 0.27 + sin(time * 0.2) * 0.1, 1.0), vec2(0.24, 0.55));
    color += wide * vec3(0.1, 0.12, 0.16) * light(p, vec2(aspect * 0.86, 0.75 + sin(time * 0.25) * 0.05), vec2(0.3, 0.45));
    return color;
  }

  void main() {
    vec2 p = vec2(vUv.x * aspect, vUv.y);

    // Each rib bends what is behind it sideways. The glass fades out towards the right and the floor
    float rib = fract(p.x * 20.0) - 0.5;
    float glass = smoothstep(0.02, 0.2, vUv.x) * (1.0 - smoothstep(0.55, 0.8, vUv.x)) * smoothstep(0.05, 0.45, vUv.y);
    vec3 color = room(p + vec2(rib * 0.42 * glass, 0.0));
    color *= 1.0 + glass * rib * 0.7;
    color += glass * 0.035 * smoothstep(0.42, 0.5, abs(rib));

    // The giant shoe name: as wide as fits, always the same distance from the top
    float nameWidth = min(aspect * 0.84, 0.44 * nameRatio);
    vec2 n = (p - vec2(aspect * 0.5, 0.89)) / vec2(nameWidth, nameWidth / nameRatio) + vec2(0.5, 1.0);
    float inside = step(0.0, n.x) * step(n.x, 1.0) * step(0.0, n.y) * step(n.y, 1.0); // or the edges smear outwards
    float letter = texture2D(name, n).r * inside;
    float edge = letter * (1.0 - texture2D(name, n + vec2(-0.004, 0.012)).r); // only the rim facing the light
    float beam = (n.x - n.y * 0.12 - sweep) / 0.09;
    vec3 ink = glow * mix(0.3, 1.0, n.y) * (1.0 + glass * rib * 0.5) + 0.02;
    ink += (glow + 0.15) * (edge * 0.8 + exp(-beam * beam) * 0.7);
    color = mix(color, ink, letter);

    vec3 studio = vec3(0.016, 0.017, 0.02);
    studio += vec3(0.2, 0.215, 0.24) * light(p, vec2(aspect * 0.5, 0.58), vec2(aspect * 0.4, 0.42));

    float titleWidth = min(aspect * 0.92, 0.6 * titleRatio);
    vec2 t = (p - vec2(aspect * 0.5, 0.9)) / vec2(titleWidth, titleWidth / titleRatio) + vec2(0.5, 1.0);
    float inTitle = step(0.0, t.x) * step(t.x, 1.0) * step(0.0, t.y) * step(t.y, 1.0);
    studio = mix(studio, vec3(0.88, 0.89, 0.91), texture2D(title, t).r * inTitle * titleShow);
    color = mix(color, studio, quiet);

    color *= 1.0 - 0.65 * smoothstep(0.8, 1.0, vUv.y); // darker behind the menu, so it stays readable

    // Fine grain hides the stripes that dark gradients show on screens
    color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.012;
    gl_FragColor = vec4(color, 1.0);
  }
`;

const uniforms = {
  time: { value: 0 },
  aspect: { value: 1 },
  glow: { value: new Color() },
  name: { value: null },
  nameRatio: { value: apex.width / apex.height },
  quiet: { value: 0 },
  title: { value: null },
  titleRatio: { value: 1 },
  titleShow: { value: 0 },
  sweep: { value: -1 },
};

// Draws the name in white on a black picture, with a small empty border. The shader gives it its color
function drawName() {
  const canvas = document.createElement("canvas");
  const scale = 4;
  canvas.width = apex.width * scale;
  canvas.height = apex.height * scale;
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "white";
  pen.translate(2, 2);
  pen.scale(scale - 4 / apex.width, scale - 4 / apex.height);
  pen.fill(new Path2D(apex.path));
  return canvas;
}

// Writes the full name in the elegant font, white on black
async function drawTitle() {
  const font = `400px ${getComputedStyle(document.documentElement).getPropertyValue("--font-italiana")}`;
  await document.fonts.load(font); // a canvas does not wait for fonts by itself
  const canvas = document.createElement("canvas");
  const pen = canvas.getContext("2d")!;
  pen.font = font;
  canvas.width = Math.ceil(pen.measureText("Apex Runner").width) + 20;
  canvas.height = 460;
  pen.font = font; // changing the size of a canvas resets its pen
  pen.fillStyle = "white";
  pen.fillText("Apex Runner", 10, 330);
  return canvas;
}

export function GlassBackdrop({ glow, shot }: { glow: string; shot: React.RefObject<Shot> }) {
  const material = useRef<ShaderMaterial>(null);

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const texture = new CanvasTexture(drawName());
    material.current!.uniforms.name.value = texture;
    let title: CanvasTexture | undefined;
    let gone = false;
    drawTitle().then((canvas) => {
      if (gone) return;
      title = new CanvasTexture(canvas);
      material.current!.uniforms.title.value = title;
      material.current!.uniforms.titleRatio.value = canvas.width / canvas.height;
    });
    return () => {
      gone = true;
      texture.dispose();
      title?.dispose();
    };
  }, []);

  useFrame(({ clock, size }, delta) => {
    const { time, aspect, glow: current, quiet, titleShow, sweep } = material.current!.uniforms;
    time.value = calm ? 0 : clock.elapsedTime;
    sweep.value = calm ? -1 : ((clock.elapsedTime % 6) / 6) * 3 - 0.5; // crosses in 2 seconds, then rests for 4
    quiet.value = shot.current.alone;
    titleShow.value = shot.current.title;
    aspect.value = size.width / size.height;
    current.value.lerp(new Color(glow), 1 - Math.exp(-5 * delta)); // glide to the new color
  });

  return (
    <mesh renderOrder={-1} frustumCulled={false}>
      <planeGeometry />
      <shaderMaterial
        ref={material}
        args={[{ uniforms, vertexShader, fragmentShader }]}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
