/* eslint-disable react/no-unknown-property */
import { useFrame } from '@react-three/fiber'
import { stepBike } from './bike.js'
import Bike from './Bike.jsx'
import FollowCamera from './FollowCamera.jsx'
import Boards from './Boards.jsx'
import { projects } from '../projects.js'
import { workExperience } from '../content.js'
import { nearestZone, resolveBounds, resolveColliders } from './collision.js'
import { useMemo, useRef } from 'react'

export default function Scene({ bike, input, touch, combinedInput, enabled, world, onZone }) {
  const colliders = useMemo(() => world.zones.filter((zone) => zone.kind !== 'about').map(({ x, z }) => ({ x, z, r: 2.5 })), [world])
  const lastZone = useRef(null)
  useFrame((_, dt) => {
    combinedInput.current.throttle = enabled ? Math.max(-1, Math.min(1, input.current.throttle + touch.current.throttle)) : 0
    combinedInput.current.steer = enabled ? Math.max(-1, Math.min(1, input.current.steer + touch.current.steer)) : 0
    bike.current = resolveBounds(resolveColliders(stepBike(bike.current, combinedInput.current, dt), colliders), world.half)
    const zone = nearestZone(bike.current, world.zones)
    if (zone !== lastZone.current) { lastZone.current = zone; onZone(zone) }
  })
  return <>
    <color attach="background" args={['#050505']} />
    <ambientLight intensity={1.3} /><directionalLight position={[5, 15, -5]} intensity={2} />
    <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[world.half * 2, world.half * 2]} /><meshStandardMaterial color="#171717" /></mesh>
    <gridHelper args={[world.half * 2, 60, '#343434', '#262626']} position={[0, 0.01, 0]} />
    <Boards world={world} projects={projects} workExperience={workExperience} /><Bike bike={bike} /><FollowCamera bike={bike} />
  </>
}
