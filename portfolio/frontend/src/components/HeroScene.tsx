import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Pointer position shared with the scene, updated from window events so the
// canvas can sit behind other content and still react to the mouse.
const pointer = { x: 0, y: 0 };

function Particles({ count = 900 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.7 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.8;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.025;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} sizeAttenuation color="#d4d9ff" transparent opacity={0.65} depthWrite={false} />
    </points>
  );
}

function Orbit({ radius, tilt, speed, color, dot }: { radius: number; tilt: [number, number, number]; speed: number; color: string; dot: string }) {
  const sat = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    if (sat.current) sat.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius, 0);
  });
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.004, 6, 220]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} />
      </mesh>
      <mesh ref={sat}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color={dot} />
      </mesh>
    </group>
  );
}

function Core() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    const g = group.current;
    if (!g) return;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.5);
    // Ease toward the pointer for a calm, weighted feel.
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.55 + scroll * 0.6, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.35 + scroll * 0.25, 3, dt);
    g.position.y = 0.45 + Math.sin(t * 0.6) * 0.07;
    if (inner.current) inner.current.rotation.y += dt * 0.18;
    if (shell.current) shell.current.rotation.y -= dt * 0.06;
  });

  return (
    <group ref={group} position={[0.55, 0.45, 0]}>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial color="#4a4f6a" metalness={0.15} roughness={0.42} flatShading />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.62, 1]} />
        <meshBasicMaterial color="#c9d0ff" wireframe transparent opacity={0.13} />
      </mesh>
      <Orbit radius={2.15} tilt={[1.15, 0.2, 0]} speed={0.45} color="#a9b5ff" dot="#c9d0ff" />
      <Orbit radius={2.45} tilt={[1.35, -0.55, 0.3]} speed={-0.32} color="#f2bf98" dot="#f6d3b8" />
    </group>
  );
}

export default function HeroScene({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 8.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => onReady?.()}
      >
        <ambientLight intensity={0.25} />
        <hemisphereLight args={["#b8c2ff", "#2a1d18", 0.9]} />
        <directionalLight position={[3.5, 2.5, 4]} intensity={2.4} color="#9fb0ff" />
        <directionalLight position={[-4, -2, 2]} intensity={1.8} color="#f2bf98" />
        <directionalLight position={[0, 4, -3]} intensity={0.8} color="#ffffff" />
        <Core />
        <Particles />
      </Canvas>
    </div>
  );
}
