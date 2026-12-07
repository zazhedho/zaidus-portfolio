import { BIKE_RADIUS } from './config.js'

export function resolveBounds(bike, half) {
  const limit = Math.max(0, half - BIKE_RADIUS)
  const x = Math.max(-limit, Math.min(limit, bike.x))
  const z = Math.max(-limit, Math.min(limit, bike.z))
  return x === bike.x && z === bike.z ? bike : { ...bike, x, z, speed: bike.speed * 0.3 }
}

export function resolveColliders(bike, colliders) {
  let result = bike
  for (const collider of colliders) {
    const dx = result.x - collider.x, dz = result.z - collider.z
    const distance = Math.hypot(dx, dz), minimum = collider.r + BIKE_RADIUS
    if (distance < minimum) {
      result = { ...result, x: collider.x + (distance ? dx / distance : 1) * minimum, z: collider.z + (distance ? dz / distance : 0) * minimum, speed: result.speed * 0.3 }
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
