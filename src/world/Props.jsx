/* eslint-disable react/no-unknown-property */
import { useLayoutEffect, useRef } from 'react'
import { Object3D } from 'three'

function Instances({ items, geometry, color, height, offset }) {
  const mesh = useRef()
  useLayoutEffect(() => {
    const object = new Object3D()
    items.forEach((item, index) => {
      object.position.set(item.x, offset, item.z)
      object.updateMatrix()
      mesh.current.setMatrixAt(index, object.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  }, [items, offset])
  return <instancedMesh ref={mesh} args={[null, null, items.length]}>
    {geometry === 'cone' ? <coneGeometry args={[height === 2 ? 1 : 0.45, height, 8]} /> : <cylinderGeometry args={[0.12, 0.18, height, 8]} />}
    <meshStandardMaterial color={color} />
  </instancedMesh>
}

export default function Props({ props }) {
  const trees = props.filter((item) => item.kind === 'tree')
  const lamps = props.filter((item) => item.kind === 'lamp')
  const cones = props.filter((item) => item.kind === 'cone')
  return <>
    <Instances items={trees} color="#5b4537" height={2} offset={1} />
    <Instances items={trees} geometry="cone" color="#33463c" height={2} offset={2.6} />
    <Instances items={lamps} color="#77716c" height={3} offset={1.5} />
    <Instances items={lamps} geometry="cone" color="#f04b23" height={0.4} offset={3.1} />
    <Instances items={cones} geometry="cone" color="#f04b23" height={0.8} offset={0.4} />
  </>
}
