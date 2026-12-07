import { useEffect, useRef, useState } from 'react'

export default function Hud({ dict, focusId, world, projects, workExperience, lang, onJump, onReset, coarse, onActivate, focusWorld }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const zoneName = (zone) => zone.kind === 'project' ? projects[zone.index].name : zone.kind === 'experience' ? workExperience[zone.index].company : zone.kind === 'about' ? dict.zoneAbout : dict.zoneContact
  const current = focusId ? world.zones.find((zone) => zone.id === focusId) : null
  const prompt = current ? `${coarse ? dict.worldOpen : dict.worldEnterTo} ${zoneName(current)}` : ''
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
      else if ((event.key === 'z' || event.key === 'Z') && !event.metaKey && !event.ctrlKey && !event.altKey && !event.target?.closest?.('input, textarea, select, [role="dialog"]')) setOpen((value) => !value)
    }
    const onPointer = (event) => { if (!root.current?.contains(event.target)) setOpen(false) }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer) }
  }, [])
  const jump = (zone) => { focusWorld(); onJump(zone); setOpen(false) }
  const groups = [
    [dict.zoneProjects, world.zones.filter((zone) => zone.kind === 'project')],
    [dict.zoneExperience, world.zones.filter((zone) => zone.kind === 'experience')],
    [dict.worldGroupMore, world.zones.filter((zone) => zone.kind === 'about' || zone.kind === 'contact')],
  ].filter(([, zones]) => zones.length)
  return <div className="world-hud" ref={root}>
    <p className="world-key-hint">{dict.worldControls}</p><p className="world-touch-hint">{dict.worldTouchHint}</p>
    <p className="world-sr" aria-live="polite">{prompt}</p>
    {current && <button className="world-prompt" onClick={() => { focusWorld(); onActivate() }}>{prompt}</button>}
    <button aria-expanded={open} aria-keyshortcuts="Z" onClick={() => { setOpen(!open); focusWorld() }}>{dict.worldZones} <kbd>Z</kbd></button>
    {open && <div className="world-zones">
      <button className="world-zones-reset" onClick={() => { focusWorld(); onReset(); setOpen(false) }}>{dict.worldBackToStart}</button>
      {groups.map(([title, zones]) => <div key={title} role="group" aria-label={title}><h3>{title}</h3>{zones.map((zone) => <button key={zone.id} onClick={() => jump(zone)}>{zoneName(zone)}{zone.kind === 'experience' && <small>{workExperience[zone.index].role[lang]}</small>}</button>)}</div>)}
    </div>}
  </div>
}
