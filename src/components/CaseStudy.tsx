import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Showcase } from '../content/showcase'
import type { Work } from '../lib/content'
import { ShowcaseViewer } from './Showcase'
import { Slides } from './Slides'
import { Prose } from './Prose'
import { NextStep } from './NextStep'
import { media } from '../content/showcase-media'

/** A product case study: facts, the interactive viewer, figures, the write-up, then the slides. */
export function CaseStudy({ item, sc, number, next }: { item: Work; sc: Showcase; number: number; next?: Work }) {
  return (
    <main className="bg-page">
      <article className="pb-40 pt-[160px] max-sm:pt-24">
        <header className="mx-auto max-w-[560px] px-4">
          <div className="mb-10 flex items-baseline justify-between gap-4 text-muted">
            <Link to="/work" viewTransition className="press -mx-1 px-1 transition-colors duration-150 ease-out hover:text-fg">
              ← All work
            </Link>
            <span>Case study #{number} · {sc.year}</span>
          </div>
          <p className="text-accent">{sc.name} · {sc.kind}</p>
          <h1 className="mt-1 text-balance text-[20px] font-medium leading-snug">{item.title}</h1>
          <p className="mt-3 text-pretty text-muted">{sc.summary}</p>

          <dl className="cs-facts">
            <div><dt>Role</dt><dd>{sc.role}</dd></div>
            {sc.team && <div><dt>Team</dt><dd>{sc.team}</dd></div>}
            <div><dt>Year</dt><dd>{sc.year}</dd></div>
            {sc.status && (
              <div>
                <dt>Status</dt>
                <dd className="inline-flex items-center gap-2"><span className="status-dot" data-live aria-hidden />{sc.status}</dd>
              </div>
            )}
            {sc.live && (
              <div>
                <dt>Live</dt>
                <dd>
                  <a href={sc.live.href} target="_blank" rel="noopener noreferrer" className="link link--strong inline-flex items-center gap-0.5">
                    {sc.live.label}
                    <svg viewBox="0 0 16 16" aria-hidden className="h-3 w-3 fill-none stroke-current" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 11L11 5M6 5h5v5" /></svg>
                  </a>
                </dd>
              </div>
            )}
          </dl>
          <ul className="cs-stack" aria-label="Stack">
            {sc.stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </header>

        {sc.hero && (
          <figure className="cs-hero">
            <img src={sc.hero.src} alt={sc.hero.alt} width={media[sc.hero.src]?.w} height={media[sc.hero.src]?.h} decoding="async" fetchPriority="high" />
          </figure>
        )}

        <div className="mt-14 px-4">
          <ShowcaseViewer sc={sc} />
        </div>

        <Figures figures={sc.figures} />

        <div className="mx-auto mt-16 max-w-[560px] px-4">
          <Prose>{item.body}</Prose>
        </div>

        <div className="mt-20 px-4">
          <Slides slides={sc.slides} title="The presentation" />
        </div>

        <div className="mx-auto max-w-[560px] px-4">
          <NextStep slug={item.slug} topic={sc.name} />
          {next && (
            <Link to={`/work/${next.slug}`} viewTransition className="cs-next">
              <span className="min-w-0">
                <span className="block text-muted">Next case study</span>
                <span className="mt-0.5 block truncate font-medium">{next.title}</span>
                <span className="block text-muted">{next.company}</span>
              </span>
              {next.cover && (
                <span className="cs-next-thumb" aria-hidden>
                  <img src={next.cover} alt="" loading="lazy" decoding="async" />
                </span>
              )}
            </Link>
          )}
        </div>
      </article>
    </main>
  )
}

/** Big numbers that count up once, the first time they scroll into view. */
function Figures({ figures }: { figures: Showcase['figures'] }) {
  const ref = useRef<HTMLDListElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <dl ref={ref} className="cs-figures">
      {figures.map((f) => (
        <div key={f.label}>
          <dt className="sr-only">{f.label}</dt>
          <dd className="cs-figure"><CountUp text={f.value} run={seen} /></dd>
          <dd className="mt-1 text-pretty text-muted" aria-hidden>{f.label}</dd>
        </div>
      ))}
    </dl>
  )
}

function CountUp({ text, run }: { text: string; run: boolean }) {
  const m = /^(\D*)([\d,]+)(.*)$/.exec(text)
  const target = m ? Number(m[2].replace(/,/g, '')) : 0
  const countable = Boolean(m)
  const [value, setValue] = useState(target)

  useEffect(() => {
    if (!countable || !run) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t0 = performance.now()
    const dur = 900 + Math.min(600, target / 10)
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur)
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    setValue(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, target, countable])

  if (!m) return <>{text}</>
  const grouped = m[2].includes(',') ? value.toLocaleString('en-US') : String(value)
  return (
    <span aria-label={text}>
      <span aria-hidden>{m[1]}{grouped}{m[3]}</span>
    </span>
  )
}
