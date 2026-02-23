/*"use client";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  Center,
} from "@react-three/drei";
import { Suspense } from "react";

function Model() {
  const { scene } = useGLTF("/models/laptop.glb");

  return (
    <Center>
      <primitive object={scene} scale={6} />
    </Center>
  );
}

export default function LaptopModel() {
  return (
    <div className="w-full max-w-[700px] h-[550px]">
      <Canvas
        camera={{
          position: [0, 1.3, 3],
          fov: 40,
        }}
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <directionalLight position={[-5, 5, -5]} intensity={1.5} />

        <Environment preset="city" />

        <Suspense fallback={null}>
          <Model />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>
    </div>
  );
}*/