import { Canvas } from '@react-three/fiber'
import { useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { projects } from '../projects.js'
import { t, workExperience } from '../content.js'
import { createBike } from './bike.js'
import { buildWorld } from './layout.js'
import { useKeyboardInput } from './input.js'
import Scene from './Scene.jsx'
import Hud from './Hud.jsx'
import Panel from './Panel.jsx'
import Joystick from './Joystick.jsx'
import { initialInteraction, inputEnabled, interactionReducer } from './interaction.js'
import { shouldHandleActivateKey } from './activate.js'
import './world.css'

export default function World3D({ lang, onExit }) {
  const bike = useRef(createBike())
  const container = useRef(null)
  const [interaction, dispatch] = useReducer(interactionReducer, initialInteraction)
  const input = useKeyboardInput(inputEnabled(interaction))
  const touch = useRef({ throttle: 0, steer: 0 })
  const combinedInput = useRef({ throttle: 0, steer: 0 })
  const [coarse] = useState(() => window.matchMedia('(pointer: coarse)').matches)
  const [visible, setVisible] = useState(() => !document.hidden)
  const world = useMemo(() => buildWorld({ projects, workExperience }), [])
  const dict = t[lang]
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') { touch.current = { throttle: 0, steer: 0 }; dispatch({ type: 'close' }) }
      else if ((event.key === 'Enter' || event.key === ' ') && shouldHandleActivateKey(event.target)) { event.preventDefault(); dispatch({ type: 'activate' }) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    // A mouse-clicked topbar button (2D/3D, ID/EN) keeps focus and would swallow the next Enter; hand focus back to the world.
    const toWorld = () => container.current?.focus({ preventScroll: true })
    const onClick = (event) => { if (event.detail > 0 && event.target.closest?.('.topbar button, header button')) setTimeout(toWorld) }
    toWorld()
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  const zone = world.zones.find((item) => item.id === interaction.panelId)
  const reset = () => {
    touch.current = { throttle: 0, steer: 0 }
    bike.current = createBike(0, 0, 0)
    dispatch({ type: 'close' })
  }
  const jump = (target) => {
    touch.current = { throttle: 0, steer: 0 }
    bike.current = target.kind === 'about' ? createBike(0, 0, 0) : createBike(target.x + Math.sin(target.heading) * 4.5, target.z + Math.cos(target.heading) * 4.5, target.heading + Math.PI)
    dispatch({ type: 'jump', zoneId: target.id })
  }
  return <div className="world" ref={container} tabIndex={-1}><Canvas frameloop={visible ? 'always' : 'never'} dpr={[1, window.innerWidth <= 768 ? 1.5 : 2]} camera={{ position: [0, 7, -12], fov: 50 }} aria-label={dict.worldCanvasLabel}><Scene labels={{ lang, about: dict.zoneAbout, contact: dict.zoneContact }} bike={bike} input={input} touch={touch} combinedInput={combinedInput} enabled={inputEnabled(interaction)} world={world} onZone={(value) => dispatch({ type: 'focus', zoneId: value?.id || null })} /></Canvas><Hud dict={dict} focusId={interaction.focusId} world={world} projects={projects} workExperience={workExperience} lang={lang} onJump={jump} onReset={reset} coarse={coarse} onActivate={() => dispatch({ type: 'activate' })} focusWorld={() => container.current?.focus()} />{coarse && !zone && <Joystick label={dict.worldJoystick} onChange={(value) => { touch.current = value }} />}{zone && <Panel onExit={onExit} zone={zone} lang={lang} dict={dict} projects={projects} workExperience={workExperience} onClose={() => { touch.current = { throttle: 0, steer: 0 }; dispatch({ type: 'close' }) }} />}</div>
}
