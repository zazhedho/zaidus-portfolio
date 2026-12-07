import { test } from 'node:test'
import assert from 'node:assert/strict'
import { keysToInput } from './input.js'
test('maps keyboard input and cancels opposing keys', () => {
  assert.deepEqual(keysToInput(new Set()), { throttle: 0, steer: 0 })
  assert.deepEqual(keysToInput(new Set(['KeyW', 'ArrowLeft'])), { throttle: 1, steer: 1 })
  assert.deepEqual(keysToInput(new Set(['KeyS', 'KeyD'])), { throttle: -1, steer: -1 })
  assert.deepEqual(keysToInput(new Set(['ArrowLeft', 'ArrowRight', 'KeyW', 'ArrowDown'])), { throttle: 0, steer: 0 })
})
