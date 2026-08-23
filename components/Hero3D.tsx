"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

function DataSphere({ low }: { low: boolean }) {
  const group = useRef<Group>(null);
  const inner = useRef<any>(null);
  const ringA = useRef<Group>(null);
  const ringB = useRef<Group>(null);
  const stars = useRef<Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const spin = useRef(0);

  useEffect(() => {
    const handler = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", handler, { passive: true });
    return () => window.removeEventListener("pointermove", handler);
  }, []);

  const starPositions = useMemo(() => {
    const count = low ? 60 : 150;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [low]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    spin.current += delta * 0.14;
    const t = state.clock.elapsedTime;

    const targetY = spin.current + mouse.current.x * 0.42;
    const targetX = mouse.current.y * 0.22;
    g.rotation.y += (targetY - g.rotation.y) * 0.055;
    g.rotation.x += (targetX - g.rotation.x) * 0.055;

    if (inner.current) {
      const s = 1 + Math.sin(t * 1.15) * 0.045;
      inner.current.scale.setScalar(s);
    }
    if (ringA.current) {
      ringA.current.rotation.z += delta * 0.22;
      ringA.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.08;
    }
    if (ringB.current) {
      ringB.current.rotation.z -= delta * 0.16;
      ringB.current.rotation.x = -0.85 + Math.cos(t * 0.33) * 0.08;
    }
    if (stars.current) stars.current.rotation.y += delta * 0.03;
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 5, 5]} intensity={1.7} color="#bae6fd" />
      <pointLight position={[-4, -3, -4]} intensity={50} color="#8b5cf6" />
      <pointLight position={[3, 2, 4]} intensity={30} color="#38bdf8" />

      <group ref={group}>
        {/* outer wireframe shell */}
        <mesh>
          <icosahedronGeometry args={[1.22, low ? 0 : 1]} />
          <meshBasicMaterial
            color="#38bdf8"
            wireframe
            transparent
            opacity={0.32}
          />
        </mesh>
        {/* glowing core */}
        <mesh ref={inner}>
          <icosahedronGeometry args={[0.95, 2]} />
          <meshStandardMaterial
            color="#0c4a6e"
            emissive="#0ea5e9"
            emissiveIntensity={0.55}
            metalness={0.85}
            roughness={0.18}
            flatShading
          />
        </mesh>
        {/* orbital rings */}
        <group ref={ringA}>
          <mesh>
            <torusGeometry args={[1.95, 0.012, 8, 120]} />
            <meshBasicMaterial color="#8b5cf6" transparent opacity={0.55} />
          </mesh>
        </group>
        <group ref={ringB}>
          <mesh>
            <torusGeometry args={[2.4, 0.01, 8, 120]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.38} />
          </mesh>
        </group>
      </group>

      {/* particle field */}
      <group ref={stars}>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[starPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.038}
            color="#7dd3fc"
            transparent
            opacity={0.7}
            sizeAttenuation
          />
        </points>
      </group>
    </>
  );
}

export default function Hero3D({ low = false }: { low?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "80px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.2, 6.6], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible ? "always" : "never"}
        style={{ pointerEvents: "none" }}
      >
        <DataSphere low={low} />
      </Canvas>
    </div>
  );
}
