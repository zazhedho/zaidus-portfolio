import { worldRadius } from './layout.js'
import { buildRoads, distanceToRoads, ROAD_WIDTH } from './roads.js'

const unit = (k, n) => { const v = Math.sin((k + 1) * 53.9 + n * 17.1) * 43758.5453; return v - Math.floor(v) }

// Deterministic ponds (solid) and puddles (decals on the roads) that avoid zones, roads and the spawn plaza.
export function buildPonds(world, count = 4) {
  const roads = buildRoads(world), ponds = []
  for (let k = 0; ponds.length < count && k < 400; k++) {
    const r = 3.5 + unit(k, 1) * 3, a = unit(k, 2) * Math.PI * 2, d = 16 + unit(k, 3) * (worldRadius(world) - r - 8 - 16)
    const x = Math.sin(a) * d, z = Math.cos(a) * d
    if (Math.hypot(x - world.spawn.x, z - world.spawn.z) < r + 14) continue
    if (world.zones.some((zone) => Math.hypot(x - zone.x, z - zone.z) < zone.radius + r + 3)) continue
    if (distanceToRoads(roads, x, z) < r + ROAD_WIDTH / 2 + 2) continue
    if (ponds.some((pond) => Math.hypot(x - pond.x, z - pond.z) < r + pond.r + 6)) continue
    ponds.push({ x, z, r, seed: k })
  }
  return ponds
}

export function buildPuddles(world, count = 9) {
  const loop = (world.paths || [])[0]
  if (!loop) return []
  return Array.from({ length: count }, (_, i) => {
    const p = loop.points[Math.floor(((i + unit(i, 4)) / count) * loop.points.length) % loop.points.length]
    return { x: p.x + (unit(i, 5) - 0.5) * 2.2, z: p.z + (unit(i, 6) - 0.5) * 2.2, r: 0.8 + unit(i, 7) * 0.9, seed: i + 50 }
  })
}
