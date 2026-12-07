import { useEffect, useRef } from 'react'

export default function Panel({ zone, lang, dict, projects, workExperience, onClose }) {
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
  const title = project?.name || job?.company || (zone.kind === 'about' ? dict.zoneAbout : dict.zoneContact)
  return <div className="world-panel-backdrop"><section ref={panel} onKeyDown={trapFocus} className={`world-panel${project?.image ? ' has-shot' : ''}`} role="dialog" aria-modal="true" aria-labelledby="world-panel-title" aria-describedby="world-panel-description">
    <button className="world-panel-close" ref={close} onClick={onClose}>{dict.panelClose} ×</button><h2 id="world-panel-title">{title}</h2>
    {project?.image && <img className="world-panel-shot" src={project.image} alt={`${project.name} screenshot`} width="1620" height="1350" />}
    <p id="world-panel-description">{project ? project.description[lang] : job ? `${job.role[lang]} · ${job.period[lang]}` : zone.kind === 'about' ? `${dict.approachDescPre}${dict.approachDescEm}${dict.approachDescPost}` : dict.contactAction}</p>
    {project && <><p>{project.kind[lang]} · {project.year}</p><div className="world-panel-links">{project.productionUrl && <a href={project.productionUrl} target="_blank" rel="noreferrer">{dict.liveProject} ↗</a>} {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer">{dict.sourceCode} ↗</a>}</div></>}
    {job && <><p>{job.role[lang]} · {job.period[lang]}</p><p>{job.location[lang]}</p>{job.points && <ul>{job.points[lang].map((point) => <li key={point}>{point}</li>)}</ul>}</>}
    {zone.kind === 'contact' && <a href="https://www.linkedin.com/in/zaidus-zhuhur/" target="_blank" rel="noreferrer">{dict.contactAction}</a>}
  </section></div>
}
