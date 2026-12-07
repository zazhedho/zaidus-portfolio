import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildWorld } from './layout.js'
import { buildProps } from './props.js'

test('props are deterministic, separated and inside the world', () => {
  for (const world of [buildWorld({ projects: Array(12).fill({}), workExperience: [{}, {}] }), { half: 12, spawn: { x: 0, z: 0 }, zones: [] }]) {
    const props = buildProps(world)
    assert.deepEqual(props, buildProps(world))
    assert.ok(props.length > 0)
    for (const [i, prop] of props.entries()) {
      assert.ok(['tree', 'lamp', 'cone'].includes(prop.kind))
      assert.ok(Math.abs(prop.x) + prop.r <= world.half && Math.abs(prop.z) + prop.r <= world.half)
      assert.ok(Math.hypot(prop.x - world.spawn.x, prop.z - world.spawn.z) >= prop.r + 3)
      for (const zone of world.zones) assert.ok(Math.hypot(prop.x - zone.x, prop.z - zone.z) >= zone.radius + prop.r + 2)
      for (const other of props.slice(0, i)) assert.ok(Math.hypot(prop.x - other.x, prop.z - other.z) >= prop.r + other.r + 1)
    }
  }
})
