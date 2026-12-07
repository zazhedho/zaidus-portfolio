export const ROAD_WIDTH = 4.2

export const buildRoads = (world) => world.paths || []

function segmentDistance(x, z, a, b) {
  const dx = b.x - a.x, dz = b.z - a.z, len2 = dx * dx + dz * dz
  const t = len2 ? Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / len2)) : 0
  return Math.hypot(x - a.x - t * dx, z - a.z - t * dz)
}

export function distanceToRoads(roads, x, z) {
  let best = Infinity
  for (const { points, closed } of roads) {
    const last = closed ? points.length : points.length - 1
    for (let i = 0; i < last; i++) best = Math.min(best, segmentDistance(x, z, points[i], points[(i + 1) % points.length]))
  }
  return best
}
