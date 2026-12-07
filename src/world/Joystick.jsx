import { useRef, useState } from 'react'

export default function Joystick({ onChange, label }) {
  const active = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const move = (event) => {
    if (active.current !== event.pointerId) return
    const rect = event.currentTarget.getBoundingClientRect()
    let x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)
    let y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)
    const length = Math.max(1, Math.hypot(x, y)); x /= length; y /= length
    setPosition({ x, y }); onChange({ throttle: -y, steer: -x })
  }
  const release = (event) => {
    if (active.current !== event.pointerId) return
    active.current = null; setPosition({ x: 0, y: 0 }); onChange({ throttle: 0, steer: 0 })
  }
  return <div className="world-joystick" role="group" aria-label={label} onPointerDown={(event) => { active.current = event.pointerId; event.currentTarget.setPointerCapture(event.pointerId); move(event) }} onPointerMove={move} onPointerUp={release} onPointerCancel={release}><span style={{ transform: `translate(${position.x * 35}px, ${position.y * 35}px)` }} /></div>
}
