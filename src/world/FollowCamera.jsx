import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'

const target = new Vector3()
export default function FollowCamera({ bike }) {
  useFrame(({ camera }, dt) => {
    const { x, z, heading } = bike.current
    target.set(x - Math.sin(heading) * 10, 6, z - Math.cos(heading) * 10)
    camera.position.lerp(target, 1 - Math.exp(-4 * dt))
    camera.lookAt(x, 1, z)
  })
  return null
}
