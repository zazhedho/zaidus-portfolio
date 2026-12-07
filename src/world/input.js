import { useEffect, useRef } from 'react'

export function keysToInput(pressed) {
  const any = (...keys) => keys.some((key) => pressed.has(key)) ? 1 : 0
  return { throttle: any('ArrowUp', 'KeyW') - any('ArrowDown', 'KeyS'), steer: any('ArrowLeft', 'KeyA') - any('ArrowRight', 'KeyD') }
}

export function useKeyboardInput(enabled) {
  const input = useRef({ throttle: 0, steer: 0 })
  useEffect(() => {
    const pressed = new Set()
    const clear = () => { pressed.clear(); input.current = keysToInput(pressed) }
    const update = (event) => {
      if (!enabled) return
      // Browser shortcuts (Cmd/Ctrl+A etc.) must not steer, and macOS drops keyup while Cmd is held.
      if (event.type === 'keydown' && (event.metaKey || event.ctrlKey || event.altKey)) return clear()
      if (event.type === 'keydown') pressed.add(event.code)
      else if (event.code === 'MetaLeft' || event.code === 'MetaRight') return clear()
      else pressed.delete(event.code)
      input.current = keysToInput(pressed)
    }
    window.addEventListener('keydown', update)
    window.addEventListener('keyup', update)
    window.addEventListener('blur', clear)
    document.addEventListener('visibilitychange', clear)
    return () => {
      clear()
      window.removeEventListener('keydown', update)
      window.removeEventListener('keyup', update)
      window.removeEventListener('blur', clear)
      document.removeEventListener('visibilitychange', clear)
    }
  }, [enabled])
  return input
}
