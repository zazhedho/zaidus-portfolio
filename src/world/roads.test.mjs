import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildWorld } from './layout.js'
import { buildRoads, distanceToRoads, ROAD_WIDTH } from './roads.js'

test('roads connect spawn to every row and never run through a board', () => {
  const world = buildWorld({ projects: Array(12).fill({}), workExperience: [{}, {}] })
  const roads = buildRoads(world)
  assert.ok(distanceToRoads(roads, 0, 0) === 0)
  for (const zone of world.zones.filter((z) => z.kind !== 'about')) {
    assert.ok(distanceToRoads(roads, zone.x, zone.z) > ROAD_WIDTH / 2 + 0.5, zone.id)
    assert.ok(distanceToRoads(roads, zone.x, zone.z - 5) <= ROAD_WIDTH / 2, `${zone.id} reachable`)
  }
  assert.deepEqual(buildRoads({ zones: [{ kind: 'about', x: 0, z: 0 }] }), [])
})
