/* eslint-disable react/no-unknown-property */
import { useLayoutEffect, useMemo, useRef } from 'react'
import { CatmullRomCurve3, Object3D, Vector3 } from 'three'
import { worldRadius } from './layout.js'
import { buildPonds } from './ponds.js'
import { buildRoads, distanceToRoads, ROAD_WIDTH } from './roads.js'

function Instances({ items, children, y = 0, x = 0, z = 0, vary = false }) {
  const mesh = useRef()
  useLayoutEffect(() => {
    const object = new Object3D()
    items.forEach((item, index) => {
      const angle = vary ? (index * 2.4) % (Math.PI * 2) : 0
      const scale = vary ? 0.85 + (index * 17 % 30) / 100 : 1
      object.position.set(item.x + (x * Math.cos(angle) + z * Math.sin(angle)) * scale, y * scale, item.z + (z * Math.cos(angle) - x * Math.sin(angle)) * scale)
      object.rotation.set(0, angle, 0); object.scale.setScalar(scale); object.updateMatrix()
      mesh.current.setMatrixAt(index, object.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  }, [items, x, y, z, vary])
  return <instancedMesh ref={mesh} args={[null, null, items.length]}>{children}</instancedMesh>
}
export default function Props({ props, world }) {
  const trees = useMemo(() => props.filter((item) => item.kind === 'tree'), [props])
  const lamps = useMemo(() => props.filter((item) => item.kind === 'lamp'), [props])
  const cones = useMemo(() => props.filter((item) => item.kind === 'cone'), [props])
  const roads = useMemo(() => buildRoads(world), [world])
  const ponds = useMemo(() => buildPonds(world), [world])
  const extras = useMemo(() => trees.map((tree, i) => ({ x: tree.x + (i % 2 ? 1.8 : -1.8), z: tree.z + 1.8 })).filter((point) => {
    if (world.zones.some((zone) => Math.hypot(point.x - zone.x, point.z - zone.z) < zone.radius + 1)) return false
    if (ponds.some((pond) => Math.hypot(point.x - pond.x, point.z - pond.z) < pond.r * 1.4)) return false
    return distanceToRoads(roads, point.x, point.z) > ROAD_WIDTH / 2 + 1
  }), [trees, world, roads, ponds])
  const flowers = useMemo(() => Array.from({ length: 560 }, (_, i) => {
    const r = (n) => { const v = Math.sin((i + 1) * 78.233 + n * 12.9898) * 43758.5453; return v - Math.floor(v) }
    const a = r(1) * Math.PI * 2, d = Math.sqrt(r(2)) * (worldRadius(world) - 3)
    return { x: Math.sin(a) * d, z: Math.cos(a) * d, c: i % 4 }
  }).filter((f) => !world.zones.some((zone) => Math.hypot(f.x - zone.x, f.z - zone.z) < zone.radius + 1.5) && distanceToRoads(roads, f.x, f.z) > ROAD_WIDTH / 2 + 1 && !ponds.some((pond) => Math.hypot(f.x - pond.x, f.z - pond.z) < pond.r * 1.4) && !props.some((p) => Math.hypot(f.x - p.x, f.z - p.z) < p.r + 0.6)), [world, roads, props, ponds])
  const arm = useMemo(() => new CatmullRomCurve3([new Vector3(0, 2.7, 0), new Vector3(0, 3.15, 0), new Vector3(0.25, 3.35, 0), new Vector3(0.65, 3.35, 0)]), [])
  return <>
    {['#ff6b8b', '#ffd23f', '#ffffff', '#b79cff'].map((color, c) => <Instances key={color} items={flowers.filter((f) => f.c === c)} y={0.28} vary><sphereGeometry args={[0.11, 8, 6]} /><meshStandardMaterial color={color} roughness={0.6} /></Instances>)}
    <Instances items={trees} y={0.8} vary><cylinderGeometry args={[0.11, 0.23, 1.6, 8]} /><meshStandardMaterial color="#8a6446" /></Instances>
    {[0, 1, 2].map((i) => <Instances key={i} items={trees} y={1.65 + i * 0.55} vary><icosahedronGeometry args={[1.05 - i * 0.17, 1]} /><meshStandardMaterial color={['#3f9a55', '#58b45f', '#7acb6b'][i]} roughness={0.9} /></Instances>)}
    <Instances items={lamps} y={1.4}><cylinderGeometry args={[0.055, 0.1, 2.8, 8]} /><meshStandardMaterial color="#616a6c" metalness={0.6} /></Instances>
    <Instances items={lamps}><tubeGeometry args={[arm, 12, 0.045, 6, false]} /><meshStandardMaterial color="#616a6c" metalness={0.6} /></Instances>
    <Instances items={lamps} x={0.66} y={3.31}><sphereGeometry args={[0.2, 12, 8]} /><meshStandardMaterial color="#41494b" metalness={0.5} /></Instances>
    <Instances items={lamps} x={0.66} y={3.21}><sphereGeometry args={[0.14, 12, 8]} /><meshBasicMaterial color="#ffe3a5" /></Instances>
    <Instances items={lamps} x={0.66} y={3.18}><sphereGeometry args={[0.28, 12, 8]} /><meshBasicMaterial color="#ffbc69" transparent opacity={0.12} depthWrite={false} /></Instances>
    <Instances items={cones} y={0.05}><boxGeometry args={[0.8, 0.1, 0.8]} /><meshStandardMaterial color="#313538" /></Instances>
    <Instances items={cones} y={0.45}><cylinderGeometry args={[0.04, 0.32, 0.8, 12]} /><meshStandardMaterial color="#f26332" /></Instances>
    <Instances items={cones} y={0.48}><cylinderGeometry args={[0.17, 0.21, 0.12, 12]} /><meshStandardMaterial color="#ecebe2" /></Instances>
    <Instances items={extras} y={0.18} vary><icosahedronGeometry args={[0.45, 1]} /><meshStandardMaterial color="#9aa3a0" /></Instances>
    <Instances items={extras} x={0.6} y={0.18} vary><icosahedronGeometry args={[0.38, 1]} /><meshStandardMaterial color="#7f8a86" /></Instances>
    <Instances items={extras} x={-0.4} y={0.2} vary><coneGeometry args={[0.13, 0.4, 5]} /><meshStandardMaterial color="#4fa05a" /></Instances>
  </>
}
