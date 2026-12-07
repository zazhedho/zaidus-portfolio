import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createBike } from './bike.js'
import { BIKE_RADIUS } from './config.js'
import { resolveBounds, resolveColliders, nearestZone } from './collision.js'

test('bounds clamp and slow only on impact', () => {
  const bike = { ...createBike(20, -20), speed: -5 }
  const result = resolveBounds(bike, 10)
  assert.ok(Math.abs(Math.hypot(result.x, result.z) - (10 - BIKE_RADIUS)) < 1e-9)
  assert.ok(result.x > 0 && result.z < 0)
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

test('box collider hugs a board: free 1.5 in front, solid at the face, solid at the sides', () => {
  const board = { x: 0, z: 10, hw: 2.5, hd: 0.2, rot: Math.PI } // faces origin (-z)
  const free = { ...createBike(0, 10 - 0.2 - BIKE_RADIUS - 1.5), speed: 5 }
  assert.deepEqual(resolveColliders(free, [board]), free)
  const hit = resolveColliders({ ...createBike(0, 10 - 0.1), speed: 5 }, [board])
  assert.ok(hit.z <= 10 - 0.2 - BIKE_RADIUS + 1e-9)
  const side = resolveColliders({ ...createBike(2.4, 10), speed: 5 }, [board])
  assert.ok(Math.abs(side.x - 2.4) > 0 || Math.abs(side.z - 10) > 0.2)
  const open = { ...createBike(3.5, 10), speed: 5 }
  assert.deepEqual(resolveColliders(open, [board]), open)
})

test('grazing a collider slides and keeps speed; head-on loses most of it', () => {
  const wall = [{ x: 0, z: 10, hw: 5, hd: 0.2, rot: Math.PI }]
  const head = resolveColliders({ ...createBike(0, 9.5), heading: 0, speed: 10 }, wall)
  assert.ok(head.speed < 4)
  const graze = resolveColliders({ ...createBike(0, 9.5), heading: Math.PI / 2 - 0.1, speed: 10 }, wall)
  assert.ok(graze.speed > 8)
  const circle = resolveColliders({ ...createBike(1, 0.2), heading: 0, speed: 10 }, [{ x: 0, z: 1, r: 0.5 }])
  assert.ok(circle.speed > 5 && Math.hypot(circle.x, circle.z - 1) >= 0.5 + BIKE_RADIUS - 1e-9)
})

test('bike can reach the round edge in any direction before stopping', () => {
  const R = 50
  for (const [x, z] of [[40, 0], [0, -40], [30, 30], [-34, 34]]) {
    const bike = createBike(x, z)
    assert.equal(resolveBounds(bike, R), bike)
  }
})
