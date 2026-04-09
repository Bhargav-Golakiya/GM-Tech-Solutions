import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";
import * as THREE from "three";

/* ── Floating hero geometry ─────────────────────────────────── */
function HeroGeometry({ mouse }: { mouse: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current || !wireRef.current) return;
    meshRef.current.rotation.x += delta * 0.18;
    meshRef.current.rotation.y += delta * 0.28;
    // subtle mouse parallax
    meshRef.current.rotation.x += (mouse.y * 0.4 - meshRef.current.rotation.x) * 0.03;
    meshRef.current.rotation.y += (mouse.x * 0.4 - meshRef.current.rotation.y) * 0.03;
    wireRef.current.rotation.copy(meshRef.current.rotation);
    wireRef.current.rotation.x -= delta * 0.05;
    wireRef.current.rotation.z += delta * 0.1;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.6}>
      {/* Solid core */}
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.2, 0.38, 180, 16]} />
        <meshPhongMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={0.3}
          shininess={120}
          transparent
          opacity={0.55}
          wireframe={false}
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh ref={wireRef}>
        <torusKnotGeometry args={[1.22, 0.4, 70, 8]} />
        <meshBasicMaterial color="#7dd3fc" wireframe transparent opacity={0.18} />
      </mesh>
    </Float>
  );
}

/* ── 3D Particle cloud ──────────────────────────────────────── */
function ParticleCloud() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 2200;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#38bdf8"),
      new THREE.Color("#a78bfa"),
      new THREE.Color("#22d3ee"),
      new THREE.Color("#818cf8"),
      new THREE.Color("#f0abfc"),
    ];
    for (let i = 0; i < count; i++) {
      const r = 10 + Math.random() * 30;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 15;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.025;
      pointsRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.012) * 0.15;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} vertexColors transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

/* ── Camera mouse drift ─────────────────────────────────────── */
function CameraRig({ mouse }: { mouse: { x: number; y: number } }) {
  const { camera, size } = useThree();

  // Responsive FOV — wider on portrait / narrow screens
  useEffect(() => {
    const aspect = size.width / size.height;
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = aspect < 0.8 ? 90 : aspect < 1.2 ? 75 : 60;
      camera.position.z = aspect < 0.8 ? 10 : aspect < 1.2 ? 9 : 8;
      camera.updateProjectionMatrix();
    }
  }, [camera, size]);

  useFrame(() => {
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.y * 0.4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ── Scene grid plane ────────────────────────────────────────── */
function GridPlane() {
  return (
    <gridHelper
      args={[80, 40, "#1e3a5f", "#0f2132"]}
      position={[0, -8, -10]}
      rotation={[0.1, 0, 0]}
    />
  );
}

/* ── Main exported canvas ───────────────────────────────────── */
interface ThreeBackgroundProps {
  mouse: { x: number; y: number };
}

const ThreeBackground = ({ mouse }: ThreeBackgroundProps) => {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ position: "absolute", inset: 0, zIndex: 0 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#38bdf8" />
      <pointLight position={[-5, -3, 3]} intensity={0.8} color="#a78bfa" />
      <pointLight position={[0, -5, -5]} intensity={0.5} color="#22d3ee" />

      {/* Scene elements */}
      <Stars radius={80} depth={60} count={3000} factor={3} saturation={0.4} fade speed={0.6} />
      <ParticleCloud />
      <GridPlane />
      <HeroGeometry mouse={mouse} />
      <CameraRig mouse={mouse} />
    </Canvas>
  );
};

export default ThreeBackground;
