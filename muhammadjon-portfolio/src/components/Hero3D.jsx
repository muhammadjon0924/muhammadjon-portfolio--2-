import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles, Environment, Lightformer } from '@react-three/drei'
const mobile = window.matchMedia('(max-width: 768px)').matches
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
function Orb() {
  const g = useRef(), ring = useRef()
  useFrame(({ pointer }, d) => {
    if (still) return
    g.current.rotation.y += (pointer.x * 0.6 - g.current.rotation.y) * 0.05
    g.current.rotation.x += (-pointer.y * 0.4 - g.current.rotation.x) * 0.05
    ring.current.rotation.z += d * 0.2
  })
  return (
    <group ref={g}>
      <Float speed={still ? 0 : 1.5} floatIntensity={1.2}>
        <mesh><sphereGeometry args={[1.6, mobile ? 32 : 64, mobile ? 32 : 64]} /><MeshDistortMaterial color="#9a9aab" metalness={1} roughness={0.15} distort={0.25} speed={still ? 0 : 1.5} /></mesh>
        <mesh ref={ring} rotation={[1.2, 0.3, 0]}><torusGeometry args={[2.4, 0.012, 16, 120]} /><meshBasicMaterial color="#38bdf8" /></mesh>
      </Float>
    </group>
  )
}
export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, mobile ? 1.25 : 1.75]} eventSource={document.getElementById('root')} eventPrefix="client">
      <ambientLight intensity={0.3} /><pointLight position={[4, 3, 4]} color="#8b5cf6" intensity={60} /><pointLight position={[-4, -2, 3]} color="#38bdf8" intensity={40} />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[3, 3, 3]} scale={[4, 4, 1]} color="#8b5cf6" />
        <Lightformer intensity={3} position={[-4, -1, 2]} scale={[4, 4, 1]} color="#38bdf8" />
        <Lightformer intensity={2} position={[0, 5, -3]} scale={[6, 2, 1]} color="#ffffff" />
      </Environment>
      <Orb /><Sparkles count={mobile ? 25 : 70} scale={9} size={2} speed={still ? 0 : 0.4} color="#a78bfa" />
    </Canvas>
  )
}
