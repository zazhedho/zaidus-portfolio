/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, CatmullRomCurve3, Object3D, Vector3 } from 'three'

function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, 'rgba(255,255,255,0.8)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 128, 128)
  return new CanvasTexture(canvas)
}
function Link({ from, to, radius = 0.055, color = '#858b8e' }) {
  const a = new Vector3(...from), b = new Vector3(...to)
  const mid = a.clone().add(b).multiplyScalar(0.5)
  const direction = b.clone().sub(a)
  const angle = Math.atan2(direction.z, direction.y)
  return <mesh position={mid.toArray()} rotation={[angle, 0, -Math.atan2(direction.x, Math.hypot(direction.y, direction.z))]}><cylinderGeometry args={[radius, radius, direction.length(), 8]} /><meshStandardMaterial color={color} metalness={0.65} roughness={0.35} /></mesh>
}
function Wheel({ wheelRef, z }) {
  return <group ref={wheelRef} position={[0, 0.48, z]}>
    <mesh rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.37, 0.11, 10, 24]} /><meshStandardMaterial color="#15191d" roughness={0.9} /></mesh>
    <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.29, 0.29, 0.12, 20]} /><meshStandardMaterial color="#667078" metalness={0.8} roughness={0.3} /></mesh>
    {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[0.075, 0, 0]} rotation={[i * Math.PI / 3, 0, 0]}><capsuleGeometry args={[0.018, 0.48, 3, 6]} /><meshStandardMaterial color="#c1c6c7" metalness={0.8} roughness={0.3} /></mesh>)}
    <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.08, 0.08, 0.2, 12]} /><meshStandardMaterial color="#292f35" metalness={0.7} /></mesh>
  </group>
}
export default function Bike({ bike }) {
  const group = useRef(), front = useRef(), rear = useRef(), smoke = useRef(), dust = useRef()
  const dummy = useMemo(() => new Object3D(), [])
  const elapsed = useRef(0)
  const glow = useMemo(glowTexture, [])
  const exhaust = useMemo(() => new CatmullRomCurve3([new Vector3(0.23, 0.7, 0.2), new Vector3(0.36, 0.45, 0), new Vector3(0.38, 0.42, -0.7), new Vector3(0.38, 0.52, -1.05)]), [])
  useEffect(() => () => glow.dispose(), [glow])
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const { x, z, heading, lean, speed } = bike.current
    group.current.position.set(x, 0, z)
    group.current.rotation.y = heading
    group.current.rotation.z += (lean - group.current.rotation.z) * (1 - Math.exp(-7 * dt))
    front.current.rotation.x += speed * dt / 0.48
    rear.current.rotation.x += speed * dt / 0.48
    elapsed.current += dt * Math.min(1, Math.abs(speed) / 3)
    for (let i = 0; i < 6; i++) {
      const age = (elapsed.current + i / 6) % 1
      dummy.position.set(x - Math.sin(heading) * (1.3 + age * 2), 0.25 + age * 0.8, z - Math.cos(heading) * (1.3 + age * 2))
      dummy.scale.setScalar(Math.abs(speed) > 0.3 ? (0.08 + age * 0.14) * (1 - age) : 0)
      dummy.updateMatrix(); smoke.current.setMatrixAt(i, dummy.matrix)
    }
    smoke.current.instanceMatrix.needsUpdate = true
    for (let i = 0; i < 8; i++) {
      const age = (elapsed.current * 2 + i / 8) % 1
      const side = (i % 2 ? 1 : -1) * age * 0.5
      dummy.position.set(x - Math.sin(heading) * (0.85 + age * 1.2) + Math.cos(heading) * side, 0.08 + age * 0.25, z - Math.cos(heading) * (0.85 + age * 1.2) - Math.sin(heading) * side)
      dummy.scale.setScalar(Math.abs(lean) > 0.18 && Math.abs(speed) > 2 ? 0.17 * (1 - age) : 0)
      dummy.updateMatrix(); dust.current.setMatrixAt(i, dummy.matrix)
    }
    dust.current.instanceMatrix.needsUpdate = true
  })
  return <>
    <instancedMesh ref={smoke} args={[null, null, 6]} frustumCulled={false}><sphereGeometry args={[1, 8, 6]} /><meshBasicMaterial color="#9ba6aa" transparent opacity={0.18} depthWrite={false} /></instancedMesh>
    <instancedMesh ref={dust} args={[null, null, 8]} frustumCulled={false}><sphereGeometry args={[1, 6, 4]} /><meshBasicMaterial color="#baa790" transparent opacity={0.23} depthWrite={false} /></instancedMesh>
    <group ref={group} scale={1.3}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} scale={[1.4, 2.1, 1]}><planeGeometry /><meshBasicMaterial map={glow} color="#080b10" transparent opacity={0.65} depthWrite={false} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 2]} scale={[1.8, 3, 1]}><planeGeometry /><meshBasicMaterial map={glow} color="#ffc078" transparent opacity={0.3} depthWrite={false} blending={2} /></mesh>
      <Wheel wheelRef={rear} z={-0.85} /><Wheel wheelRef={front} z={0.85} />
      {[-1, 1].map((s) => <group key={s}><Link from={[s * 0.19, 0.48, 0.85]} to={[s * 0.19, 1.35, 0.62]} /><Link from={[s * 0.18, 0.48, -0.85]} to={[s * 0.18, 0.7, 0.05]} color="#343c42" /><Link from={[s * 0.2, 1.3, 0.65]} to={[s * 0.55, 1.35, 0.63]} /><Link from={[s * 0.52, 1.35, 0.63]} to={[s * 0.63, 1.58, 0.6]} radius={0.025} /><mesh position={[s * 0.63, 1.6, 0.6]} scale={[0.15, 0.09, 0.06]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#252c33" metalness={0.5} /></mesh></group>)}
      {[-0.85, 0.85].map((z) => <mesh key={z} position={[0, 0.82, z]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.48, 0.045, 8, 20, Math.PI]} /><meshStandardMaterial color="#30363a" metalness={0.5} /></mesh>)}
      <mesh position={[0, 0.83, 0.18]} scale={[0.4, 0.32, 0.63]}><sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color="#f04b23" metalness={0.4} roughness={0.28} /></mesh>
      <mesh position={[0, 1.06, -0.52]} scale={[0.32, 0.12, 0.53]}><sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color="#24292d" roughness={0.68} /></mesh>
      <mesh position={[0, 1.12, 0.7]} scale={[0.29, 0.35, 0.24]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#e84620" metalness={0.4} roughness={0.3} /></mesh>
      <mesh position={[0, 1.17, 0.91]} scale={[0.22, 0.17, 0.07]}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color="#fff1d1" emissive="#ffb45d" emissiveIntensity={2} /></mesh>
      <mesh position={[0, 0.72, -0.05]} scale={[0.3, 0.25, 0.3]}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color="#575e62" metalness={0.8} roughness={0.4} /></mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 0.6 + i * 0.08, -0.05]}><cylinderGeometry args={[0.31, 0.31, 0.025, 12]} /><meshStandardMaterial color="#92999b" metalness={0.8} roughness={0.35} /></mesh>)}
      <mesh><tubeGeometry args={[exhaust, 20, 0.065, 8, false]} /><meshStandardMaterial color="#b4b9b8" metalness={0.85} roughness={0.25} /></mesh>
      <mesh position={[0, 1.06, -1.04]} scale={[0.2, 0.07, 0.04]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#e52415" emissive="#ff1808" emissiveIntensity={1.5} /></mesh>
      <mesh position={[0, 1.46, -0.2]} rotation={[0.5, 0, 0]} scale={[0.32, 0.47, 0.23]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#75889b" roughness={0.7} /></mesh>
      {[-1, 1].map((s) => <group key={s}><Link from={[s * 0.27, 1.65, -0.06]} to={[s * 0.48, 1.33, 0.65]} radius={0.09} color="#596c7b" /><Link from={[s * 0.25, 1.1, -0.52]} to={[s * 0.32, 0.63, -0.28]} radius={0.11} color="#303a46" /></group>)}
      <mesh position={[0, 1.99, 0.03]} scale={[0.29, 0.32, 0.3]}><sphereGeometry args={[1, 20, 14]} /><meshStandardMaterial color="#e4ddd0" metalness={0.25} roughness={0.3} /></mesh>
      <mesh position={[0, 2.02, 0.27]} scale={[0.24, 0.13, 0.08]}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color="#202d37" metalness={0.65} roughness={0.18} /></mesh>
    </group>
  </>
}
