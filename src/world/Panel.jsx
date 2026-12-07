import { useEffect, useRef } from 'react'

export default function Panel({ zone, lang, dict, projects, workExperience, onClose }) {
  const close = useRef(null)
  useEffect(() => { close.current?.focus() }, [zone.id])
  const project = zone.kind === 'project' ? projects[zone.index] : null
  const job = zone.kind === 'experience' ? workExperience[zone.index] : null
  const title = project?.name || job?.company || (zone.kind === 'about' ? dict.zoneAbout : dict.zoneContact)
  return <div className="world-panel-backdrop"><section className="world-panel" role="dialog" aria-modal="true" aria-labelledby="world-panel-title">
    <button ref={close} onClick={onClose}>{dict.panelClose} ×</button><h2 id="world-panel-title">{title}</h2>
    {project && <><p>{project.kind[lang]} · {project.year}</p><p>{project.description[lang]}</p><div>{project.productionUrl && <a href={project.productionUrl} target="_blank" rel="noreferrer">{dict.liveProject}</a>} {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noreferrer">{dict.sourceCode}</a>}</div></>}
    {job && <><p>{job.role[lang]} · {job.period[lang]}</p><p>{job.location[lang]}</p>{job.points && <ul>{job.points[lang].map((point) => <li key={point}>{point}</li>)}</ul>}</>}
    {zone.kind === 'about' && <p>{dict.approachDescPre}{dict.approachDescEm}{dict.approachDescPost}</p>}
    {zone.kind === 'contact' && <a href="https://www.linkedin.com/in/zaidus-zhuhur/" target="_blank" rel="noreferrer">{dict.contactAction}</a>}
  </section></div>
}
