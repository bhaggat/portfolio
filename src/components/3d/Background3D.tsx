/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
// @ts-expect-error maath types are missing
import * as random from "maath/random/dist/maath-random.esm";

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ParticleLayer = ({
  count,
  radius,
  color,
  size,
  speed,
}: {
  count: number;
  radius: number;
  color: string;
  size: number;
  speed: number;
}) => {
  const ref = useRef<any>(null);
  const [positions] = useState(() =>
    random.inSphere(new Float32Array(count * 3), { radius }),
  );

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta * speed * 0.6;
    ref.current.rotation.y -= delta * speed;
    const targetX = state.pointer.y * 0.04;
    const targetY = state.pointer.x * 0.04;
    ref.current.position.x += (targetY - ref.current.position.x) * 0.02;
    ref.current.position.y += (targetX - ref.current.position.y) * 0.02;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={size}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.45}
      />
    </Points>
  );
};

const Background3D = () => {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => true,
  );

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        opacity: 0.55,
        pointerEvents: "none",
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 1.4], fov: 55 }}
        gl={{ antialias: false, powerPreference: "low-power" }}
      >
        <group rotation={[0, 0, Math.PI / 5]}>
          <ParticleLayer
            count={650}
            radius={1.8}
            color="#8b7dff"
            size={0.0045}
            speed={0.035}
          />
          <ParticleLayer
            count={320}
            radius={1.5}
            color="#22d3ee"
            size={0.004}
            speed={-0.025}
          />
        </group>
      </Canvas>
    </div>
  );
};

export default Background3D;
