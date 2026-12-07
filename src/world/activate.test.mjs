import { test } from 'node:test'
import assert from 'node:assert/strict'
import { shouldHandleActivateKey } from './activate.js'

test('activation ignores interactive elements and their descendants', () => {
  assert.equal(shouldHandleActivateKey(null), true)
  assert.equal(shouldHandleActivateKey({ closest: () => null }), true)
  assert.equal(shouldHandleActivateKey({ closest: (selector) => selector.includes('button') ? {} : null }), false)
  assert.equal(shouldHandleActivateKey({ closest: (selector) => selector.includes('[role="dialog"]') ? {} : null }), false)
})
