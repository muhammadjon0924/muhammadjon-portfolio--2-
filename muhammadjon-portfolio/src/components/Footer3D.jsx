import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles, Environment, Lightformer } from '@react-three/drei'
const mobile = window.matchMedia('(max-width: 768px)').matches
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
function Scene() {
  const g = useRef(), r1 = useRef(), r2 = useRef(), k = useRef()
  useFrame(({ pointer }, d) => {
    if (still) return
    g.current.rotation.y += (pointer.x * 0.8 - g.current.rotation.y) * 0.05
    g.current.rotation.x += (-pointer.y * 0.5 - g.current.rotation.x) * 0.05
    r1.current.rotation.x += d * 0.3; r2.current.rotation.y += d * 0.4; k.current.rotation.x += d * 0.5; k.current.rotation.y += d * 0.3
  })
  return (
    <group ref={g} position={[0, -0.2, 0]} scale={mobile ? 0.75 : 1}>
      <Float speed={still ? 0 : 1.4} floatIntensity={1}>
        <mesh><sphereGeometry args={[1.5, mobile ? 32 : 64, mobile ? 32 : 64]} /><MeshDistortMaterial color="#8d8da0" metalness={1} roughness={0.12} distort={0.3} speed={still ? 0 : 1.6} /></mesh>
        <mesh ref={r1} rotation={[1.1, 0.2, 0]}><torusGeometry args={[2.5, 0.02, 16, 140]} /><meshBasicMaterial color="#38bdf8" /></mesh>
        <mesh ref={r2} rotation={[0.3, 0, 0.8]}><torusGeometry args={[3.1, 0.015, 16, 140]} /><meshBasicMaterial color="#8b5cf6" /></mesh>
        <mesh ref={k} position={[-2.9, 1, 0]} scale={0.32}><torusKnotGeometry args={[1, 0.3, 120, 16]} /><meshStandardMaterial color="#c4b5fd" metalness={1} roughness={0.15} /></mesh>
        <mesh position={[2.9, -0.9, 0.5]} scale={0.35}><octahedronGeometry args={[1]} /><meshStandardMaterial color="#7dd3fc" metalness={1} roughness={0.2} wireframe /></mesh>
      </Float>
    </group>
  )
}
export default function Footer3D({ active }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, mobile ? 1.25 : 1.75]} eventSource={document.getElementById('root')} eventPrefix="client">
      <ambientLight intensity={0.3} /><pointLight position={[4, 3, 4]} color="#8b5cf6" intensity={70} /><pointLight position={[-4, -2, 3]} color="#38bdf8" intensity={50} />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[3, 3, 3]} scale={[4, 4, 1]} color="#8b5cf6" />
        <Lightformer intensity={3} position={[-4, -1, 2]} scale={[4, 4, 1]} color="#38bdf8" />
        <Lightformer intensity={2} position={[0, 5, -3]} scale={[6, 2, 1]} color="#ffffff" />
      </Environment>
      <Scene /><Sparkles count={mobile ? 30 : 90} scale={[12, 6, 6]} size={2} speed={still ? 0 : 0.4} color="#a78bfa" />
    </Canvas>
  )
}
