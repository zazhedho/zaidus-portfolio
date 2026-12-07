export const ROAD_WIDTH = 4.2

// Grid of streets laid out between the zone columns/rows. Segments are axis-aligned: {x1,z1,x2,z2}.
export function buildRoads(world) {
  const boards = world.zones.filter((zone) => zone.kind !== 'about')
  if (!boards.length) return []
  const xs = [...new Set(boards.map((zone) => zone.x))].sort((a, b) => a - b)
  const zs = [...new Set(boards.map((zone) => zone.z - 5))].sort((a, b) => a - b)
  const left = xs[0] - 6, right = xs[xs.length - 1] + 6, top = zs[zs.length - 1]
  const gaps = xs.slice(1).map((x, i) => (x + xs[i]) / 2)
  const columns = [...new Set([0, ...gaps])].filter((x) => !xs.includes(x))
  const roads = [{ x1: left, z1: 0, x2: right, z2: 0 }]
  zs.forEach((z) => roads.push({ x1: left, z1: z, x2: right, z2: z }))
  columns.forEach((x) => roads.push({ x1: x, z1: 0, x2: x, z2: top }))
  return roads
}

export function distanceToRoads(roads, x, z) {
  let best = Infinity
  for (const r of roads) {
    const cx = Math.max(Math.min(r.x1, r.x2), Math.min(Math.max(r.x1, r.x2), x))
    const cz = Math.max(Math.min(r.z1, r.z2), Math.min(Math.max(r.z1, r.z2), z))
    best = Math.min(best, Math.hypot(x - cx, z - cz))
  }
  return best
}
