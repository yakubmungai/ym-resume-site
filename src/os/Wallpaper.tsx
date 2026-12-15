import { useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { subscribeWallpaper, wallpaperState } from './wallpaper-bus';

const VERTEX = /* glsl */ `
void main() {
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`;

/**
 * "Light field": a crisp dot grid drawn per pixel. Dots swell and take the
 * focused app's hue near the cursor, a slow low-contrast noise drifts through
 * their brightness, and ripples travel outward from clicks and window opens.
 * Everything is in device pixels (gl_FragCoord), so the grid stays crisp.
 */
const FRAGMENT = /* glsl */ `
precision highp float;

uniform float uTime;
uniform vec2 uRes;
uniform float uDpr;
uniform vec2 uMouse;
uniform float uMouseAmt;
uniform vec3 uHue;
uniform vec4 uRipples[4];

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float sp = 22.0 * uDpr;
  vec2 cell = floor(frag / sp);
  vec2 center = (cell + 0.5) * sp;
  float d = length(frag - center);

  // slow ambient drift in dot brightness
  float n = noise(cell * 0.09 + vec2(uTime * 0.035, -uTime * 0.025));
  float base = 0.045 + 0.075 * n * n;

  // cursor influence
  float md = length(center - uMouse);
  float near = uMouseAmt * smoothstep(260.0 * uDpr, 0.0, md);

  // ripples: a soft ring travelling outward, fading with age
  float rip = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 r = uRipples[i];
    float age = uTime - r.z;
    if (age < 0.0 || age > 2.2 || r.w <= 0.0) continue;
    float radius = age * 560.0 * uDpr;
    float w = 70.0 * uDpr;
    float rd = length(center - r.xy);
    float ring = exp(-pow((rd - radius) / w, 2.0));
    rip += r.w * ring * (1.0 - age / 2.2);
  }
  rip = clamp(rip, 0.0, 1.0);

  float radius = (0.85 + 1.5 * near + 1.2 * rip) * uDpr;
  float dotMask = smoothstep(radius + 0.8 * uDpr, radius - 0.3 * uDpr, d);
  float lift = clamp(near * 1.15 + rip * 0.9, 0.0, 1.0);
  vec3 dotCol = mix(vec3(0.93), uHue, lift);
  float bright = base + 0.6 * near + 0.45 * rip;

  // ground: #0A0A0A with a faint hue bloom and a glow that trails the cursor
  vec3 col = vec3(0.039);
  vec2 uv = frag / uRes;
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  float bloom = 0.05 * smoothstep(0.95, 0.0, length((uv - vec2(0.22, 0.78)) * asp))
              + 0.035 * smoothstep(0.85, 0.0, length((uv - vec2(0.86, 0.18)) * asp));
  col += uHue * bloom;
  col += uHue * 0.05 * smoothstep(380.0 * uDpr, 0.0, md) * uMouseAmt;

  col = mix(col, dotCol, dotMask * bright);
  gl_FragColor = vec4(col, 1.0);
}
`;

const IDLE_FPS = 15;

function Field() {
  const { size, invalidate, gl } = useThree();

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uRes: { value: new THREE.Vector2(1, 1) },
          uDpr: { value: 1 },
          uMouse: { value: new THREE.Vector2(-9999, -9999) },
          uMouseAmt: { value: 0 },
          uHue: { value: new THREE.Color(wallpaperState.hue) },
          uRipples: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, -10, 0)) },
        },
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        depthTest: false,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    const dpr = gl.getPixelRatio();
    material.uniforms.uDpr.value = dpr;
    material.uniforms.uRes.value.set(size.width * dpr, size.height * dpr);
    invalidate();
  }, [material, size, gl, invalidate]);

  // Wake the render loop on shell events; otherwise tick slowly for the drift.
  useEffect(() => {
    const unsubscribe = subscribeWallpaper(() => invalidate());
    let timer = 0;
    const start = () => {
      window.clearInterval(timer);
      if (!document.hidden) timer = window.setInterval(() => invalidate(), 1000 / IDLE_FPS);
    };
    start();
    document.addEventListener('visibilitychange', start);
    return () => {
      unsubscribe();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', start);
    };
  }, [invalidate]);

  const targetHue = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    const u = material.uniforms;
    const now = performance.now() / 1000;
    const dpr = u.uDpr.value as number;
    u.uTime.value = now;

    const p = wallpaperState.pointer;
    const height = (u.uRes.value as THREE.Vector2).y;
    (u.uMouse.value as THREE.Vector2).set(p.x * dpr, height - p.y * dpr);
    const amtTarget = p.inside ? 1 : 0;
    u.uMouseAmt.value += (amtTarget - u.uMouseAmt.value) * 0.12;

    targetHue.set(wallpaperState.hue);
    const hue = u.uHue.value as THREE.Color;
    hue.lerp(targetHue, 0.08);

    let busy = Math.abs(amtTarget - u.uMouseAmt.value) > 0.01 ||
      Math.abs(hue.r - targetHue.r) + Math.abs(hue.g - targetHue.g) + Math.abs(hue.b - targetHue.b) > 0.01;

    const slots = u.uRipples.value as THREE.Vector4[];
    for (let i = 0; i < 4; i++) {
      const r = wallpaperState.ripples[i];
      if (r) {
        slots[i].set(r.x * dpr, height - r.y * dpr, r.start, r.strength);
        if (now - r.start < 2.2) busy = true;
      } else {
        slots[i].set(0, 0, -10, 0);
      }
    }

    // Keep rendering at full rate only while something is moving.
    if (busy) invalidate();
  });

  return (
    <mesh material={material} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}

/** Fullscreen WebGL wallpaper. Desktop only; the caller falls back to `.os-dotgrid`. */
export default function Wallpaper() {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      className="!fixed inset-0 pointer-events-none"
      style={{ position: 'fixed', inset: 0 }}
      aria-hidden="true"
    >
      <Field />
    </Canvas>
  );
}
