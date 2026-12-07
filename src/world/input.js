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
      if (event.type === 'keydown') pressed.add(event.code)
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
