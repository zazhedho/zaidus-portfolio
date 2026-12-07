/* eslint-disable react/no-unknown-property */
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Bike({ bike }) {
  const group = useRef()
  useFrame(() => {
    const { x, z, heading, lean } = bike.current
    group.current.position.set(x, 0, z)
    group.current.rotation.set(0, heading, lean)
  })
  return <group ref={group}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}><circleGeometry args={[1.5, 24]} /><meshBasicMaterial color="#080808" /></mesh>
    {[-1, 1].map((z) => <mesh key={z} position={[0, 0.5, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.5, 0.5, 0.35, 16]} /><meshStandardMaterial color="#111111" /></mesh>)}
    <mesh position={[0, 0.85, 0]}><boxGeometry args={[0.7, 0.5, 1.8]} /><meshStandardMaterial color="#f04b23" /></mesh>
    <mesh position={[0, 1.5, -0.15]}><boxGeometry args={[0.65, 0.9, 0.55]} /><meshStandardMaterial color="#2054ff" /></mesh>
    <mesh position={[0, 2.15, -0.05]}><sphereGeometry args={[0.34, 12, 8]} /><meshStandardMaterial color="#c7bcff" /></mesh>
  </group>
}
