import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { shapeBuilders, type ShapeName } from "./shapes";

/*
 * One particle field fixed behind the whole page. Every section carries a
 * data-scene attribute; as the visitor scrolls, the particles morph from the
 * current section's shape into the next one, and the camera and the field move
 * with them. The pointer pushes particles away and tilts the camera.
 */

interface SceneCfg {
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
  spin: number;
  cam: number;
  opacity: number;
  wave: number;
}

const DESKTOP: Record<ShapeName, SceneCfg> = {
  core: { pos: [2.75, 0.1, 0], rot: [0.25, 0, 0], scale: 0.92, spin: 0.12, cam: 8.6, opacity: 1, wave: 0 },
  path: { pos: [0, -0.1, -1.6], rot: [0.3, -0.25, 0], scale: 1.15, spin: 0, cam: 8, opacity: 0.5, wave: 0 },
  network: { pos: [0, 0, -2.4], rot: [0.2, 0, 0], scale: 1.4, spin: 0.08, cam: 8, opacity: 0.35, wave: 0 },
  waves: { pos: [0, -1.5, -1.8], rot: [0.45, 0, 0], scale: 1.2, spin: 0, cam: 8, opacity: 0.4, wave: 1 },
  code: { pos: [0, 0.3, -2.2], rot: [0.05, 0, 0], scale: 1.15, spin: 0, cam: 8, opacity: 0.5, wave: 0 },
  helix: { pos: [0, 0, -2], rot: [0, 0, 0.18], scale: 1.1, spin: 0.22, cam: 8, opacity: 0.45, wave: 0 },
  globe: { pos: [-2.9, 0.6, -1.5], rot: [0.35, 0, 0], scale: 1, spin: 0.1, cam: 8.4, opacity: 0.6, wave: 0 },
};

// Phones and tablets: centred, smaller and dimmer so text stays readable.
const MOBILE: Record<ShapeName, SceneCfg> = {
  core: { pos: [0, 1.4, -1.5], rot: [0.25, 0, 0], scale: 0.9, spin: 0.12, cam: 9.5, opacity: 0.6, wave: 0 },
  path: { pos: [0, 0, -1.5], rot: [0.3, -0.2, 1.1], scale: 0.85, spin: 0, cam: 9.5, opacity: 0.45, wave: 0 },
  network: { pos: [0, 0, -2], rot: [0.2, 0, 0], scale: 1, spin: 0.08, cam: 9.5, opacity: 0.35, wave: 0 },
  waves: { pos: [0, -0.5, -1.5], rot: [0.5, 0, 1.2], scale: 0.85, spin: 0, cam: 9.5, opacity: 0.4, wave: 1 },
  code: { pos: [0, 0.4, -2.5], rot: [0.05, 0, 0], scale: 0.6, spin: 0, cam: 9.5, opacity: 0.35, wave: 0 },
  helix: { pos: [0, 0, -2.5], rot: [0, 0, 0.12], scale: 1, spin: 0.22, cam: 9.5, opacity: 0.35, wave: 0 },
  globe: { pos: [0, 1.2, -1.5], rot: [0.35, 0, 0], scale: 0.85, spin: 0.1, cam: 9.5, opacity: 0.5, wave: 0 },
};

const pointer = new THREE.Vector2(0, 0);
const smooth = (x: number) => x * x * (3 - 2 * x);

const vertex = /* glsl */ `
  uniform float uMix;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uWave;
  uniform vec3 uMouse;
  attribute vec3 aPosB;
  attribute vec3 aRand;
  varying vec3 vColor;
  varying float vAlpha;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;

  void main() {
    float m = uMix * uMix * (3.0 - 2.0 * uMix);
    vec3 p = mix(position, aPosB, m);
    // Particles burst outward mid-morph, then settle into the next shape.
    float burst = sin(uMix * 3.14159);
    p += (aRand - 0.5) * burst * 2.4;
    // Idle drift so the field always feels alive.
    p += 0.035 * vec3(sin(uTime * 0.7 + aRand.x * 40.0), cos(uTime * 0.6 + aRand.y * 40.0), sin(uTime * 0.5 + aRand.z * 40.0));
    // Travelling wave for the skills spectrum.
    p.y += uWave * 0.22 * sin(p.x * 1.4 + uTime * 1.2) * cos(p.z * 1.1 + uTime * 0.7);
    // Pointer repulsion.
    vec2 d = p.xy - uMouse.xy;
    float dist = length(d);
    p.xy += normalize(d + 1e-4) * (1.0 - smoothstep(0.0, 1.4, dist)) * 0.55;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + aRand.x * 60.0);
    gl_PointSize = uSize * (0.45 + aRand.y * 0.9) * uPixelRatio * twinkle / -mv.z;

    vec3 c = mix(uColorA, uColorB, smoothstep(0.15, 0.85, aRand.z));
    c = mix(c, uColorC, smoothstep(0.78, 1.0, aRand.x));
    c = mix(c, vec3(0.92, 0.97, 1.0), step(0.965, aRand.y));
    vColor = c;
    vAlpha = 0.45 + 0.55 * aRand.y;
  }
`;

const fragment = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = 1.0 - smoothstep(0.0, 0.5, d);
    float a = pow(core, 1.5);
    gl_FragColor = vec4(vColor, a * vAlpha * uOpacity);
  }
`;

function readScenes(): { el: Element; shape: ShapeName }[] {
  return Array.from(document.querySelectorAll<HTMLElement>("[data-scene]")).map((el) => ({
    el,
    shape: (el.dataset.scene as ShapeName) ?? "core",
  }));
}

/** Continuous scene position: 2.4 means "in scene 2, 40% of the way to scene 3". */
function sceneProgress(scenes: { el: Element }[]): number {
  if (!scenes.length) return 0;
  const cy = window.innerHeight * 0.55;
  for (let i = 0; i < scenes.length; i++) {
    const r = scenes[i].el.getBoundingClientRect();
    if (cy >= r.top && cy < r.bottom) {
      const f = (cy - r.top) / Math.max(1, r.height);
      // Hold the shape while reading; morph over the last stretch of the section.
      const start = r.height > window.innerHeight * 1.6 ? 0.82 : 0.62;
      const m = i < scenes.length - 1 ? THREE.MathUtils.clamp((f - start) / (1 - start), 0, 1) : 0;
      return i + m;
    }
  }
  const first = scenes[0].el.getBoundingClientRect();
  return cy < first.top ? 0 : scenes.length - 1;
}

function Field({ count, lite }: { count: number; lite: boolean }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const geo = useRef<THREE.BufferGeometry>(null);
  const { camera, gl } = useThree();
  const cfgs = lite ? MOBILE : DESKTOP;

  const shapes = useMemo(() => {
    const m = {} as Record<ShapeName, Float32Array>;
    (Object.keys(shapeBuilders) as ShapeName[]).forEach((k) => (m[k] = shapeBuilders[k](count)));
    return m;
  }, [count]);

  const buffers = useMemo(() => {
    const r = new Float32Array(count * 3);
    for (let i = 0; i < r.length; i++) r[i] = Math.random();
    return { a: shapes.core.slice(), b: shapes.core.slice(), rand: r };
  }, [count, shapes]);

  const uniforms = useMemo(
    () => ({
      uMix: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: lite ? 52 : 60 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uWave: { value: 0 },
      uOpacity: { value: 0 },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uColorA: { value: new THREE.Color("#3b82f6") },
      uColorB: { value: new THREE.Color("#38e1f5") },
      uColorC: { value: new THREE.Color("#a78bfa") },
    }),
    [gl, lite],
  );

  // Built by hand so the uniforms object updated each frame is the one the GPU program reads.
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [uniforms],
  );
  useEffect(() => () => material.dispose(), [material]);

  const state = useRef({
    scenes: [] as { el: Element; shape: ShapeName }[],
    progress: 0,
    pair: "",
    spinAngle: 0,
    ray: new THREE.Raycaster(),
    plane: new THREE.Plane(new THREE.Vector3(0, 0, 1), 0),
    hit: new THREE.Vector3(),
  });

  useEffect(() => {
    const refresh = () => (state.current.scenes = readScenes());
    refresh();
    // Sections can mount late (lazy content), so re-read them when the page changes size.
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);

  useFrame(({ clock }, dt) => {
    const s = state.current;
    const g = outer.current;
    const geom = geo.current;
    if (!g || !inner.current || !geom || !s.scenes.length) return;
    dt = Math.min(dt, 0.05);

    s.progress = THREE.MathUtils.damp(s.progress, sceneProgress(s.scenes), 4.5, dt);
    const ia = Math.min(Math.floor(s.progress), s.scenes.length - 1);
    const ib = Math.min(ia + 1, s.scenes.length - 1);
    const m = ia === ib ? 0 : s.progress - ia;
    const shapeA = s.scenes[ia].shape;
    const shapeB = s.scenes[ib].shape;

    const key = `${shapeA}>${shapeB}`;
    if (key !== s.pair) {
      s.pair = key;
      (geom.attributes.position.array as Float32Array).set(shapes[shapeA]);
      (geom.attributes.aPosB.array as Float32Array).set(shapes[shapeB]);
      geom.attributes.position.needsUpdate = true;
      geom.attributes.aPosB.needsUpdate = true;
    }

    const A = cfgs[shapeA];
    const B = cfgs[shapeB];
    const e = smooth(m);
    const lerp = THREE.MathUtils.lerp;
    const damp = THREE.MathUtils.damp;

    uniforms.uMix.value = m;
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uWave.value = lerp(A.wave, B.wave, e);
    uniforms.uOpacity.value = damp(uniforms.uOpacity.value, lerp(A.opacity, B.opacity, e), 2.5, dt);

    g.position.x = damp(g.position.x, lerp(A.pos[0], B.pos[0], e), 3, dt);
    g.position.y = damp(g.position.y, lerp(A.pos[1], B.pos[1], e), 3, dt);
    g.position.z = damp(g.position.z, lerp(A.pos[2], B.pos[2], e), 3, dt);
    g.rotation.x = damp(g.rotation.x, lerp(A.rot[0], B.rot[0], e) - pointer.y * 0.12, 3, dt);
    g.rotation.y = damp(g.rotation.y, lerp(A.rot[1], B.rot[1], e) + pointer.x * 0.25, 3, dt);
    g.rotation.z = damp(g.rotation.z, lerp(A.rot[2], B.rot[2], e), 3, dt);
    const sc = damp(g.scale.x, lerp(A.scale, B.scale, e), 3, dt);
    g.scale.setScalar(sc);

    // Spin shapes that read well from every side; ease non-spinning ones back to face the camera.
    const spin = lerp(A.spin, B.spin, e);
    if (spin > 0.01) s.spinAngle += dt * spin;
    else s.spinAngle = damp(s.spinAngle, Math.round(s.spinAngle / (Math.PI * 2)) * Math.PI * 2, 2.5, dt);
    inner.current.rotation.y = s.spinAngle;

    // Camera: gentle dolly per scene plus pointer parallax.
    const cam = lerp(A.cam, B.cam, e);
    camera.position.x = damp(camera.position.x, pointer.x * 0.45, 2.5, dt);
    camera.position.y = damp(camera.position.y, pointer.y * 0.3, 2.5, dt);
    camera.position.z = damp(camera.position.z, cam, 2.5, dt);
    camera.lookAt(0, 0, 0);

    // Pointer in the field's local space, for repulsion.
    s.ray.setFromCamera(pointer, camera);
    if (s.ray.ray.intersectPlane(s.plane, s.hit)) {
      inner.current.worldToLocal(s.hit);
      uniforms.uMouse.value.lerp(s.hit, 0.25);
    }
  });

  return (
    <group ref={outer}>
      <group ref={inner}>
        <points frustumCulled={false}>
          <bufferGeometry ref={geo}>
            <bufferAttribute attach="attributes-position" args={[buffers.a, 3]} />
            <bufferAttribute attach="attributes-aPosB" args={[buffers.b, 3]} />
            <bufferAttribute attach="attributes-aRand" args={[buffers.rand, 3]} />
          </bufferGeometry>
          <primitive object={material} attach="material" />
        </points>
      </group>
    </group>
  );
}

/** Distant stars for depth; they drift with scroll. */
function Stars({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const pos = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1)
        .normalize()
        .multiplyScalar(18 + Math.random() * 22);
      a.set([v.x, v.y, v.z], i * 3);
    }
    return a;
  }, [count]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.006;
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, window.scrollY * 0.00012, 2, dt);
  });
  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} sizeAttenuation color="#9fbfff" transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

export default function World({ lite, onReady }: { lite: boolean; onReady?: () => void }) {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    const onLeave = () => pointer.set(0, 0);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <Canvas
      dpr={lite ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 45, near: 0.1, far: 100 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <Field count={lite ? 4200 : 9000} lite={lite} />
      <Stars count={lite ? 600 : 1400} />
    </Canvas>
  );
}
