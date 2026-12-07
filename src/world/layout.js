export function buildWorld({ projects, workExperience }) {
  const zones = [{ id: 'about', kind: 'about', x: 0, z: 0, radius: 5, index: 0 }]
  projects.forEach((_, index) => zones.push({ id: `project-${index}`, kind: 'project', x: (index % 3 - 1) * 14, z: 18 + Math.floor(index / 3) * 14, radius: 5, index }))
  workExperience.forEach((_, index) => zones.push({ id: `experience-${index}`, kind: 'experience', x: -28, z: 18 + index * 14, radius: 5, index }))
  zones.push({ id: 'contact', kind: 'contact', x: 0, z: 18 + Math.max(Math.ceil(projects.length / 3), workExperience.length, 1) * 14, radius: 5, index: 0 })
  const half = Math.max(30, ...zones.map(({ x, z, radius }) => Math.max(Math.abs(x), Math.abs(z)) + radius + 5))
  return { half, spawn: { x: 0, z: 0, heading: 0 }, zones }
}
