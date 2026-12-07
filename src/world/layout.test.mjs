import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects } from '../projects.js'
import { workExperience } from '../content.js'
import { buildWorld } from './layout.js'

test('world zones are distinct, bounded and deterministic', () => {
  const world = buildWorld({ projects, workExperience })
  assert.deepEqual(world, buildWorld({ projects, workExperience }))
  assert.equal(world.zones.length, 2 + projects.length + workExperience.length)
  assert.equal(new Set(world.zones.map((zone) => zone.id)).size, world.zones.length)
  for (const [i, zone] of world.zones.entries()) {
    assert.ok(Math.abs(zone.x) + zone.radius <= world.half && Math.abs(zone.z) + zone.radius <= world.half)
    for (const other of world.zones.slice(i + 1)) assert.ok(Math.hypot(zone.x - other.x, zone.z - other.z) >= zone.radius + other.radius)
    if (zone.kind === 'project' || zone.kind === 'experience') assert.ok(Math.hypot(zone.x - world.spawn.x, zone.z - world.spawn.z) >= zone.radius)
  }
})

test('empty and imageless projects work', () => {
  const empty = buildWorld({ projects: [], workExperience: [] })
  assert.deepEqual(empty.zones.map((zone) => zone.id), ['about', 'contact'])
  const one = buildWorld({ projects: [{}], workExperience: [] })
  assert.equal(one.zones.length, empty.zones.length + 1)
  assert.equal(one.zones.filter((zone) => zone.kind === 'project').length, 1)
})
