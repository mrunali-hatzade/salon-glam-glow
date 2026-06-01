import { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdditiveBlending, Points } from "three";

function Particles() {
  const pointsRef = useRef<Points>(null);

  const particleCount = 1000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      // Distribute particles in a double-cone / hourglass shape for elegant luxury flow
      const radius = 2 + Math.random() * 6;
      const angle = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.5) * 10;
      
      pos[i] = Math.cos(angle) * radius * (1 - Math.abs(height) / 12);
      pos[i + 1] = height;
      pos[i + 2] = Math.sin(angle) * radius * (1 - Math.abs(height) / 12);
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      // Rotation over time
      pointsRef.current.rotation.y = time * 0.04;
      pointsRef.current.rotation.x = time * 0.02;
      
      // Floating wave movement
      const positionsArray = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const xIndex = i * 3;
        
        // Gentle wave oscillation
        positionsArray[xIndex + 1] += Math.sin(time + positionsArray[xIndex] * 0.5) * 0.001;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      
      // Mouse trailing response using native R3F pointer coordinates (no React state updates)
      const mouseX = state.pointer.x;
      const mouseY = state.pointer.y;
      pointsRef.current.position.x += (mouseX * 2 - pointsRef.current.position.x) * 0.05;
      pointsRef.current.position.y += (mouseY * 1.5 - pointsRef.current.position.y) * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#C5A880"
        transparent
        opacity={0.35}
        sizeAttenuation={true}
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}

export default function ThreeBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Particles />
      </Canvas>
      {/* Background Soft Glow spots */}
      <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-luxury-gold/3 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] bg-luxury-rose/3 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
}
