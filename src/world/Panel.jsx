import { useEffect, useRef } from 'react'

const OWNER = { name: 'Zaidus Zhuhur', role: 'Backend Engineer', linkedin: 'https://www.linkedin.com/in/zaidus-zhuhur/' }

export default function Panel({ onExit, zone, lang, dict, projects, workExperience, onClose }) {
  const close = useRef(null)
  const panel = useRef(null)
  useEffect(() => {
    const previous = document.activeElement
    close.current?.focus()
    return () => previous?.focus()
  }, [])
  const trapFocus = (event) => {
    if (event.key !== 'Tab') return
    const elements = [...panel.current.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    const first = elements[0], last = elements[elements.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }
  const project = zone.kind === 'project' ? projects[zone.index] : null
  const job = zone.kind === 'experience' ? workExperience[zone.index] : null
  const title = project?.name || job?.role[lang] || (zone.kind === 'about' ? dict.zoneAbout : dict.zoneContact)
  const description = project ? project.description[lang] : job ? job.company : zone.kind === 'about' ? `${dict.approachDescPre}${dict.approachDescEm}${dict.approachDescPost}` : `${OWNER.name} · ${OWNER.role}`
  const newTab = <span className="world-sr">, {dict.panelNewTab}</span>
  const actions = project ? [project.productionUrl && [project.productionUrl, dict.liveProject, true], project.repositoryUrl && [project.repositoryUrl, dict.sourceCode, !project.productionUrl]].filter(Boolean) : zone.kind === 'contact' || zone.kind === 'about' ? [[OWNER.linkedin, dict.contactAction, true]] : []
  return <div className="world-panel-backdrop" onClick={(event) => { if (event.target === event.currentTarget) onClose() }}><section ref={panel} onKeyDown={trapFocus} className={`world-panel${project?.image ? ' has-shot' : ''}`} role="dialog" aria-modal="true" aria-labelledby="world-panel-title" aria-describedby="world-panel-description">
    <button className="world-panel-close" ref={close} onClick={onClose}>{dict.panelClose} <span aria-hidden="true">×</span></button>
    <div className="world-panel-scroll">
      {project?.image && <img className="world-panel-shot" src={project.image} alt={`${project.name} screenshot`} width="1620" height="1350" />}
      <div className="world-panel-body">
        <h2 id="world-panel-title">{title}</h2>
        <p id="world-panel-description">{description}</p>
        {project && <p className="world-panel-meta">{project.kind[lang]} · {project.year}</p>}
        {job && <><p className="world-panel-meta">{job.period[lang]} · {job.location[lang]}</p>{job.points && <ul>{job.points[lang].map((point) => <li key={point}>{point}</li>)}</ul>}</>}
        {zone.kind === 'contact' && <p className="world-panel-meta">{OWNER.linkedin.replace('https://www.', '')}</p>}
      </div>
    </div>
    {(actions.length > 0 || zone.kind === 'about') && <div className="world-panel-links">
      {actions.map(([href, label, primary]) => <a key={href} href={href} target="_blank" rel="noreferrer" className={primary ? 'is-primary' : ''}>{label} <span aria-hidden="true">↗</span>{newTab}</a>)}
      {zone.kind === 'about' && onExit && <button type="button" onClick={onExit}>{dict.worldRead2D}</button>}
    </div>}
  </section></div>
}
