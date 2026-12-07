/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BoxGeometry, CanvasTexture, ExtrudeGeometry, Shape, LinearMipmapLinearFilter, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, TextureLoader } from 'three'

const palettes = { vermillion: ['#ff4e20', '#b32a0d'], cobalt: ['#2054ff', '#0d28b3'], citron: ['#e0f034', '#9ba811'], lavender: ['#c7bcff', '#8372d6'] }
const darkText = new Set(['citron', 'lavender'])
function canvasTexture(title, project, label = false) {
  const canvas = document.createElement('canvas')
  canvas.width = label ? 2048 : 1024; canvas.height = label ? 261 : 490
  const ctx = canvas.getContext('2d')
  const [a, b] = palettes[project?.palette] || palettes.cobalt
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
  gradient.addColorStop(0, label ? '#181818' : a); gradient.addColorStop(1, label ? '#29201e' : b)
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = !label && darkText.has(project?.palette) ? '#15181c' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.font = label ? 'bold 150px "DM Mono", sans-serif' : 'bold 180px sans-serif'
  ctx.fillText(label ? title : project?.mark || title, canvas.width / 2, canvas.height / 2, label ? 1960 : 950)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace; texture.anisotropy = 8
  texture.generateMipmaps = true; texture.minFilter = LinearMipmapLinearFilter
  return texture
}
function roundedFrame(width, height, radius, depth) {
  const x = -width / 2, y = -height / 2, shape = new Shape()
  shape.moveTo(x + radius, y); shape.lineTo(x + width - radius, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + radius)
  shape.lineTo(x + width, y + height - radius); shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  shape.lineTo(x + radius, y + height); shape.quadraticCurveTo(x, y + height, x, y + height - radius)
  shape.lineTo(x, y + radius); shape.quadraticCurveTo(x, y, x + radius, y)
  return new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2, curveSegments: 4 })
}
function Landmark({ zone, text }) {
  const map = useMemo(() => canvasTexture(text, null, true), [text])
  useEffect(() => () => map.dispose(), [map])
  return <group position={[zone.x, 0, zone.z]}>
    <mesh position={[0, 0.9, 5.2]}><boxGeometry args={[0.16, 1.8, 0.16]} /><meshStandardMaterial color="#555555" /></mesh>
    <mesh position={[0, 2.1, 5.3]}><planeGeometry args={[3.4, 0.43]} /><meshBasicMaterial map={map} toneMapped={false} /></mesh>
    <mesh position={[-1.2, 1.4, 8]}><capsuleGeometry args={[0.18, 2.4, 4, 8]} /><meshStandardMaterial color="#687178" metalness={0.6} /></mesh>
    <mesh position={[1.2, 1.4, 8]}><capsuleGeometry args={[0.18, 2.4, 4, 8]} /><meshStandardMaterial color="#687178" metalness={0.6} /></mesh>
    <mesh position={[0, 2.8, 8]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.18, 2.4, 4, 8]} /><meshStandardMaterial color="#f04b23" metalness={0.4} /></mesh>
  </group>
}
function Board({ zone, title, subtitle, project, shared }) {
  const floating = useRef()
  useFrame(({ clock }) => { floating.current.position.y = Math.sin(clock.elapsedTime * 0.7 + zone.x) * 0.035 })
  const textures = useMemo(() => {
    const screen = project?.image ? new TextureLoader().load(project.image) : canvasTexture(title, project)
    screen.colorSpace = SRGBColorSpace; screen.anisotropy = 16
    // Screenshots are 1.2:1 but the screen is 2.09:1: show the top of the page, undistorted, instead of stretching it.
    if (project?.image) { screen.repeat.set(1, 1.2 / (4.7 / 2.25)); screen.offset.set(0, 1 - screen.repeat.y) }
    return [screen, canvasTexture(subtitle || title, project, true)]
  }, [title, subtitle, project])
  const materials = useMemo(() => textures.map((map) => new MeshBasicMaterial({ map, toneMapped: false })), [textures])
  useEffect(() => () => textures.forEach((texture) => texture.dispose()), [textures])
  useEffect(() => () => materials.forEach((material) => material.dispose()), [materials])
  return <group position={[zone.x, 0, zone.z]} rotation={[0, zone.heading, 0]} scale={1.25} dispose={null}>
    {[-1.65, 1.65].map((x) => <mesh key={x} position={[x, 1.15, -0.1]} geometry={shared.post} material={shared.postMaterial} />)}
    <group ref={floating}>
    <mesh position={[0, 3.3, 0]} geometry={shared.frame} material={shared.frameMaterial} />
    <mesh position={[0, 3.63, 0.29]} geometry={shared.screen} material={materials[0]} />
    <mesh position={[0, 3.63, -0.09]} rotation={[0, Math.PI, 0]} geometry={shared.screen} material={materials[0]} />
    <mesh position={[0, 2.08, -0.09]} rotation={[0, Math.PI, 0]} geometry={shared.label} material={materials[1]} />
    <mesh position={[0, 2.08, 0.23]} geometry={shared.labelPlate} material={shared.postMaterial} />
    <mesh position={[0, 2.08, 0.35]} geometry={shared.label} material={materials[1]} />
    {zone.kind === 'contact' && <group position={[2.9, -1.4, 0]}><mesh position={[0, 0.6, 0]}><cylinderGeometry args={[0.08, 0.1, 1.2, 8]} /><meshStandardMaterial color="#8a9294" metalness={0.6} /></mesh><mesh position={[0, 1.25, 0]} scale={[0.35, 0.28, 0.5]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#f04b23" /></mesh></group>}
    <mesh position={[0, 4.82, 0.3]}><boxGeometry args={[3.8, 0.06, 0.08]} /><meshStandardMaterial color="#ffad76" emissive="#ff7437" emissiveIntensity={2} /></mesh>
    </group>
  </group>
}
export default function Boards({ world, projects, workExperience, labels }) {
  const shared = useMemo(() => ({ post: new BoxGeometry(0.2, 2.3, 0.2), frame: roundedFrame(5, 3.2, 0.22, 0.2), labelPlate: roundedFrame(4.82, 0.72, 0.12, 0.04), screen: new PlaneGeometry(4.7, 2.25), label: new PlaneGeometry(4.7, 0.6), postMaterial: new MeshStandardMaterial({ color: '#555555' }), frameMaterial: new MeshStandardMaterial({ color: '#222222' }) }), [])
  useEffect(() => () => Object.values(shared).forEach((resource) => resource.dispose()), [shared])
  return world.zones.map((zone) => zone.kind === 'about'
    ? <Landmark key={zone.id} zone={zone} text={labels.about} />
    : <Board key={zone.id} zone={zone} shared={shared} project={zone.kind === 'project' ? projects[zone.index] : null} title={zone.kind === 'project' ? projects[zone.index].name : zone.kind === 'experience' ? workExperience[zone.index].company.split(' · ')[0] : labels.contact} subtitle={zone.kind === 'experience' ? workExperience[zone.index].role[labels.lang] : zone.kind === 'contact' ? 'LinkedIn' : null} />)
}
