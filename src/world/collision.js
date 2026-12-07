import { BIKE_RADIUS } from './config.js'

// Only the part of the speed that drives into the obstacle is lost, so grazing hits just slide along it.
function soften(bike, nx, nz) {
  const head = -(Math.sin(bike.heading) * nx + Math.cos(bike.heading) * nz) * Math.sign(bike.speed)
  return head > 0 ? bike.speed * (1 - 0.7 * head) : bike.speed
}

export function resolveBounds(bike, half) {
  const limit = Math.max(0, half - BIKE_RADIUS)
  const x = Math.max(-limit, Math.min(limit, bike.x))
  const z = Math.max(-limit, Math.min(limit, bike.z))
  return x === bike.x && z === bike.z ? bike : { ...bike, x, z, speed: bike.speed * 0.3 }
}

function resolveBox(bike, box) {
  // Work in the board's local frame so the slab is axis-aligned.
  const cos = Math.cos(box.rot), sin = Math.sin(box.rot)
  const dx = bike.x - box.x, dz = bike.z - box.z
  const lx = dx * cos - dz * sin, lz = dx * sin + dz * cos
  let cx = Math.max(-box.hw, Math.min(box.hw, lx)), cz = Math.max(-box.hd, Math.min(box.hd, lz))
  const px = lx - cx, pz = lz - cz, distance = Math.hypot(px, pz)
  if (distance >= BIKE_RADIUS) return bike
  let nx, nz
  if (distance) { nx = px / distance; nz = pz / distance }
  else if (box.hd - Math.abs(lz) < box.hw - Math.abs(lx)) { nx = 0; nz = lz < 0 ? -1 : 1; cz = nz * box.hd } // inside: exit by the shorter way
  else { nx = lx < 0 ? -1 : 1; nz = 0; cx = nx * box.hw }
  const ox = cx + nx * BIKE_RADIUS, oz = cz + nz * BIKE_RADIUS
  const ox2 = nx * cos + nz * sin, oz2 = -nx * sin + nz * cos
  return { ...bike, x: box.x + ox * cos + oz * sin, z: box.z - ox * sin + oz * cos, speed: soften(bike, ox2, oz2) }
}

export function resolveColliders(bike, colliders) {
  let result = bike
  for (const collider of colliders) {
    if (collider.hw !== undefined) { result = resolveBox(result, collider); continue }
    const dx = result.x - collider.x, dz = result.z - collider.z
    const distance = Math.hypot(dx, dz), minimum = collider.r + BIKE_RADIUS
    if (distance < minimum) {
      const nx = distance ? dx / distance : 1, nz = distance ? dz / distance : 0
      result = { ...result, x: collider.x + nx * minimum, z: collider.z + nz * minimum, speed: soften(result, nx, nz) }
    }
  }
  return result
}

export function nearestZone(bike, zones) {
  let closest = null, min = Infinity
  for (const zone of zones) {
    const distance = Math.hypot(bike.x - zone.x, bike.z - zone.z)
    if (distance <= zone.radius && distance < min) { closest = zone; min = distance }
  }
  return closest
}
