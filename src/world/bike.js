import { MAX_SPEED, MAX_REVERSE, ACCEL, BRAKE, DRAG, TURN_RATE, MAX_DT } from './config.js'

export function createBike(x = 0, z = 0, heading = 0) {
  return { x, z, heading, speed: 0, lean: 0 }
}

export function stepBike(bike, input, dt) {
  if (dt <= 0) return { ...bike }
  dt = Math.min(dt, MAX_DT)
  const throttle = Math.max(-1, Math.min(1, input.throttle))
  const steer = Math.max(-1, Math.min(1, input.steer))
  let speed = bike.speed
  if (throttle) speed += throttle * (speed * throttle < 0 ? BRAKE : ACCEL) * dt
  else speed = Math.sign(speed) * Math.max(0, Math.abs(speed) - DRAG * dt)
  speed = Math.max(-MAX_REVERSE, Math.min(MAX_SPEED, speed))
  const heading = bike.heading + steer * TURN_RATE * Math.min(1, Math.abs(speed) / 5) * Math.sign(speed) * dt
  return { x: bike.x + Math.sin(heading) * speed * dt, z: bike.z + Math.cos(heading) * speed * dt, heading, speed, lean: steer * Math.min(0.4, Math.abs(speed) / MAX_SPEED * 0.4) }
}
