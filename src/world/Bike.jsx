/* eslint-disable react/no-unknown-property */
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Object3D } from 'three'

export default function Bike({ bike }) {
  const group = useRef()
  const front = useRef()
  const rear = useRef()
  const smoke = useRef()
  const dummy = useRef(new Object3D())
  const elapsed = useRef(0)
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const { x, z, heading, lean, speed } = bike.current
    group.current.position.set(x, 0, z)
    group.current.rotation.set(0, heading, lean)
    front.current.rotation.x += speed * dt / 0.48
    rear.current.rotation.x += speed * dt / 0.48
    elapsed.current += dt * Math.min(1, Math.abs(speed) / 3)
    for (let i = 0; i < 6; i++) {
      const age = (elapsed.current + i / 6) % 1
      const obj = dummy.current
      obj.position.set(x - Math.sin(heading) * (1.3 + age * 2), 0.25 + age * 0.8, z - Math.cos(heading) * (1.3 + age * 2))
      obj.scale.setScalar(Math.abs(speed) > 0.3 ? 0.08 + age * 0.14 : 0)
      obj.updateMatrix()
      smoke.current.setMatrixAt(i, obj.matrix)
    }
    smoke.current.instanceMatrix.needsUpdate = true
  })
  return <>
    <instancedMesh ref={smoke} args={[null, null, 6]} frustumCulled={false}><sphereGeometry args={[1, 6, 4]} /><meshBasicMaterial color="#888888" transparent opacity={0.25} depthWrite={false} /></instancedMesh>
    <group ref={group}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}><circleGeometry args={[1.2, 24]} /><meshBasicMaterial color="#080808" /></mesh>
      {[[-0.85, rear], [0.85, front]].map(([z, ref]) => <group key={z} ref={ref} position={[0, 0.48, z]}>
        <mesh rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.37, 0.11, 8, 16]} /><meshStandardMaterial color="#171717" /></mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.3, 0.3, 0.13, 12]} /><meshStandardMaterial color="#888888" metalness={0.6} roughness={0.4} /></mesh>
        <mesh position={[0.075, 0, 0]}><boxGeometry args={[0.02, 0.55, 0.04]} /><meshStandardMaterial color="#292929" /></mesh>
        <mesh position={[0.075, 0, 0]}><boxGeometry args={[0.02, 0.04, 0.55]} /><meshStandardMaterial color="#292929" /></mesh>
      </group>)}
      <mesh position={[0, 0.75, 0]}><boxGeometry args={[0.35, 0.22, 1.45]} /><meshStandardMaterial color="#666666" /></mesh>
      <mesh position={[0, 1.02, 0.25]}><sphereGeometry args={[0.42, 12, 8]} /><meshStandardMaterial color="#f04b23" /></mesh>
      <mesh position={[0, 1.02, -0.48]}><boxGeometry args={[0.48, 0.18, 0.7]} /><meshStandardMaterial color="#242424" /></mesh>
      <mesh position={[0, 1.25, 0.75]}><boxGeometry args={[1.1, 0.08, 0.08]} /><meshStandardMaterial color="#a4a4a4" /></mesh>
      {[-0.49, 0.49].map((x) => <mesh key={x} position={[x, 1.25, 0.75]}><boxGeometry args={[0.2, 0.13, 0.13]} /><meshStandardMaterial color="#171717" /></mesh>)}
      <mesh position={[0, 1.05, 1.03]}><sphereGeometry args={[0.18, 12, 8]} /><meshStandardMaterial color="#fff5db" emissive="#ffbb66" emissiveIntensity={2} /></mesh>
      <mesh position={[0, 0.99, -1]}><boxGeometry args={[0.28, 0.12, 0.08]} /><meshStandardMaterial color="#c21c16" emissive="#a10000" /></mesh>
      <mesh position={[0.35, 0.55, -0.45]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.09, 0.13, 0.9, 8]} /><meshStandardMaterial color="#aaaaaa" metalness={0.7} roughness={0.4} /></mesh>
      <mesh position={[0, 1.5, -0.18]} rotation={[0.25, 0, 0]}><boxGeometry args={[0.58, 0.72, 0.38]} /><meshStandardMaterial color="#4b4e55" /></mesh>
      <mesh position={[0, 2.03, -0.08]}><sphereGeometry args={[0.3, 12, 8]} /><meshStandardMaterial color="#e1ded6" /></mesh>
      <mesh position={[0, 2.05, 0.17]}><boxGeometry args={[0.42, 0.16, 0.08]} /><meshStandardMaterial color="#20252a" /></mesh>
    </group>
  </>
}
