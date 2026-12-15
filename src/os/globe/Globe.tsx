import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { LAND_POINTS } from './land-points';

const DAR = { lat: -6.79, lon: 39.21 };
const GNV = { lat: 29.65, lon: -82.32 };
const HOU = { lat: 29.76, lon: -95.37 };
const VIA_COLOR = new THREE.Color('#EDEDED');
const FROM_COLOR = new THREE.Color('#F5A524');
const TO_COLOR = new THREE.Color('#4285F4');
const ARC_SEGMENTS = 160;
/** Share of the segments spent on the long first leg. */
const FIRST_LEG = 130;

function toVec(lat: number, lon: number, r = 1) {
  const la = THREE.MathUtils.degToRad(lat);
  const lo = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(r * Math.cos(la) * Math.sin(lo), r * Math.sin(la), r * Math.cos(la) * Math.cos(lo));
}

const DOT_VERTEX = /* glsl */ `
uniform float uSize;
varying float vFacing;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vec3 n = normalize(normalMatrix * position);
  vFacing = n.z;
  gl_PointSize = uSize * (3.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const DOT_FRAGMENT = /* glsl */ `
precision highp float;
uniform vec3 uColor;
varying float vFacing;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.32, d);
  float face = smoothstep(-0.15, 0.45, vFacing);
  gl_FragColor = vec4(uColor, a * mix(0.025, 0.8, face));
}
`;

const MARKER_VERTEX = /* glsl */ `
attribute vec3 color;
uniform float uSize;
uniform float uTime;
varying vec3 vColor;
varying float vPulse;
void main() {
  vColor = color;
  vPulse = fract(uTime * 0.6 + position.x * 3.0);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize * (3.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const MARKER_FRAGMENT = /* glsl */ `
precision highp float;
varying vec3 vColor;
varying float vPulse;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.12, 0.06, d);
  float ring = smoothstep(0.02, 0.0, abs(d - vPulse * 0.46)) * (1.0 - vPulse);
  float a = max(core, ring * 0.9);
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a);
}
`;

interface SceneProps {
  dots: number;
  reduced: boolean;
  /** Seconds the arc takes to draw; it replays every `loop` seconds when set. */
  drawTime: number;
  loop?: number;
  sway: boolean;
}

function Scene({ dots, reduced, drawTime, loop, sway }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const { gl } = useThree();
  const dpr = gl.getPixelRatio();

  const landGeometry = useMemo(() => {
    const total = LAND_POINTS.length / 2;
    const step = Math.max(1, Math.round(total / dots));
    const pos: number[] = [];
    for (let i = 0; i < total; i += step) {
      const v = toVec(LAND_POINTS[i * 2] / 10, LAND_POINTS[i * 2 + 1] / 10);
      pos.push(v.x, v.y, v.z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, [dots]);

  const landMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uSize: { value: 3.1 * dpr }, uColor: { value: new THREE.Color('#EDEDED') } },
        vertexShader: DOT_VERTEX,
        fragmentShader: DOT_FRAGMENT,
        transparent: true,
        depthWrite: false,
      }),
    [dpr]
  );

  // Great-circle arc, lifted off the surface, colored amber → blue.
  const arc = useMemo(() => {
    const a = toVec(DAR.lat, DAR.lon);
    const b = toVec(GNV.lat, GNV.lon);
    const h = toVec(HOU.lat, HOU.lon);
    const pos: number[] = [];
    const col: number[] = [];
    const c = new THREE.Color();
    for (let i = 0; i <= ARC_SEGMENTS; i++) {
      const first = i <= FIRST_LEG;
      const tt = first ? i / FIRST_LEG : (i - FIRST_LEG) / (ARC_SEGMENTS - FIRST_LEG);
      const p = (first ? a.clone().lerp(b, tt) : b.clone().lerp(h, tt)).normalize();
      // slerp-equivalent for < 180°: normalize the lerp, then lift
      p.multiplyScalar(1 + (first ? 0.2 : 0.035) * Math.sin(Math.PI * tt));
      pos.push(p.x, p.y, p.z);
      if (first) c.copy(FROM_COLOR).lerp(VIA_COLOR, tt);
      else c.copy(VIA_COLOR).lerp(TO_COLOR, tt);
      col.push(c.r, c.g, c.b);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setDrawRange(0, reduced ? ARC_SEGMENTS + 1 : 0);
    const m = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95 });
    return { line: new THREE.Line(g, m), geometry: g, material: m };
  }, [reduced]);

  const markers = useMemo(() => {
    const a = toVec(DAR.lat, DAR.lon, 1.005);
    const b = toVec(GNV.lat, GNV.lon, 1.005);
    const h = toVec(HOU.lat, HOU.lon, 1.005);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, h].flatMap((v) => [v.x, v.y, v.z]), 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute([FROM_COLOR, VIA_COLOR, TO_COLOR].flatMap((c) => [c.r, c.g, c.b]), 3));
    const m = new THREE.ShaderMaterial({
      uniforms: { uSize: { value: 30 * dpr }, uTime: { value: 0 } },
      vertexShader: MARKER_VERTEX,
      fragmentShader: MARKER_FRAGMENT,
      transparent: true,
      depthWrite: false,
    });
    return { geometry: g, material: m };
  }, [dpr]);

  useEffect(
    () => () => {
      landGeometry.dispose();
      landMaterial.dispose();
      arc.geometry.dispose();
      arc.material.dispose();
      markers.geometry.dispose();
      markers.material.dispose();
    },
    [landGeometry, landMaterial, arc, markers]
  );

  // Face the midpoint of the route (the Atlantic), tilted slightly north.
  const baseRotY = THREE.MathUtils.degToRad(30);
  const baseRotX = THREE.MathUtils.degToRad(12);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = baseRotY + (sway && !reduced ? Math.sin(time * 0.18) * 0.35 : 0);
      group.current.rotation.x = baseRotX;
    }
    markers.material.uniforms.uTime.value = reduced ? 0.4 : time;
    if (!reduced) {
      const cycle = loop ? time % loop : time;
      const progress = Math.min(1, Math.max(0, (cycle - 0.4) / drawTime));
      const eased = 1 - Math.pow(1 - progress, 3);
      arc.geometry.setDrawRange(0, Math.floor(eased * ARC_SEGMENTS) + 1);
    }
  });

  return (
    <group ref={group}>
      <points geometry={landGeometry} material={landMaterial} />
      <primitive object={arc.line} />
      <points geometry={markers.geometry} material={markers.material} />
    </group>
  );
}

interface GlobeProps {
  variant: 'window' | 'fullscreen' | 'card';
  /** Stop rendering entirely when false (window minimized, screensaver hidden). */
  active?: boolean;
}

/** Dot-matrix globe with the Dar es Salaam → Gainesville → Houston arc. Lazy-loaded. */
export default function Globe({ variant, active = true }: GlobeProps) {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = typeof window !== 'undefined' && window.innerWidth < 768;
  const interactive = variant !== 'card' && !small;
  const dots = small ? 1800 : variant === 'fullscreen' ? 4200 : 3200;

  return (
    <Canvas
      frameloop={!active ? 'never' : reduced ? 'demand' : 'always'}
      dpr={small ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, variant === 'fullscreen' ? 3.4 : 3.9], fov: 38 }}
      style={{ touchAction: interactive ? 'none' : 'auto' }}
    >
      <Scene
        dots={dots}
        reduced={reduced}
        drawTime={variant === 'fullscreen' ? 3.2 : 2.4}
        loop={variant === 'fullscreen' ? 9 : undefined}
        sway={!small}
      />
      {interactive ? (
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} enableDamping dampingFactor={0.08} />
      ) : null}
    </Canvas>
  );
}
