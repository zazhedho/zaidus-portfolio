/* eslint-disable react/no-unknown-property */
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BackSide, BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute, Object3D, RepeatWrapping, SRGBColorSpace } from 'three'
import { buildRoads, ROAD_WIDTH } from './roads.js'

const BALLOONS = ['#ff5a36', '#ffd23f', '#3ec6e0', '#b79cff', '#7be495']

function rand(i) { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v) }
function groundTexture(half) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#6cbf6e'; ctx.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 16; i++) { ctx.fillStyle = i % 2 ? '#ffffff0d' : '#0000000c'; ctx.fillRect(0, i * 32, 512, 32) }
  for (let i = 0; i < 1800; i++) { ctx.fillStyle = ['#8fd480', '#4f9f5c', '#a6e08c'][i % 3] + '55'; ctx.fillRect(rand(i) * 512, rand(i + 9000) * 512, 3, 3) }
  const texture = new CanvasTexture(canvas); texture.colorSpace = SRGBColorSpace
  texture.wrapS = texture.wrapT = RepeatWrapping; texture.repeat.set(half / 14, half / 14)
  return texture
}
function skyTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 4; canvas.height = 256
  const ctx = canvas.getContext('2d'), gradient = ctx.createLinearGradient(0, 0, 0, 256)
  gradient.addColorStop(0, '#3f78d6'); gradient.addColorStop(0.42, '#8cc3f0'); gradient.addColorStop(0.58, '#ffdca8'); gradient.addColorStop(0.66, '#ffb27c'); gradient.addColorStop(1, '#6cbf6e')
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 4, 256)
  const texture = new CanvasTexture(canvas); texture.colorSpace = SRGBColorSpace
  return texture
}
function Ribbon({ points, closed, width, color, y }) {
  const geometry = useMemo(() => {
    const n = points.length, position = [], index = []
    points.forEach((p, i) => {
      const a = points[closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = points[closed ? (i + 1) % n : Math.min(n - 1, i + 1)]
      const tx = b.x - a.x, tz = b.z - a.z, len = Math.hypot(tx, tz) || 1
      const nx = -tz / len * width / 2, nz = tx / len * width / 2
      position.push(p.x + nx, y, p.z + nz, p.x - nx, y, p.z - nz)
    })
    const last = closed ? n : n - 1
    for (let i = 0; i < last; i++) { const a = i * 2, b = ((i + 1) % n) * 2; index.push(a, a + 1, b, a + 1, b + 1, b) }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(position, 3)); g.setIndex(index); g.computeVertexNormals()
    return g
  }, [points, closed, width, y])
  useEffect(() => () => geometry.dispose(), [geometry])
  return <mesh geometry={geometry}><meshStandardMaterial color={color} roughness={1} side={DoubleSide} /></mesh>
}
function Road({ road }) {
  return <>
    <Ribbon points={road.points} closed={road.closed} width={ROAD_WIDTH + 0.7} color="#b98f5c" y={0.03} />
    <Ribbon points={road.points} closed={road.closed} width={ROAD_WIDTH} color="#e6cf9f" y={0.04} />
  </>
}
function Clouds({ half }) {
  const mesh = useRef(), group = useRef()
  const items = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ x: (rand(i) - 0.5) * half * 3.2, y: 38 + rand(i + 50) * 22, z: (rand(i + 99) - 0.3) * half * 2.4, s: 5 + rand(i + 7) * 7 })), [half])
  useLayoutEffect(() => {
    const o = new Object3D(); let n = 0
    items.forEach((c) => { for (let k = 0; k < 4; k++) { o.position.set(c.x + (k - 1.5) * c.s * 0.8, c.y + (k % 2) * c.s * 0.2, c.z); o.scale.set(c.s * (1 - k * 0.1), c.s * 0.55, c.s * 0.7); o.updateMatrix(); mesh.current.setMatrixAt(n++, o.matrix) } })
    mesh.current.instanceMatrix.needsUpdate = true
  }, [items])
  useFrame((_, dt) => { group.current.position.x = (group.current.position.x + dt * 0.8 + half * 1.6) % (half * 3.2) - half * 1.6 })
  return <group ref={group}><instancedMesh ref={mesh} args={[null, null, items.length * 4]} frustumCulled={false}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.9} fog={false} /></instancedMesh></group>
}
function Balloons({ zones }) {
  const refs = useRef([])
  useFrame(({ clock }) => refs.current.forEach((g, i) => { if (g) g.position.y = 7.6 + Math.sin(clock.elapsedTime * 0.9 + i) * 0.35 }))
  return zones.filter((z) => z.kind === 'project' || z.kind === 'contact').map((zone, i) => <group key={zone.id} ref={(g) => { refs.current[i] = g }} position={[zone.x + (i % 2 ? 3.4 : -3.4), 7.6, zone.z]}>
    <mesh scale={[1, 1.2, 1]}><sphereGeometry args={[0.7, 14, 12]} /><meshStandardMaterial color={BALLOONS[i % BALLOONS.length]} roughness={0.35} /></mesh>
    <mesh position={[0, -2.1, 0]}><cylinderGeometry args={[0.012, 0.012, 2.4, 4]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.7} /></mesh>
  </group>)
}
function Motes({ half }) {
  const mesh = useRef(), count = 120
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({ x: (rand(i) - 0.5) * half * 2, z: rand(i + 40) * half * 1.6 - 8, y: 0.8 + rand(i + 80) * 5, p: rand(i + 120) * 6.28 })), [half])
  const o = useMemo(() => new Object3D(), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    seeds.forEach((s, i) => { o.position.set(s.x + Math.sin(t * 0.4 + s.p) * 0.8, s.y + Math.sin(t * 0.7 + s.p) * 0.5, s.z + Math.cos(t * 0.3 + s.p) * 0.8); o.scale.setScalar(0.07 + 0.04 * Math.sin(t * 2 + s.p)); o.updateMatrix(); mesh.current.setMatrixAt(i, o.matrix) })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={mesh} args={[null, null, count]} frustumCulled={false}><sphereGeometry args={[1, 6, 4]} /><meshBasicMaterial color="#fff2b0" transparent opacity={0.85} /></instancedMesh>
}
export default function Environment({ world }) {
  const ground = useMemo(() => groundTexture(world.half), [world.half])
  const sky = useMemo(skyTexture, [])
  const roads = useMemo(() => buildRoads(world), [world])
  useEffect(() => () => { ground.dispose(); sky.dispose() }, [ground, sky])
  const fog = useMemo(() => new Color('#f2cfa4'), [])
  const padColors = { about: '#ff7a45', project: '#ffd23f', experience: '#3ec6e0', contact: '#b79cff' }
  return <>
    <color attach="background" args={['#8cc3f0']} />
    <mesh><sphereGeometry args={[world.half * 2.4, 32, 16]} /><meshBasicMaterial map={sky} side={BackSide} fog={false} depthWrite={false} /></mesh>
    <fog attach="fog" args={[fog, world.half * 0.9, world.half * 2.2]} />
    <hemisphereLight args={['#dfeaff', '#7bbf78', 1.7]} />
    <directionalLight color="#ffe2b5" position={[-24, 30, 18]} intensity={2.6} />
    <directionalLight color="#9db9ff" position={[18, 10, -20]} intensity={0.5} />
    <mesh position={[0, -1.1, 0]}><cylinderGeometry args={[world.half * 1.45, world.half * 1.4, 2, 64]} /><meshStandardMaterial color="#7a5a3c" /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}><circleGeometry args={[world.half * 1.45, 64]} /><meshStandardMaterial map={ground} roughness={1} side={DoubleSide} /></mesh>
    {roads.map((road, i) => <Road key={i} road={road} />)}
    {world.zones.map((zone) => <group key={zone.id} position={[zone.x, 0.06, zone.z]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh><circleGeometry args={[zone.kind === 'about' ? 4.4 : 3.6, 48]} /><meshBasicMaterial color={padColors[zone.kind]} transparent opacity={0.35} depthWrite={false} /></mesh>
      <mesh position={[0, 0, 0.005]}><ringGeometry args={[zone.kind === 'about' ? 4.3 : 3.5, zone.kind === 'about' ? 4.5 : 3.7, 48]} /><meshBasicMaterial color={padColors[zone.kind]} /></mesh>
    </group>)}
    <Clouds half={world.half} />
    <Balloons zones={world.zones.filter((_, i) => i % 2 === 0)} />
    <Motes half={world.half} />
  </>
}
