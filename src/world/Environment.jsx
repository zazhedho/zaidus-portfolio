/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo } from 'react'
import { BackSide, CanvasTexture, DoubleSide, SRGBColorSpace } from 'three'

function groundTexture() {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(256, 256, 20, 256, 256, 360)
  gradient.addColorStop(0, '#343b3d'); gradient.addColorStop(0.7, '#252c30'); gradient.addColorStop(1, '#111820')
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 2400; i++) {
    const x = (i * 73 + i * i * 17) % 512, y = (i * 137 + i * i * 7) % 512
    ctx.fillStyle = i % 2 ? '#ffffff08' : '#00000010'; ctx.fillRect(x, y, 2, 2)
  }
  const texture = new CanvasTexture(canvas); texture.colorSpace = SRGBColorSpace
  return texture
}
function skyTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 4; canvas.height = 256
  const ctx = canvas.getContext('2d'), gradient = ctx.createLinearGradient(0, 0, 0, 256)
  gradient.addColorStop(0, '#111927'); gradient.addColorStop(0.48, '#2a303a'); gradient.addColorStop(0.65, '#624638'); gradient.addColorStop(1, '#20232a')
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 4, 256)
  const texture = new CanvasTexture(canvas); texture.colorSpace = SRGBColorSpace
  return texture
}
function Road({ a, b }) {
  const dx = b.x - a.x, dz = b.z - a.z, length = Math.hypot(dx, dz)
  return <group position={[(a.x + b.x) / 2, 0.025, (a.z + b.z) / 2]} rotation={[0, Math.atan2(dx, dz), 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[5.8, length]} /><meshStandardMaterial color="#22282d" roughness={1} /></mesh>
    {Array.from({ length: Math.floor(length / 3) }, (_, i) => <mesh key={i} position={[0, 0.008, -length / 2 + i * 3 + 1.5]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.1, 1.3]} /><meshBasicMaterial color="#77756a" /></mesh>)}
  </group>
}
export default function Environment({ world }) {
  const ground = useMemo(groundTexture, [])
  const sky = useMemo(skyTexture, [])
  useEffect(() => () => { ground.dispose(); sky.dispose() }, [ground, sky])
  const about = world.zones[0]
  return <>
    <color attach="background" args={['#121924']} />
    <mesh><sphereGeometry args={[world.half * 2.2, 32, 16]} /><meshBasicMaterial map={sky} side={BackSide} fog={false} depthWrite={false} /></mesh>
    <fog attach="fog" args={['#20232a', world.half * 0.75, world.half * 2.1]} />
    <hemisphereLight args={['#a7bed0', '#423027', 1.35]} /><directionalLight color="#ffcc9d" position={[15, 22, -12]} intensity={2} /><directionalLight color="#758eaf" position={[-15, 8, 18]} intensity={0.7} />
    <mesh position={[0, -1, 0]}><cylinderGeometry args={[world.half * 1.45, world.half * 1.4, 2, 64]} /><meshStandardMaterial color="#1a2026" /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}><circleGeometry args={[world.half * 1.45, 64]} /><meshStandardMaterial map={ground} roughness={1} side={DoubleSide} /></mesh>
    {world.zones.slice(1).map((zone) => <Road key={zone.id} a={about} b={zone} />)}
    {world.zones.map((zone) => <group key={zone.id} position={[zone.x, 0.04, zone.z]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh><circleGeometry args={[3.5, 40]} /><meshBasicMaterial color="#3b302b" transparent opacity={0.45} depthWrite={false} /></mesh>
      <mesh position={[0, 0, 0.005]}><ringGeometry args={[3.35, 3.43, 40]} /><meshBasicMaterial color="#f07c49" transparent opacity={0.7} /></mesh>
    </group>)}
  </>
}
