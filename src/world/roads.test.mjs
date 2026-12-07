import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildWorld } from './layout.js'
import { buildRoads, distanceToRoads, ROAD_WIDTH } from './roads.js'

test('roads reach every board front and never run through a board', () => {
  const world = buildWorld({ projects: Array(12).fill({}), workExperience: [{}, {}] })
  const roads = buildRoads(world)
  assert.equal(distanceToRoads(roads, 0, 0), 0)
  for (const zone of world.zones.filter((z) => z.kind !== 'about')) {
    assert.ok(distanceToRoads(roads, zone.x, zone.z) > ROAD_WIDTH / 2 + 0.5, zone.id)
    assert.ok(distanceToRoads(roads, zone.front.x, zone.front.z) <= 0.01, `${zone.id} reachable`)
  }
  assert.deepEqual(buildRoads({ zones: [] }), [])
})

test('boards are scattered, not lined up', () => {
  const world = buildWorld({ projects: Array(12).fill({}), workExperience: [{}, {}] })
  const headings = new Set(world.zones.map((z) => z.heading.toFixed(2)))
  assert.ok(headings.size > 10)
  const radii = world.zones.slice(1).map((z) => Math.hypot(z.x, z.z))
  assert.ok(Math.max(...radii) - Math.min(...radii) > 8)
})
