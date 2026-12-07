import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initialInteraction, interactionReducer as reduce, inputEnabled } from './interaction.js'

test('focus, activation, close and jump preserve expected state', () => {
  assert.equal(reduce(initialInteraction, { type: 'activate' }), initialInteraction)
  assert.equal(reduce(initialInteraction, { type: 'close' }), initialInteraction)
  const focused = reduce(initialInteraction, { type: 'focus', zoneId: 'a' })
  assert.deepEqual(focused, { focusId: 'a', panelId: null })
  const active = reduce(focused, { type: 'activate' })
  assert.deepEqual(active, { focusId: 'a', panelId: 'a' })
  assert.equal(inputEnabled(active), false)
  assert.deepEqual(reduce(active, { type: 'close' }), focused)
  const jump = reduce(initialInteraction, { type: 'jump', zoneId: 'b' })
  assert.deepEqual(jump, { focusId: 'b', panelId: 'b' })
  assert.deepEqual(reduce(jump, { type: 'focus', zoneId: null }), { focusId: null, panelId: 'b' })
})
