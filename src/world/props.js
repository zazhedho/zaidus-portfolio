import { worldRadius } from './layout.js'
import { buildPonds } from './ponds.js'
import { buildRoads, distanceToRoads, ROAD_WIDTH } from './roads.js'

export function buildProps(world) {
  const props = []
  const kinds = ['tree', 'lamp', 'cone']
  const spawn = world.spawn || { x: 0, z: 0 }
  const roads = buildRoads(world)
  const ponds = buildPonds(world)
  const limit = worldRadius(world) - 4
  const reach = Math.floor(limit / 13) * 13
  for (let z = -reach; z <= reach; z += 13) {
    for (let x = -reach; x <= reach; x += 13) {
      if (Math.hypot(x, z) > limit) continue
      const kind = kinds[props.length % kinds.length]
      const r = kind === 'tree' ? 1 : 0.6
      if (Math.hypot(x - spawn.x, z - spawn.z) < r + 3) continue
      if (world.zones.some((zone) => Math.hypot(x - zone.x, z - zone.z) < zone.radius + r + 2)) continue
      if (distanceToRoads(roads, x, z) < ROAD_WIDTH / 2 + r + 1) continue
      if (ponds.some((pond) => Math.hypot(x - pond.x, z - pond.z) < pond.r * 1.3 + r + 1)) continue
      if (props.some((prop) => Math.hypot(x - prop.x, z - prop.z) < r + prop.r + 1)) continue
      props.push({ kind, x, z, r })
    }
  }
  return props
}
