/* eslint-disable react/no-unknown-property */
import { useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace, TextureLoader } from 'three'

const palettes = { vermillion: ['#ff4e20', '#b32a0d'], cobalt: ['#2054ff', '#0d28b3'], citron: ['#e0f034', '#9ba811'], lavender: ['#c7bcff', '#8372d6'] }
function makeTexture(title, project) {
  const canvas = document.createElement('canvas')
  canvas.width = 512; canvas.height = 320
  const ctx = canvas.getContext('2d')
  const [a, b] = palettes[project?.palette] || palettes.cobalt
  const gradient = ctx.createLinearGradient(0, 0, 512, 320)
  gradient.addColorStop(0, a); gradient.addColorStop(1, b)
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 512, 320)
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.font = 'bold 90px sans-serif'; ctx.fillText(project?.mark || title, 256, 180, 470)
  const texture = new CanvasTexture(canvas); texture.colorSpace = SRGBColorSpace
  return texture
}
function Board({ zone, title, project }) {
  const fallback = useMemo(() => makeTexture(title, project), [title, project])
  const texture = useMemo(() => {
    if (!project?.image) return fallback
    const image = new TextureLoader().load(project.image)
    image.colorSpace = SRGBColorSpace
    return image
  }, [project, fallback])
  const label = useMemo(() => makeTexture(title), [title])
  return <group position={[zone.x, 0, zone.z]} rotation={[0, Math.atan2(-zone.x, -zone.z), 0]}>
    <mesh position={[0, 1.4, 0]}><boxGeometry args={[0.4, 2.8, 0.4]} /><meshStandardMaterial color="#555555" /></mesh>
    <mesh position={[0, 3.3, 0]}><boxGeometry args={[5, 3.2, 0.25]} /><meshStandardMaterial color="#222222" /></mesh>
    <mesh position={[0, 3.55, 0.14]}><planeGeometry args={[4.7, 2.35]} /><meshBasicMaterial map={texture} /></mesh>
    <mesh position={[0, 2.1, 0.15]}><planeGeometry args={[4.7, 0.45]} /><meshBasicMaterial map={label} /></mesh>
  </group>
}
export default function Boards({ world, projects, workExperience }) {
  return world.zones.map((zone) => zone.kind === 'about'
    ? <mesh key={zone.id} position={[zone.x, 0.03, zone.z]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[3.8, 4, 32]} /><meshBasicMaterial color="#f04b23" /></mesh>
    : <Board key={zone.id} zone={zone} project={zone.kind === 'project' ? projects[zone.index] : null} title={zone.kind === 'project' ? projects[zone.index].name : zone.kind === 'experience' ? workExperience[zone.index].company : 'Contact'} />)
}
