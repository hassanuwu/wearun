"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, DoubleSide, MathUtils, PlaneGeometry, type Mesh, type ShaderMaterial } from "three";
import type { Shot } from "@/components/three/techStory";

// Half the width of the plate at 9 points from heel to toe
const WIDTHS = [0.05, 0.15, 0.17, 0.14, 0.12, 0.16, 0.21, 0.18, 0.04];

// A flat sheet, pushed into the outline of a foot and bent up at the toe
function plateShape() {
  const sheet = new PlaneGeometry(2, 1, 12, 64);
  const points = sheet.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const along = points.getY(i) + 0.5; // 0 = heel, 1 = toe
    const spot = Math.min(along * 8, 7.999);
    const step = Math.floor(spot);
    const width = MathUtils.lerp(WIDTHS[step], WIDTHS[step + 1], MathUtils.smoothstep(spot - step, 0, 1));
    points.setXYZ(i, points.getX(i) * width, -0.3 + 0.16 * Math.pow(along, 4), MathUtils.lerp(-0.8, 0.84, along));
  }
  return sheet;
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Woven carbon threads, a glowing rim, and a pulse that runs from heel to toe
const fragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float show;
  uniform float time;
  uniform vec3 glow;
  void main() {
    vec2 threads = vUv * vec2(16.0, 72.0);
    vec2 cell = floor(threads);
    vec2 f = fract(threads) - 0.5;
    float over = step(2.0, mod(cell.x + cell.y, 4.0));
    float thread = 1.0 - 3.2 * mix(f.x * f.x, f.y * f.y, over);
    vec3 color = mix(vec3(0.03), vec3(0.3), thread * mix(0.45, 1.0, over));

    float edge = max(abs(vUv.x - 0.5) * 2.0, abs(vUv.y - 0.5) * 2.0);
    float pulse = exp(-pow((vUv.y - fract(time * 0.35) * 1.6 + 0.3) / 0.07, 2.0));
    color += glow * (smoothstep(0.86, 1.0, edge) * 1.6 + pulse * 0.9 + 0.12);
    gl_FragColor = vec4(color, show);
  }
`;

export function CarbonPlate({ glow, shot }: { glow: string; shot: React.RefObject<Shot> }) {
  const plate = useRef<Mesh>(null);
  const shape = useMemo(() => plateShape(), []);
  const uniforms = useMemo(
    () => ({ show: { value: 0 }, time: { value: 0 }, glow: { value: new Color(glow) } }),
    [glow],
  );

  useFrame(({ clock }) => {
    const { xray } = shot.current;
    const mesh = plate.current!;
    mesh.visible = xray > 0.01;
    mesh.position.y = (1 - xray) * 0.4; // it sinks into the sole as it appears
    const { show, time } = (mesh.material as ShaderMaterial).uniforms;
    show.value = xray;
    time.value = clock.elapsedTime;
  });

  return (
    // No depth test: the plate is inside the shoe, and has to show through it
    <mesh ref={plate} geometry={shape} renderOrder={2} visible={false}>
      <shaderMaterial
        args={[{ uniforms, vertexShader, fragmentShader }]}
        transparent
        depthTest={false}
        side={DoubleSide}
      />
    </mesh>
  );
}
