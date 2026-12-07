/* eslint-disable react/no-unknown-property */
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, DoubleSide, Object3D, RepeatWrapping, Shape, ShapeGeometry, SRGBColorSpace } from 'three'

function blob(r, seed, grow = 1) {
  const shape = new Shape()
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2
    const rr = r * grow * (1 + 0.16 * Math.sin(3 * a + seed) + 0.09 * Math.sin(5 * a + seed * 2))
    const x = Math.cos(a) * rr, y = Math.sin(a) * rr
    if (i) shape.lineTo(x, y); else shape.moveTo(x, y)
  }
  const geometry = new ShapeGeometry(shape, 12)
  geometry.rotateX(-Math.PI / 2)
  return geometry
}
function rippleTexture() {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 256, 256)
  ctx.strokeStyle = '#a9defa'; ctx.lineWidth = 3
  for (let i = 0; i < 9; i++) { const x = (i * 97) % 256, y = (i * 61 + 30) % 256, w = 20 + (i % 3) * 14; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.4, 0, 0, Math.PI * 2); ctx.stroke() }
  const texture = new CanvasTexture(canvas); texture.colorSpace = SRGBColorSpace; texture.wrapS = texture.wrapT = RepeatWrapping; texture.repeat.set(2, 2)
  return texture
}
function Shore({ item, y, children }) {
  const water = useMemo(() => blob(item.r, item.seed), [item])
  const bank = useMemo(() => blob(item.r, item.seed, 1.28), [item])
  useEffect(() => () => { water.dispose(); bank.dispose() }, [water, bank])
  return <group position={[item.x, 0, item.z]}>
    <mesh geometry={bank} position={[0, y, 0]}><meshStandardMaterial color="#d9c28f" roughness={1} side={DoubleSide} /></mesh>
    {children(water)}
  </group>
}
function Plants({ ponds }) {
  const reeds = useRef(), pads = useRef()
  const spots = useMemo(() => ponds.flatMap((p) => Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2 + p.seed; const rr = p.r * 1.22; return { x: p.x + Math.cos(a) * rr, z: p.z + Math.sin(a) * rr, s: 0.8 + ((i * 7 + p.seed) % 5) / 6 } })), [ponds])
  const lilies = useMemo(() => ponds.flatMap((p) => Array.from({ length: 3 }, (_, i) => { const a = i * 2.1 + p.seed; return { x: p.x + Math.cos(a) * p.r * 0.45, z: p.z + Math.sin(a) * p.r * 0.45 } })), [ponds])
  useLayoutEffect(() => {
    const o = new Object3D()
    spots.forEach((s, i) => { o.position.set(s.x, 0.7 * s.s, s.z); o.rotation.set(0, i, 0.08); o.scale.setScalar(s.s); o.updateMatrix(); reeds.current.setMatrixAt(i, o.matrix) })
    lilies.forEach((s, i) => { o.position.set(s.x, 0.09, s.z); o.rotation.set(0, i, 0); o.scale.setScalar(1); o.updateMatrix(); pads.current.setMatrixAt(i, o.matrix) })
    reeds.current.instanceMatrix.needsUpdate = pads.current.instanceMatrix.needsUpdate = true
  }, [spots, lilies])
  return <>
    <instancedMesh ref={reeds} args={[null, null, spots.length]}><coneGeometry args={[0.07, 1.4, 5]} /><meshStandardMaterial color="#4f9f5c" /></instancedMesh>
    <instancedMesh ref={pads} args={[null, null, lilies.length]}><cylinderGeometry args={[0.55, 0.55, 0.04, 14]} /><meshStandardMaterial color="#3f9a55" /></instancedMesh>
  </>
}
export default function Water({ ponds, puddles }) {
  const texture = useMemo(rippleTexture, [])
  useEffect(() => () => texture.dispose(), [texture])
  useFrame(({ clock }) => { texture.offset.set(clock.elapsedTime * 0.012, clock.elapsedTime * 0.008) })
  const material = <meshStandardMaterial color="#3fb8e3" map={texture} roughness={0.12} metalness={0.15} emissive="#1b6f9a" emissiveIntensity={0.3} />
  return <>
    {ponds.map((pond) => <Shore key={pond.seed} item={pond} y={0.035}>{(geometry) => <mesh geometry={geometry} position={[0, 0.06, 0]}>{material}</mesh>}</Shore>)}
    {puddles.map((puddle) => <Shore key={puddle.seed} item={puddle} y={0.05}>{(geometry) => <mesh geometry={geometry} position={[0, 0.07, 0]}>{material}</mesh>}</Shore>)}
    <Plants ponds={ponds} />
  </>
}
