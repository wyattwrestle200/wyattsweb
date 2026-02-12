import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const SplashSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.7;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={meshRef} scale={2.5}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="hsl(160, 84%, 39%)"
          transparent
          opacity={0.25}
          distort={0.5}
          speed={4}
          roughness={0.1}
          wireframe
        />
      </mesh>
    </Float>
  );
};

const SplashRing = ({ delay, size }: { delay: number; size: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime + delay) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} scale={size}>
      <torusGeometry args={[1, 0.02, 16, 100]} />
      <meshBasicMaterial color="hsl(160, 84%, 39%)" transparent opacity={0.3} />
    </mesh>
  );
};

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState(0); // 0=sphere, 1=text, 2=exit

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => setPhase(2), 2200);
    const t3 = setTimeout(() => onComplete(), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 3 && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          animate={phase === 2 ? { opacity: 0, scale: 1.15 } : { opacity: 1, scale: 1 }}
        >
          {/* 3D Background */}
          <div className="absolute inset-0">
            <Canvas camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: true, alpha: true }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[3, 3, 3]} intensity={1} color="hsl(160, 84%, 39%)" />
              <pointLight position={[-3, -3, 2]} intensity={0.5} color="hsl(45, 93%, 58%)" />
              <SplashSphere />
              <SplashRing delay={0} size={3.5} />
              <SplashRing delay={1} size={4.2} />
              <SplashRing delay={2} size={5} />
            </Canvas>
          </div>

          {/* Radial glow */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0.3] }}
            transition={{ duration: 2, times: [0, 0.5, 1] }}
            style={{
              background: "radial-gradient(circle at center, hsl(160 84% 39% / 0.15) 0%, transparent 60%)",
            }}
          />

          {/* Text content */}
          <div className="relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
              animate={phase >= 1 
                ? { opacity: 1, scale: 1, rotateY: 0 } 
                : { opacity: 0, scale: 0.5, rotateY: -90 }
              }
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
              style={{ perspective: "1000px" }}
            >
              <h1 className="font-display text-7xl md:text-9xl font-extrabold tracking-tighter">
                <span className="gradient-text">wyattsweb</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="text-muted-foreground text-lg tracking-[0.3em] uppercase mt-4 font-light">
                Digital Experiences
              </p>
            </motion.div>

            {/* Loading bar */}
            <motion.div className="mt-8 mx-auto w-48 h-[2px] bg-border/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "var(--gradient-primary)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
              />
            </motion.div>
          </div>

          {/* Corner particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-primary"
              initial={{
                x: (Math.random() - 0.5) * 400,
                y: (Math.random() - 0.5) * 400,
                opacity: 0,
              }}
              animate={{
                x: (Math.random() - 0.5) * 600,
                y: (Math.random() - 0.5) * 600,
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 2.5,
                delay: i * 0.2,
                repeat: 0,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
