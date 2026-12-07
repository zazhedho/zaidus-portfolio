import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createBike, stepBike } from './bike.js'
import { MAX_SPEED, MAX_REVERSE, MAX_DT } from './config.js'

const run = (bike, input, seconds) => { for (let i = 0; i < seconds * 60; i++) bike = stepBike(bike, input, 1 / 60); return bike }
test('acceleration, speed limits, braking and drag', () => {
  const forward = run(createBike(), { throttle: 1, steer: 0 }, 1)
  assert.ok(forward.speed > 0 && forward.speed <= MAX_SPEED)
  assert.equal(run(forward, { throttle: 1, steer: 0 }, 10).speed, MAX_SPEED)
  assert.equal(run(forward, { throttle: 0, steer: 0 }, 10).speed, 0)
  assert.equal(run(forward, { throttle: -1, steer: 0 }, 10).speed, -MAX_REVERSE)
})
test('steering depends on movement and lean is bounded', () => {
  assert.equal(stepBike(createBike(), { throttle: 0, steer: 1 }, 0.05).heading, 0)
  const bike = stepBike({ ...createBike(), speed: 5 }, { throttle: 0, steer: 1 }, 0.05)
  assert.ok(bike.heading > 0 && bike.lean > 0 && bike.lean <= 1)
})
test('clamps elapsed time and ignores nonpositive dt', () => {
  const bike = { ...createBike(), speed: 5 }
  assert.deepEqual(stepBike(bike, { throttle: 1, steer: 0 }, 5), stepBike(bike, { throttle: 1, steer: 0 }, MAX_DT))
  assert.deepEqual(stepBike(bike, { throttle: 1, steer: 0 }, 0), bike)
  assert.deepEqual(stepBike(bike, { throttle: 1, steer: 0 }, -1), bike)
})
