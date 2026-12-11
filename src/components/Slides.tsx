import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { media } from '../content/showcase-media'
import { RollingNumber } from './RollingNumber'

type Slide = { src: string; alt: string }

const pad = (n: number) => String(n).padStart(2, '0')

/** A strip of presentation slides. Each opens full screen, where arrows, swipe and Esc work. */
export function Slides({ slides, title }: { slides: Slide[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const strip = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const show = (i: number, el: HTMLElement) => {
    opener.current = el
    setOpen(i)
  }
  const close = useCallback(() => {
    setOpen(null)
    window.setTimeout(() => opener.current?.focus({ preventScroll: true }), 0)
  }, [])

  const scrollBy = (dir: 1 | -1) => {
    const el = strip.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <section className="slides" aria-label={title}>
      <div className="slides-head">
        <h2 className="text-muted">{title}</h2>
        <div className="flex gap-1">
          <button type="button" className="gallery-btn press" onClick={() => scrollBy(-1)} aria-label="Scroll slides back">
            <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3.5 5.5 8 10 12.5" /></svg>
          </button>
          <button type="button" className="gallery-btn press" onClick={() => scrollBy(1)} aria-label="Scroll slides forward">
            <svg viewBox="0 0 16 16" aria-hidden><path d="M6 3.5 10.5 8 6 12.5" /></svg>
          </button>
        </div>
      </div>
      <div ref={strip} className="slides-strip">
        {slides.map((s, i) => {
          const m = media[s.src]
          return (
            <button key={s.src} type="button" className="slide-thumb" onClick={(e) => show(i, e.currentTarget)} aria-label={`Open slide ${i + 1}: ${s.alt}`}>
              <span className="slide-img">
                <img src={s.src} alt="" width={m?.w} height={m?.h} loading="lazy" decoding="async" draggable={false} />
              </span>
              <span className="slide-cap">
                <span className="text-accent tabular-nums">{pad(i + 1)}</span>
                <span className="line-clamp-2">{s.alt}</span>
              </span>
            </button>
          )
        })}
      </div>
      <AnimatePresence>{open !== null && <Lightbox slides={slides} start={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}

function Lightbox({ slides, start, onClose }: { slides: Slide[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start)
  const dir = useRef<1 | -1>(1)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const n = slides.length

  const go = useCallback(
    (to: number) => {
      const next = Math.max(0, Math.min(n - 1, to))
      setI((cur) => {
        if (next !== cur) dir.current = next > cur ? 1 : -1
        return next
      })
    },
    [n],
  )

  useEffect(() => {
    closeBtn.current?.focus({ preventScroll: true })
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(i + 1)
      else if (e.key === 'ArrowLeft') go(i - 1)
      else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(n - 1)
      else if (e.key === 'Tab') {
        // Keep focus inside the dialog.
        const box = document.querySelector<HTMLElement>('.lightbox')
        const items = Array.from(box?.querySelectorAll<HTMLElement>('button:not(:disabled)') ?? [])
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [i, n, go, onClose])

  // Warm the neighbours.
  useEffect(() => {
    for (const k of [i - 1, i + 1]) if (slides[k]) { const img = new Image(); img.src = slides[k].src }
  }, [i, slides])

  const onDown = (e: ReactPointerEvent) => { swipe.current = { x: e.clientX, y: e.clientY } }
  const onUp = (e: ReactPointerEvent) => {
    const s = swipe.current
    swipe.current = null
    if (!s) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(i + (dx < 0 ? 1 : -1))
  }

  const slide = slides[i]
  const m = media[slide.src]
  return createPortal(
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Slide ${i + 1} of ${n}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="lightbox-top">
        <span className="inline-flex items-center gap-1 tabular-nums text-muted">
          <span className="text-fg"><RollingNumber value={i + 1} direction={dir.current} /></span>/ {pad(n)}
        </span>
        <button ref={closeBtn} type="button" className="ask-close press" onClick={onClose}>
          Close <span className="text-muted">Esc</span>
        </button>
      </div>
      <div className="lightbox-stage" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { swipe.current = null }} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
        <AnimatePresence initial={false} mode="popLayout" custom={dir.current}>
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={m?.w}
            height={m?.h}
            draggable={false}
            custom={dir.current}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 40, scale: 0.985 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => ({ opacity: 0, x: d * -40, scale: 0.985 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 420, damping: 38 }}
          />
        </AnimatePresence>
      </div>
      <div className="lightbox-bottom">
        <button type="button" className="gallery-btn press" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide">
          <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3.5 5.5 8 10 12.5" /></svg>
        </button>
        <p className="lightbox-cap" aria-live="polite">{slide.alt}</p>
        <button type="button" className="gallery-btn press" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label="Next slide">
          <svg viewBox="0 0 16 16" aria-hidden><path d="M6 3.5 10.5 8 6 12.5" /></svg>
        </button>
      </div>
    </motion.div>,
    document.body,
  )
}
