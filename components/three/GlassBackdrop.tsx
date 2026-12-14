"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, Color, type ShaderMaterial } from "three";
import { display } from "@/lib/fonts";

const NAME = "APEX";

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

    // A round glass disc behind the shoe, with a thin bright edge
    float ring = distance(p, vec2(aspect * 0.62, 0.66)) - 0.44;
    color += vec3(0.05, 0.06, 0.08) * (1.0 - smoothstep(-0.25, 0.0, ring)) * 0.6;
    color += vec3(0.3, 0.34, 0.4) * (1.0 - smoothstep(0.0, 0.003, abs(ring))) * smoothstep(0.2, 0.9, vUv.y);

    // The giant shoe name: as wide as fits, always the same distance from the top. The ribs bend it a little too
    float nameWidth = min(aspect * 0.88, 0.4 * nameRatio);
    vec2 n = (p + vec2(rib * 0.012 * glass, 0.0) - vec2(aspect * 0.5, 0.83)) / vec2(nameWidth, nameWidth / nameRatio) + vec2(0.5, 1.0);
    float inside = step(0.0, n.x) * step(n.x, 1.0) * step(0.0, n.y) * step(n.y, 1.0);
    color = mix(color, glow * mix(0.35, 0.95, n.y) + 0.02, texture2D(name, n).r * inside);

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
  nameRatio: { value: 1 },
};

// Writes the name in white on a black picture that fits the letters exactly. The shader gives it its color
function drawName() {
  const canvas = document.createElement("canvas");
  const pen = canvas.getContext("2d")!;
  const font = `600px ${display.style.fontFamily}`;
  pen.font = font;
  const box = pen.measureText(NAME);
  canvas.width = box.actualBoundingBoxLeft + box.actualBoundingBoxRight;
  canvas.height = box.actualBoundingBoxAscent + box.actualBoundingBoxDescent;
  pen.font = font; // changing the size of a canvas resets its settings
  pen.fillStyle = "white";
  pen.fillText(NAME, box.actualBoundingBoxLeft, box.actualBoundingBoxAscent);
  return canvas;
}

export function GlassBackdrop({ glow }: { glow: string }) {
  const material = useRef<ShaderMaterial>(null);

  useEffect(() => {
    let texture: CanvasTexture | undefined;
    let gone = false;
    document.fonts.load(`600px ${display.style.fontFamily}`, NAME).then(() => {
      if (gone) return;
      const picture = drawName();
      texture = new CanvasTexture(picture);
      material.current!.uniforms.name.value = texture;
      material.current!.uniforms.nameRatio.value = picture.width / picture.height;
    });
    return () => {
      gone = true;
      texture?.dispose();
    };
  }, []);

  useFrame(({ clock, size }, delta) => {
    const { time, aspect, glow: current } = material.current!.uniforms;
    time.value = clock.elapsedTime;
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
