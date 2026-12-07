import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'
import { readStoredMode, writeStoredMode, canUse3D } from './worldMode.js'

test('stored mode handles unavailable and invalid storage', () => {
  assert.equal(readStoredMode({ getItem: () => '3d' }), '3d')
  for (const value of [null, 'x']) assert.equal(readStoredMode({ getItem: () => value }), '2d')
  assert.equal(readStoredMode(null), '2d')
  assert.equal(readStoredMode({ getItem() { throw Error() } }), '2d')
  assert.doesNotThrow(() => writeStoredMode({ setItem() { throw Error() } }, '3d'))
})

test('3D requires WebGL2 and normal motion', () => {
  const win = (context, matches = false) => ({ matchMedia: () => ({ matches }), document: { createElement: () => ({ getContext: context }) } })
  assert.equal(canUse3D(win(() => null)), false)
  assert.equal(canUse3D(win(() => { throw Error() })), false)
  assert.equal(canUse3D(win(() => ({}), true)), false)
  assert.equal(canUse3D(win((type) => type === 'webgl2' && {})), true)
})

test('boundary records errors', async () => {
  const vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } })
  try {
    const { default: Boundary } = await vite.ssrLoadModule('/src/WorldBoundary.jsx')
    assert.deepEqual(Boundary.getDerivedStateFromError(), { failed: true })
  } finally { await vite.close() }
})
