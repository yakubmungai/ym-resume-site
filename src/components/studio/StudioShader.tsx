import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { POP, isMobileViewport } from './shared';

const VERTEX = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/**
 * Cinematic fog: domain-warped FBM value noise on a fullscreen quad.
 * Monochrome charcoal ramp, a soft light that trails the cursor, and thin
 * acid-lime "veins" where the warped field folds — brighter near the cursor.
 * OCTAVES is a compile-time define (5 desktop / 3 mobile) so the loop unrolls.
 */
const FRAGMENT = /* glsl */ `
precision highp float;

uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec3 uPop;
varying vec2 vUv;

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

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < OCTAVES; i++) {
    v += a * noise(p);
    p = rot * p * 2.0 + vec2(13.7, 7.3);
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = vUv;
  p.x *= aspect;

  float t = uTime * 0.045;

  // two-level domain warp: q warps the space, r warps it again
  vec2 q = vec2(
    fbm(p * 1.35 + vec2(t, -t * 0.6)),
    fbm(p * 1.35 + vec2(-t * 0.4, t * 0.5) + 4.7)
  );
  vec2 r = vec2(
    fbm(p * 1.35 + q * 1.9 + vec2(1.7, 9.2) + t * 0.5),
    fbm(p * 1.35 + q * 1.9 + vec2(8.3, 2.8) - t * 0.3)
  );
  float f = fbm(p * 1.35 + r * 1.7);

  // monochrome cinematic ramp
  vec3 col = mix(vec3(0.012), vec3(0.15), f * f * 2.1);
  col += vec3(0.06) * q.y;

  // soft light trailing the cursor
  vec2 m = uMouse;
  m.x *= aspect;
  float md = length(p - m);
  col += vec3(0.06) * smoothstep(0.6, 0.0, md) * (0.5 + 0.5 * f);

  // accent veins where the warped field folds, amplified near the cursor
  // (blue is less luminous than the old lime, so the vein term runs hotter)
  float vein = smoothstep(0.017, 0.0, abs(r.x - 0.5)) * smoothstep(0.8, 0.3, f);
  col += uPop * vein * (0.13 + 0.42 * smoothstep(0.55, 0.0, md));

  // vignette
  float vig = smoothstep(1.3, 0.3, length(vUv - 0.5) * 1.7);
  col *= vig;

  gl_FragColor = vec4(col, 1.0);
}
`;

function FogPlane({ interactive }: { interactive: boolean }) {
  const { viewport, size } = useThree();
  const targetMouse = useRef(new THREE.Vector2(0.5, 0.35));

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uRes: { value: new THREE.Vector2(1, 1) },
          uMouse: { value: new THREE.Vector2(0.5, 0.35) },
          uPop: { value: new THREE.Color(POP) },
        },
        defines: { OCTAVES: isMobileViewport() ? 3 : 5 },
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        depthTest: false,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    material.uniforms.uRes.value.set(size.width, size.height);
  }, [material, size]);

  useEffect(() => {
    if (!interactive) return;
    const onMove = (e: MouseEvent) => {
      targetMouse.current.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [interactive]);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
    (material.uniforms.uMouse.value as THREE.Vector2).lerp(targetMouse.current, 0.045);
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]} material={material}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}

/**
 * Hero fog background. `active` should track hero visibility so the
 * render loop fully stops once the hero scrolls out of view.
 */
export function StudioShader({ active }: { active: boolean }) {
  const isMobile = isMobileViewport();
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 1], fov: 50 }}
      className="pointer-events-none"
    >
      <FogPlane interactive={!isMobile} />
    </Canvas>
  );
}
