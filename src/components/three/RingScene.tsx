import { useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'

function Rig({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame((s, dt) => {
    if (!g.current) return
    const k = 1 - Math.pow(0.01, dt)
    g.current.rotation.y += (s.pointer.x * 0.35 - g.current.rotation.y) * k
    g.current.rotation.x += (-s.pointer.y * 0.25 - g.current.rotation.x) * k
  })
  return <group ref={g}>{children}</group>
}

function Spinner({ children, speed = 0.3, axis = 'z' }: { children: React.ReactNode; speed?: number; axis?: 'x' | 'y' | 'z' }) {
  const r = useRef<THREE.Group>(null)
  useFrame((_, dt) => r.current && (r.current.rotation[axis] += dt * speed))
  return <group ref={r}>{children}</group>
}

export default function RingScene() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, typeof window !== 'undefined' && innerWidth < 640 ? 8.4 : 7], fov: 40 }} gl={{ antialias: true, alpha: true }} style={{ position: 'absolute', inset: 0 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} position={[0, 3, 4]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#f26b1d" position={[-4, -1, 2]} scale={[3, 3, 1]} />
        <Lightformer form="ring" intensity={2} position={[4, 0, 3]} scale={2} />
      </Environment>
      <Rig>
        {/* the big soft grey ring behind the portrait */}
        <mesh>
          <torusGeometry args={[2.05, 0.42, 64, 160]} />
          <meshStandardMaterial color="#d9d9d6" roughness={0.55} metalness={0.05} />
        </mesh>
        {/* orbiting thin ring */}
        <Spinner speed={0.25}>
          <mesh>
            <torusGeometry args={[2.75, 0.008, 16, 220]} />
            <meshStandardMaterial color="#b5b5b0" />
          </mesh>
          <mesh position={[2.75, 0, 0]}>
            <sphereGeometry args={[0.09, 32, 32]} />
            <meshStandardMaterial color="#f26b1d" emissive="#f26b1d" emissiveIntensity={0.4} />
          </mesh>
        </Spinner>
        {/* decorative shapes, like the reference's floating ornaments */}
        <Float speed={2} rotationIntensity={1.2} floatIntensity={1.4}>
          <mesh position={[-1.9, 2.2, 0.6]}>
            <torusGeometry args={[0.28, 0.06, 32, 64]} />
            <meshStandardMaterial color="#f26b1d" roughness={0.25} metalness={0.6} />
          </mesh>
        </Float>
        <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.8}>
          <mesh position={[-2.5, 1.35, 0.9]}>
            <sphereGeometry args={[0.18, 48, 48]} />
            <meshStandardMaterial color="#0b0b0b" roughness={0.2} metalness={0.8} />
          </mesh>
        </Float>
        <Float speed={1.8} rotationIntensity={2} floatIntensity={1.2}>
          <mesh position={[-2.3, -1.6, 0.8]} rotation={[0.4, 0.6, 0.2]}>
            <octahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#0b0b0b" roughness={0.3} metalness={0.7} wireframe />
          </mesh>
        </Float>
        <Float speed={2.4} rotationIntensity={1.5} floatIntensity={1}>
          <mesh position={[2.4, 2.1, 0.5]}>
            <icosahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#f26b1d" roughness={0.3} metalness={0.4} flatShading />
          </mesh>
        </Float>
      </Rig>
    </Canvas>
  )
}
