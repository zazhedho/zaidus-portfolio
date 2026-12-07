import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createBike } from './bike.js'
import { BIKE_RADIUS } from './config.js'
import { resolveBounds, resolveColliders, nearestZone } from './collision.js'

test('bounds clamp and slow only on impact', () => {
  const bike = { ...createBike(20, -20), speed: -5 }
  const result = resolveBounds(bike, 10)
  assert.equal(result.x, 10 - BIKE_RADIUS)
  assert.equal(result.z, -10 + BIKE_RADIUS)
  assert.ok(Math.abs(result.speed) <= Math.abs(bike.speed))
  const inside = createBike()
  assert.deepEqual(resolveBounds(inside, 10), inside)
})

test('colliders push a bike outside even at the center', () => {
  const result = resolveColliders({ ...createBike(), speed: 4 }, [{ x: 0, z: 0, r: 2 }])
  assert.ok(Math.hypot(result.x, result.z) >= 2 + BIKE_RADIUS)
  assert.ok(result.speed <= 4)
})

test('nearestZone chooses closest containing zone', () => {
  const zones = [{ id: 'a', x: 0, z: 0, radius: 5 }, { id: 'b', x: 3, z: 0, radius: 5 }]
  assert.equal(nearestZone(createBike(30, 0), zones), null)
  assert.equal(nearestZone(createBike(-4, 0), zones).id, 'a')
  assert.equal(nearestZone(createBike(2, 0), zones).id, 'b')
  assert.equal(nearestZone(createBike(), []), null)
})
