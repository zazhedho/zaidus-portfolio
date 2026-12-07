import { lazy, Suspense, useEffect, useState } from 'react'
import { projects, VISIBLE_COUNT } from './projects.js'
import { t, capabilities, educationHistory, workExperience } from './content.js'
import { canUse3D, readStoredMode, writeStoredMode } from './worldMode.js'
import WorldBoundary from './WorldBoundary.jsx'

const loadWorld = () => import('./world/World3D.jsx')

function Arrow({ diagonal = false }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d={diagonal ? 'M7 17 17 7M8 7h9v9' : 'M5 12h14m-5-5 5 5-5 5'} />
    </svg>
  )
}

function ProjectVisual({ project, number, lang = 'id' }) {
  const dict = t[lang]
  return (
    <div className={`project-visual ${project.palette}${project.image ? ' has-shot' : ''}`} aria-hidden="true">
      {project.image ? (
        <img className="visual-shot" src={project.image} alt="" width="1620" height="1350" loading="lazy" decoding="async" />
      ) : (
        <>
          <span className="visual-index">PROJECT / {number}</span>
          <span className="visual-mark">{project.mark}</span>
          <span className="visual-rule" />
          <span className="visual-caption">{dict.visualCaptionLine1}<br />{dict.visualCaptionLine2}</span>
          <span className="visual-orbit" />
        </>
      )}
    </div>
  )
}

function ProjectItem({ project, number, lang }) {
  const dict = t[lang]
  const primaryUrl = project.productionUrl || project.repositoryUrl
  return (
    <article className={`project ${project.featured ? 'project-featured' : ''}`}>
      <div className="project-inner">
        <a className="project-visual-link" href={primaryUrl} target="_blank" rel="noreferrer" aria-label={`${project.productionUrl ? dict.liveProject : dict.sourceCode}: ${project.name}`}>
          <ProjectVisual project={project} number={number} lang={lang} />
        </a>
        <div className="project-copy">
          <div className="project-meta">
            <span>{number}</span>
            <span>{project.kind[lang]}</span>
            <span>{project.year}</span>
          </div>
          <h3>{project.name}</h3>
          <p>{project.description[lang]}</p>
          <div className="project-actions">
            {project.productionUrl && (
              <a className="project-link" href={project.productionUrl} target="_blank" rel="noreferrer">
                {dict.liveProject} <Arrow diagonal />
              </a>
            )}
            <a className="project-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">
              {dict.sourceCode} <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

const numbered = projects.map((project, i) => ({ project, number: String(i + 1).padStart(2, '0') }))
const visibleProjects = numbered.slice(0, VISIBLE_COUNT)
const archivedProjects = numbered.slice(VISIBLE_COUNT)

export default function App() {
  const [time, setTime] = useState('')
  const [lang, setLang] = useState('en') // 'en' or 'id'
  const [menuOpen, setMenuOpen] = useState(false)
  const [mode, setMode] = useState('2d')
  const [canToggle, setCanToggle] = useState(false)
  const [worldFailed, setWorldFailed] = useState(false)
  // React.lazy caches a rejected import, so a failed load gets a fresh lazy component to allow retry.
  const [World3D, setWorld3D] = useState(() => lazy(loadWorld))
  const dict = t[lang]

  useEffect(() => {
    if (!canUse3D(window)) return
    setCanToggle(true)
    let storage
    try { storage = window.localStorage } catch { return }
    if (readStoredMode(storage) !== '3d') return
    const schedule = window.requestIdleCallback || ((callback) => window.setTimeout(callback, 1))
    const cancel = window.cancelIdleCallback || window.clearTimeout
    const id = schedule(() => setMode('3d'))
    return () => cancel(id)
  }, [])

  const changeMode = (next) => {
    setMode(next)
    setWorldFailed(false)
    setMenuOpen(false)
    try { writeStoredMode(window.localStorage, next) } catch { /* Storage can be unavailable. */ }
  }

  useEffect(() => {
    const updateTime = () => setTime(new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Jakarta',
    }).format(new Date()).replace('.', ':'))
    updateTime()
    const timer = window.setInterval(updateTime, 30000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`)
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  // In 3D the 2D sections are hidden, so a nav link first returns to 2D and then scrolls.
  const goTo = (id) => (event) => {
    closeMenu()
    if (mode !== '3d') return
    event.preventDefault()
    changeMode('2d')
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 0)
  }
  const toggleLang = () => {
    setLang(lang === 'id' ? 'en' : 'id')
    closeMenu()
  }

  return (
    <>
      <div className="cursor-glow" aria-hidden="true" />
      <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Kembali ke atas" onClick={closeMenu}>
          <span className="brand-dot" />
          ZAIDUS / WORKS
        </a>
        <div className="topbar-note" style={{ whiteSpace: 'pre-line' }}>{dict.topbarNote}</div>
        <div className="topbar-right">
          <nav id="primary-navigation" className={menuOpen ? 'nav-open' : ''} aria-label="Navigasi utama">
            <a href="#about" onClick={goTo('about')}><span>01</span> {dict.navAbout}</a>
            <a href="#projects" onClick={goTo('projects')}><span>02</span> {dict.navProjects}</a>
            <a href="#experience" onClick={goTo('experience')}><span>03</span> {dict.navExperience}</a>
            <a href="#contact" onClick={goTo('contact')}><span>04</span> {dict.navContact}</a>
          </nav>
          {canToggle && <button className="language-toggle mode-toggle" type="button" aria-label={dict.mode3d} aria-pressed={mode === '3d'} onClick={() => changeMode(mode === '2d' ? '3d' : '2d')}>
            <span className={mode === '2d' ? 'lang-active' : ''}>2D</span><span className="lang-sep">/</span><span className={mode === '3d' ? 'lang-active' : ''}>3D</span>
          </button>}
          <button className="language-toggle" type="button" onClick={toggleLang} aria-label={`Switch language to ${lang === 'id' ? 'English' : 'Bahasa Indonesia'}`}>
            <span className={lang === 'id' ? 'lang-active' : ''}>ID</span>
            <span className="lang-sep">/</span>
            <span className={lang === 'en' ? 'lang-active' : ''}>EN</span>
          </button>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? dict.menuClose : dict.menuOpen}
          </button>
        </div>
      </header>

      {worldFailed && <p role="alert">{dict.worldFailed}</p>}
      {mode === '3d' && <WorldBoundary onFail={() => { setMode('2d'); setWorld3D(() => lazy(loadWorld)); setWorldFailed(true) }}><Suspense fallback={<p>{dict.worldLoading}</p>}><World3D lang={lang} onExit={() => changeMode('2d')} /></Suspense></WorldBoundary>}
      <main id="top" hidden={mode === '3d'} inert={mode === '3d'}>
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title">
            <span className="sr-only">Zaidus Zhuhur — Backend Engineer. </span>
            Ideas made<br />
            <span className="hero-line"><i>useful.</i><span className="hero-stamp">{dict.heroStampLine1}<br />{dict.heroStampLine2}<br />{dict.heroStampLine3}</span></span>
          </h1>
          <div className="hero-footer">
            <div className="hero-footer-copy">
              <p>{dict.heroDesc}</p>
              <a href="https://www.linkedin.com/in/zaidus-zhuhur/" target="_blank" rel="noreferrer" className="hero-cta-button">
                <span>{dict.contactAction}</span> <Arrow diagonal />
              </a>
            </div>
            <a href="#projects" className="circle-link" aria-label={dict.circleLinkAria}><Arrow /></a>
          </div>
        </section>

        <section className="manifesto" id="about" aria-label={dict.approachTitle}>
          <p className="section-label">{dict.approachTitle}</p>
          <div className="manifesto-content">
            <p className="manifesto-copy">{dict.approachDescPre}<em>{dict.approachDescEm}</em>{dict.approachDescPost}</p>
            <figure className="profile-portrait">
              <div className="profile-portrait-inner">
                <img
                  src="/profile-zaidus.avif"
                  alt="Zaidus Zhuhur, Backend Engineer"
                  width="800"
                  height="1212"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span><span className="profile-status-dot" />ZAIDUS ZHUHUR</span>
                <span>BACKEND ENGINEER</span>
              </figcaption>
            </figure>
            <p className="manifesto-stack">{dict.approachStack}</p>
          </div>
        </section>

        <section className="projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <p className="section-label">{dict.projectsTitleLabel}</p>
            <h2 id="projects-title" style={{ whiteSpace: 'pre-line' }}>{dict.projectsTitle}</h2>
            <span className="project-count">({String(projects.length).padStart(2, '0')} {dict.projectCountLabel})</span>
          </div>
          <div className="project-grid">
            {visibleProjects.map((item) => <ProjectItem key={item.project.name} {...item} lang={lang} />)}
          </div>
          {archivedProjects.length > 0 && (
            <details className="project-archive">
              <summary className="projects-toggle">
                <span>{dict.projectArchiveLabel} / {String(archivedProjects.length).padStart(2, '0')}</span>
                <span className="projects-toggle-action">
                  <span className="projects-toggle-more">{dict.showMoreProjects}</span>
                  <span className="projects-toggle-less">{dict.showLessProjects}</span>
                  <Arrow />
                </span>
              </summary>
              <div className="project-grid project-grid-archive">
                {archivedProjects.map((item) => <ProjectItem key={item.project.name} {...item} lang={lang} />)}
              </div>
            </details>
          )}
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-title">
          <div className="section-heading experience-heading">
            <p className="section-label">{dict.experienceLabel}</p>
            <h2 id="experience-title" style={{ whiteSpace: 'pre-line' }}>{dict.experienceTitle}</h2>
            <span className="project-count">{dict.experienceYears}</span>
          </div>

          <div className="experience-grid">
            <div className="experience-list">
              {workExperience.map((job, index) => (
                <article className="experience-role" key={job.company}>
                  <div className="experience-meta">
                    <span>{String(index + 1).padStart(2, '0')} / {dict.workLabel}</span>
                    <span>{typeof job.period === 'object' ? job.period[lang] : job.period}</span>
                  </div>
                  <h3>{job.role[lang]}</h3>
                  <p className="experience-company">{job.company}</p>
                  <p className="experience-location">{job.location[lang]}</p>
                  {job.points && (
                    <ol className="experience-points">
                      {job.points[lang].map((point) => <li key={point}>{point}</li>)}
                    </ol>
                  )}
                </article>
              ))}
            </div>

            <aside className="career-sidebar">
              <div className="career-block">
                <p className="career-label">{dict.capabilitiesLabel}</p>
                <ul className="capability-list">
                  {capabilities[lang].map((capability) => <li key={capability}>{capability}</li>)}
                </ul>
              </div>
              <div className="career-block">
                <p className="career-label">{dict.educationLabel}</p>
                <div className="education-list" style={{ display: 'grid', gap: '16px' }}>
                  {educationHistory.map((item) => (
                    <div className="education-item" key={item.title.en}>
                      <strong>{item.title[lang]}</strong>
                      <span>{item.institution[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="career-block">
                <p className="career-label">{dict.languagesLabel}</p>
                <span style={{ whiteSpace: 'pre-line' }}>{dict.languagesValue}</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="section-label">{dict.contactLabel}</p>
          <div className="contact-main">
            <h2 style={{ whiteSpace: 'pre-line' }}>{dict.contactTitle}</h2>
            <a href="https://www.linkedin.com/in/zaidus-zhuhur/" target="_blank" rel="noreferrer">{dict.contactAction} <Arrow diagonal /></a>
          </div>
        </section>
      </main>

      <footer hidden={mode === '3d'} inert={mode === '3d'}>
        <span>© {new Date().getFullYear()} ZAIDUS ZHUHUR</span>
        <span>WIB {time || '--:--'}</span>
        <a href="#top">{dict.footerBackToTop}</a>
      </footer>
    </div>
    </>
  )
}
