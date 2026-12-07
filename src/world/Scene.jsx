import { useFrame } from '@react-three/fiber'
import { stepBike } from './bike.js'
import Bike from './Bike.jsx'
import Environment from './Environment.jsx'
import FollowCamera from './FollowCamera.jsx'
import Boards from './Boards.jsx'
import Props from './Props.jsx'
import { worldRadius } from './layout.js'
import { buildProps } from './props.js'
import { buildPonds, buildPuddles } from './ponds.js'
import Water from './Water.jsx'
import { projects } from '../projects.js'
import { workExperience } from '../content.js'
import { nearestZone, resolveBounds, resolveColliders } from './collision.js'
import { useMemo, useRef } from 'react'

export default function Scene({ bike, input, touch, combinedInput, enabled, world, onZone, labels }) {
  const props = useMemo(() => buildProps(world), [world])
  const ponds = useMemo(() => buildPonds(world), [world])
  const puddles = useMemo(() => buildPuddles(world), [world])
  const colliders = useMemo(() => [...world.zones.filter((zone) => zone.kind !== 'about').map(({ x, z, heading }) => ({ x, z, hw: 3.1, hd: 0.6, rot: heading })), ...props.map((prop) => ({ x: prop.x, z: prop.z, r: { tree: 0.55, lamp: 0.25, cone: 0.35 }[prop.kind] }))], [world, props])
  const lastZone = useRef(null)
  useFrame((_, dt) => {
    combinedInput.current.throttle = enabled ? Math.max(-1, Math.min(1, input.current.throttle + touch.current.throttle)) : 0
    combinedInput.current.steer = enabled ? Math.max(-1, Math.min(1, input.current.steer + touch.current.steer)) : 0
    bike.current = resolveBounds(resolveColliders(stepBike(bike.current, combinedInput.current, dt), colliders), worldRadius(world))
    const zone = nearestZone(bike.current, world.zones)
    if (zone !== lastZone.current) { lastZone.current = zone; onZone(zone) }
  })
  return <>
    <Environment world={world} />
    <Water ponds={ponds} puddles={puddles} />
    <Props props={props} world={world} /><Boards world={world} projects={projects} workExperience={workExperience} labels={labels} /><Bike bike={bike} /><FollowCamera bike={bike} />
  </>
}
