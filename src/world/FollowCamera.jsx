import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'

const target = new Vector3()
export default function FollowCamera({ bike }) {
  useFrame(({ camera }, dt) => {
    const { x, z, heading, speed } = bike.current
    const pace = Math.min(1, Math.abs(speed) / 14)
    const distance = 10.5 + pace * 2
    target.set(x - Math.sin(heading) * distance, 7 + pace, z - Math.cos(heading) * distance)
    camera.position.lerp(target, 1 - Math.exp(-4 * dt))
    const fov = 52 + pace * 8
    camera.fov += (fov - camera.fov) * (1 - Math.exp(-3 * dt))
    camera.updateProjectionMatrix()
    camera.lookAt(x + Math.sin(heading) * 7, 1.6, z + Math.cos(heading) * 7)
  })
  return null
}
