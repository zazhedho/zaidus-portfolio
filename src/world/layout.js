const RING = 46

// Wobbly loop road around the spawn plaza; boards sit scattered on both sides of it.
export function loopRadius(t) { return RING + 3 * Math.sin(3 * t + 0.7) + 1.8 * Math.sin(5 * t) }
export function loopPoint(t) { const r = loopRadius(t); return { x: r * Math.sin(t), z: r * Math.cos(t) } }
const unit = (k, n) => { const v = Math.sin((k + 1) * 91.7 + n * 37.3) * 43758.5453; return v - Math.floor(v) }

// Playable area is the round island: the bike stops at its edge, props and ponds fill it.
export const worldRadius = (world) => world.half * 1.4

export function buildWorld({ projects, workExperience }) {
  const zones = [{ id: 'about', kind: 'about', x: 0, z: 0, radius: 5, index: 0, heading: 0 }]
  const items = [
    ...projects.map((_, index) => ({ id: `project-${index}`, kind: 'project', index })),
    ...workExperience.map((_, index) => ({ id: `experience-${index}`, kind: 'experience', index })),
    { id: 'contact', kind: 'contact', index: 0 },
  ]
  const step = (Math.PI * 2) / items.length
  const spurs = []
  items.forEach((item, k) => {
    const t = step * (k + 0.5) + (unit(k, 1) - 0.5) * step * 0.25
    const r = loopRadius(t) + (k % 2 ? -1 : 1) * (6.5 + 2.5 * unit(k, 2))
    const x = r * Math.sin(t), z = r * Math.cos(t)
    const to = loopPoint(t - 0.1)
    const heading = Math.atan2(to.x - x, to.z - z)
    const front = { x: x + Math.sin(heading) * 4.5, z: z + Math.cos(heading) * 4.5 }
    zones.push({ ...item, x, z, radius: 5, heading, front })
    spurs.push({ points: [loopPoint(t), front] })
  })
  const loop = Array.from({ length: 96 }, (_, i) => loopPoint((i / 96) * Math.PI * 2))
  const spokes = [0, 1, 2].map((i) => ({ points: [{ x: 0, z: 0 }, loopPoint((i * Math.PI * 2) / 3)] }))
  const half = Math.max(30, ...zones.map(({ x, z, radius }) => Math.max(Math.abs(x), Math.abs(z)) + radius + 5))
  return { half, spawn: { x: 0, z: 0, heading: 0 }, zones, paths: [{ points: loop, closed: true }, ...spokes, ...spurs] }
}
