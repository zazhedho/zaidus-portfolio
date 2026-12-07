import { useState } from 'react'

export default function Hud({ dict, focusId, world, projects, workExperience, lang, onJump, coarse, onActivate }) {
  const [open, setOpen] = useState(false)
  return <div className="world-hud"><p>{dict.worldControls}</p>{focusId && (coarse ? <button onClick={onActivate}>{dict.worldOpen}</button> : <p>{dict.worldInteract}</p>)}
    <button aria-expanded={open} onClick={() => setOpen(!open)}>{dict.worldZones}</button>
    {open && <div className="world-zones">{world.zones.map((zone) => <button key={zone.id} onClick={() => { onJump(zone); setOpen(false) }}>{zone.kind === 'project' ? projects[zone.index].name : zone.kind === 'experience' ? `${workExperience[zone.index].role[lang]} · ${workExperience[zone.index].company}` : zone.kind === 'about' ? dict.zoneAbout : dict.zoneContact}</button>)}</div>}
  </div>
}
