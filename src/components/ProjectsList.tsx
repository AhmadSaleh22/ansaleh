import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { projects, type Project } from '../content/projects'
import { Diagram } from './Diagrams'

const host = (url: string) => (url.includes('github.com') ? 'GitHub' : new URL(url).hostname.replace(/^www\./, ''))

/** A project with a case study opens it here; the rest open their repository or site in a new tab. */
function Row({ p, children }: { p: Project; children: ReactNode }) {
  return p.caseStudy ? (
    <Link to={`/work/${p.caseStudy}`} viewTransition className="project-row">{children}</Link>
  ) : (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="project-row">{children}</a>
  )
}

export function ProjectsList() {
  return (
    <ul className="project-list">
      {projects.map((p) => {
        const live = p.status?.toLowerCase() === 'in progress'
        return (
          <li key={p.name}>
            <Row p={p}>
              <span className="project-thumb" aria-hidden>
                {p.frame?.image ? (
                  <img src={p.frame.image} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                ) : p.frame?.diagram ? (
                  <span className="project-diagram">
                    <Diagram name={p.frame.diagram} />
                  </span>
                ) : null}
              </span>

              <span className="project-main">
                <span className="project-head">
                  <span className="project-name">{p.name}</span>
                  {p.status && (
                    <span className="project-status">
                      {live && <span className="status-dot" data-live aria-hidden />}
                      {p.status}
                    </span>
                  )}
                </span>
                <span className="project-desc">{p.description}</span>
                <span className="project-meta">
                  {p.role && <span>{p.role}</span>}
                  {p.role && <span aria-hidden>·</span>}
                  {p.frame?.stack && <span>{p.frame.stack}</span>}
                  {p.frame?.stack && <span aria-hidden>·</span>}
                  <span className="project-host">
                    {p.caseStudy ? 'Case study' : host(p.url)}
                    <svg viewBox="0 0 16 16" aria-hidden>
                      {p.caseStudy ? <path d="M4 8h8M8.5 4.5 12 8l-3.5 3.5" /> : <path d="M5 11L11 5M6 5h5v5" />}
                    </svg>
                  </span>
                </span>
              </span>
            </Row>
          </li>
        )
      })}
    </ul>
  )
}
