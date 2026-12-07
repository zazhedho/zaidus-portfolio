import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildWorld } from './layout.js'
import { buildRoads, distanceToRoads, ROAD_WIDTH } from './roads.js'
import { buildPonds, buildPuddles } from './ponds.js'

test('ponds are deterministic and clear of zones, roads and spawn', () => {
  const world = buildWorld({ projects: Array(12).fill({}), workExperience: [{}, {}] })
  const ponds = buildPonds(world)
  assert.deepEqual(ponds, buildPonds(world))
  assert.ok(ponds.length >= 2)
  const roads = buildRoads(world)
  for (const pond of ponds) {
    assert.ok(Math.abs(pond.x) + pond.r < world.half && Math.abs(pond.z) + pond.r < world.half)
    assert.ok(distanceToRoads(roads, pond.x, pond.z) >= pond.r + ROAD_WIDTH / 2)
    for (const zone of world.zones) assert.ok(Math.hypot(pond.x - zone.x, pond.z - zone.z) >= zone.radius + pond.r)
  }
  assert.equal(buildPuddles(world).length, 9)
  assert.deepEqual(buildPuddles({ zones: [] }), [])
})
