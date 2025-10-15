"use client"

import { Suspense } from "react"
import React from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, ContactShadows, Float, useGLTF } from "@react-three/drei"

function Model({ url }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} position={[0, -0.6, 0]} />
}

function FallbackShape() {
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.7}>
      <mesh>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial color={"#7dd3fc"} roughness={0.35} metalness={0.15} />
      </mesh>
    </Float>
  )
}

/**
 * Props:
 * - modelUrl?: string (glb/gltf url)
 * - height?: number (px)
 * - autoRotate?: boolean
 * - hdrPreset?: "studio" | "city" | "dawn" | "forest" | "apartment" | "sunset" | "warehouse" | "park" | "lobby" | "night"
 */
export default function ThreeDViewer({ modelUrl, height = 320, autoRotate = true, hdrPreset = "studio" }) {
  return (
    <div className="glass shadow-soft rounded-2xl overflow-hidden" style={{ height }}>
      <Canvas camera={{ position: [2.4, 1.6, 2.4], fov: 45 }}>
        <Suspense fallback={null}>
          {modelUrl ? <Model url={modelUrl} /> : <FallbackShape />}
          <Environment preset={hdrPreset} background={false} />
          <ContactShadows position={[0, -1.1, 0]} opacity={0.25} blur={2.5} far={4} />
        </Suspense>
        <ambientLight intensity={0.65} />
        <directionalLight position={[2, 3, 2]} intensity={0.8} />
        <OrbitControls enablePan={false} autoRotate={autoRotate} autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  )
}
