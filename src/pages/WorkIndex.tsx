import { useMemo, useState, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from 'motion/react'
import { work, type Work } from '../lib/content'
import { showcaseBySlug } from '../content/showcase'
import { Diagram } from '../components/Diagrams'
import { useTitle } from '../lib/useTitle'

type Filter = 'all' | 'product' | 'website' | 'company'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'product', label: 'Products' },
  { id: 'website', label: 'Websites' },
  { id: 'company', label: 'At companies' },
]

type Row = { item: Work; name: string; kind: string; years: string; category: Exclude<Filter, 'all'> }

const years = (period: string) => [...new Set(period.match(/\d{4}/g) ?? [])].join('–') || period

const rows: Row[] = work.map((item) => {
  const sc = showcaseBySlug[item.slug]
  return {
    item,
    name: sc?.name ?? item.company,
    kind: sc?.kind ?? item.role,
    years: sc?.year ?? years(item.period),
    category: sc?.category ?? 'company',
  }
})

const pad = (n: number) => String(n).padStart(2, '0')
const W = 300
const H = 188

export function WorkIndex() {
  useTitle('Work')
  const [filter, setFilter] = useState<Filter>('all')
  const [hover, setHover] = useState<Row | null>(null)
  const shown = useMemo(() => rows.filter((r) => filter === 'all' || r.category === filter), [filter])

  // A preview card that trails the cursor and leans with its speed.
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 420, damping: 36, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 420, damping: 36, mass: 0.6 })
  const vx = useVelocity(sx)
  const rotate = useTransform(vx, [-1600, 0, 1600], [-7, 0, 7], { clamp: true })

  const place = (e: PointerEvent, jump = false) => {
    const left = Math.min(window.innerWidth - W - 16, e.clientX + 28)
    const top = Math.min(window.innerHeight - H - 16, Math.max(16, e.clientY - H / 2))
    x.set(left)
    y.set(top)
    if (jump) { sx.jump(left); sy.jump(top) }
  }

  return (
    <main className="bg-page">
      <div className="mx-auto max-w-[720px] px-4 pb-40 pt-[160px] max-sm:pt-24">
        <div className="mb-10 flex items-baseline justify-between gap-4 text-muted">
          <Link to="/" viewTransition className="press -mx-1 px-1 transition-colors duration-150 ease-out hover:text-fg">
            ← Home
          </Link>
          <span>{rows.length} case studies</span>
        </div>
        <h1 className="text-[20px] font-medium leading-snug">Work</h1>
        <p className="mt-1 max-w-[520px] text-pretty text-muted">
          Products I designed and built end to end, sites for clients, and the systems I worked on inside companies. Each one opens with the real screens.
        </p>

        <div className="wi-filters" role="group" aria-label="Filter case studies">
          {FILTERS.map((f) => {
            const count = f.id === 'all' ? rows.length : rows.filter((r) => r.category === f.id).length
            return (
              <button key={f.id} type="button" className="ask-chip press" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label} <span className="tabular-nums opacity-60">{count}</span>
              </button>
            )
          })}
        </div>

        <ul className="wi-list" onPointerLeave={() => setHover(null)}>
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((r, i) => (
              <motion.li
                key={r.item.slug}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ type: 'spring', stiffness: 500, damping: 40 }}
              >
                <Link
                  to={`/work/${r.item.slug}`}
                  viewTransition
                  className="wi-row"
                  data-dim={hover && hover !== r ? '' : undefined}
                  onPointerEnter={(e) => { if (e.pointerType !== 'mouse') return; place(e, !hover); setHover(r) }}
                  onPointerMove={(e) => { if (e.pointerType === 'mouse') place(e) }}
                  onFocus={() => setHover(null)}
                >
                  <span className="wi-num">{pad(i + 1)}</span>
                  <span className="wi-main">
                    <span className="wi-name">{r.name}</span>
                    <span className="wi-title">{r.item.title}</span>
                  </span>
                  <span className="wi-meta">
                    <span>{r.kind}</span>
                    <span className="tabular-nums">{r.years}</span>
                  </span>
                  <span className="wi-thumb" aria-hidden>
                    {r.item.cover ? (
                      <img src={r.item.cover} alt="" loading="lazy" decoding="async" />
                    ) : r.item.diagram ? (
                      <Diagram name={r.item.diagram} />
                    ) : null}
                  </span>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

      <AnimatePresence>
        {hover && (
          <motion.div
            aria-hidden
            className="wi-preview"
            style={{ x: sx, y: sy, rotate, width: W, height: H }}
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.12 } }}
            transition={{ type: 'spring', stiffness: 480, damping: 34 }}
          >
            <AnimatePresence initial={false}>
              <motion.span
                key={hover.item.slug}
                className="preview-card"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.2, 0.7, 0.1, 1] }}
              >
                {hover.item.cover ? (
                  <img src={hover.item.cover} alt="" className="h-full w-full object-cover object-top" />
                ) : hover.item.diagram ? (
                  <Diagram name={hover.item.diagram} />
                ) : null}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
