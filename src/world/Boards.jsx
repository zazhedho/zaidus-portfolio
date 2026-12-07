/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo } from 'react'
import { BoxGeometry, CanvasTexture, LinearMipmapLinearFilter, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, TextureLoader } from 'three'

const palettes = { vermillion: ['#ff4e20', '#b32a0d'], cobalt: ['#2054ff', '#0d28b3'], citron: ['#e0f034', '#9ba811'], lavender: ['#c7bcff', '#8372d6'] }
function canvasTexture(title, project, label = false) {
  const canvas = document.createElement('canvas')
  canvas.width = label ? 2048 : 1024; canvas.height = label ? 261 : 640
  const ctx = canvas.getContext('2d')
  const [a, b] = palettes[project?.palette] || palettes.cobalt
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
  gradient.addColorStop(0, label ? '#181818' : a); gradient.addColorStop(1, label ? '#29201e' : b)
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.font = label ? 'bold 150px "DM Mono", sans-serif' : 'bold 180px sans-serif'
  ctx.fillText(label ? title : project?.mark || title, canvas.width / 2, canvas.height / 2, label ? 1960 : 950)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace; texture.anisotropy = 8
  texture.generateMipmaps = true; texture.minFilter = LinearMipmapLinearFilter
  return texture
}
function Board({ zone, title, project, shared }) {
  const textures = useMemo(() => {
    const screen = project?.image ? new TextureLoader().load(project.image) : canvasTexture(title, project)
    screen.colorSpace = SRGBColorSpace; screen.anisotropy = 8
    return [screen, canvasTexture(title, project, true)]
  }, [title, project])
  const materials = useMemo(() => textures.map((map) => new MeshBasicMaterial({ map })), [textures])
  useEffect(() => () => textures.forEach((texture) => texture.dispose()), [textures])
  useEffect(() => () => materials.forEach((material) => material.dispose()), [materials])
  return <group position={[zone.x, 0, zone.z]} rotation={[0, Math.atan2(-zone.x, -zone.z), 0]} dispose={null}>
    <mesh position={[0, 1.7, -0.4]} geometry={shared.post} material={shared.postMaterial} />
    <mesh position={[0, 3.3, 0]} geometry={shared.frame} material={shared.frameMaterial} />
    <mesh position={[0, 3.63, 0.14]} geometry={shared.screen} material={materials[0]} />
    <mesh position={[0, 2.08, 0.14]} geometry={shared.label} material={materials[1]} />
  </group>
}
export default function Boards({ world, projects, workExperience }) {
  const shared = useMemo(() => ({ post: new BoxGeometry(0.4, 3.4, 0.2), frame: new BoxGeometry(5, 3.2, 0.25), screen: new PlaneGeometry(4.7, 2.25), label: new PlaneGeometry(4.7, 0.6), postMaterial: new MeshStandardMaterial({ color: '#555555' }), frameMaterial: new MeshStandardMaterial({ color: '#222222' }) }), [])
  useEffect(() => () => Object.values(shared).forEach((resource) => resource.dispose()), [shared])
  return world.zones.map((zone) => zone.kind === 'about'
    ? <mesh key={zone.id} position={[zone.x, 0.03, zone.z]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[3.8, 4, 32]} /><meshBasicMaterial color="#f04b23" /></mesh>
    : <Board key={zone.id} zone={zone} shared={shared} project={zone.kind === 'project' ? projects[zone.index] : null} title={zone.kind === 'project' ? projects[zone.index].name : zone.kind === 'experience' ? workExperience[zone.index].company : 'Contact'} />)
}
