export function readStoredMode(storage) {
  try { return storage?.getItem('portfolio-mode') === '3d' ? '3d' : '2d' } catch { return '2d' }
}

export function writeStoredMode(storage, mode) {
  try { storage?.setItem('portfolio-mode', mode) } catch { /* Storage can be unavailable. */ }
}

export function canUse3D(win) {
  try {
    return !win.matchMedia('(prefers-reduced-motion: reduce)').matches && !!win.document.createElement('canvas').getContext('webgl2')
  } catch { return false }
}
