export function shouldHandleActivateKey(target) {
  return !target?.closest?.('button, a, input, textarea, select, [role="dialog"]')
}
