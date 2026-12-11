import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { motion } from 'motion/react'
import type { Lang, Screen, Shot, Showcase, Theme, View } from '../content/showcase'
import { media } from '../content/showcase-media'

type Device = 'desktop' | 'mobile'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

const shotsOf = (v?: View) => (v && v.kind !== 'scrub' ? v.shots : [])
const langsOf = (s: Screen) => [...new Set([...shotsOf(s.desktop), ...shotsOf(s.mobile)].map((x) => x.lang).filter(Boolean))] as Lang[]
const themesOf = (s: Screen) => [...new Set([...shotsOf(s.desktop), ...shotsOf(s.mobile)].map((x) => x.theme).filter(Boolean))] as Theme[]

/** The shot that matches the chosen language and theme, or the closest one this screen has. */
function pick(view: View | undefined, lang: Lang, theme: Theme): Shot | undefined {
  const shots = shotsOf(view)
  return (
    shots.find((s) => (s.lang ?? lang) === lang && (s.theme ?? theme) === theme) ??
    shots.find((s) => (s.lang ?? lang) === lang) ??
    shots.find((s) => (s.theme ?? theme) === theme) ??
    shots[0]
  )
}

const preload = (src?: string) => {
  if (!src) return
  const img = new Image()
  img.decoding = 'async'
  img.src = src
}

const LANG_LABEL: Record<Lang, string> = { en: 'EN', ar: 'ع' }

export function ShowcaseViewer({ sc }: { sc: Showcase }) {
  const [index, setIndex] = useState(0)
  const [lang, setLang] = useState<Lang>('en')
  const [theme, setTheme] = useState<Theme>('dark')
  const hasAnyDesktop = sc.screens.some((s) => s.desktop)
  // On a phone, start with the phone view.
  const [device, setDevice] = useState<Device>(() => (hasAnyDesktop && window.matchMedia('(min-width: 640px)').matches ? 'desktop' : 'mobile'))
  const [progress, setProgress] = useState(0)
  const wide = useMedia('(min-width: 900px)')
  const tabs = useRef<HTMLDivElement>(null)

  const screen = sc.screens[index]
  const both = !!screen.desktop && !!screen.mobile
  const duo = wide && both
  const shown: Device = screen[device] ? device : screen.desktop ? 'desktop' : 'mobile'
  const isApp = screen.mobile?.kind === 'app'
  const isScrub = screen.desktop?.kind === 'scrub' || screen.mobile?.kind === 'scrub'

  const allLangs = useMemo(() => [...new Set(sc.screens.flatMap(langsOf))], [sc])
  const allThemes = useMemo(() => [...new Set(sc.screens.flatMap(themesOf))], [sc])
  const langs = langsOf(screen)
  const themes = themesOf(screen)
  // What is actually on screen: the choice, or the closest variant this screen has.
  const current = pick(screen.desktop ?? screen.mobile, lang, theme)
  const shownLang = current?.lang ?? lang
  const shownTheme = current?.theme ?? theme

  useEffect(() => setProgress(0), [index])

  const go = useCallback(
    (i: number, focus = false) => {
      const n = (i + sc.screens.length) % sc.screens.length
      setIndex(n)
      if (focus) tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[n]?.focus()
      tabs.current?.querySelectorAll<HTMLElement>('[role="tab"]')[n]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' })
    },
    [sc.screens.length],
  )

  const onTabsKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1, true) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1, true) }
    else if (e.key === 'Home') { e.preventDefault(); go(0, true) }
    else if (e.key === 'End') { e.preventDefault(); go(sc.screens.length - 1, true) }
  }

  const warm = (s: Screen) => {
    preload(pick(s.desktop, lang, theme)?.src)
    preload(pick(s.mobile, lang, theme)?.src)
  }

  const label = (d: Device, shot?: Shot) =>
    `${sc.name}, ${screen.label}${d === 'mobile' ? ', on a phone' : ''}${shot?.lang ? `, ${shot.lang === 'ar' ? 'Arabic' : 'English'}` : ''}${shot?.theme ? `, ${shot.theme} theme` : ''}`

  let lastGroup: string | undefined
  return (
    <section className="sc" aria-label={`${sc.name} screens`}>
      <div className="sc-top">
        <div ref={tabs} className="sc-tabs" role="tablist" aria-label="Screens" onKeyDown={onTabsKey}>
          {sc.screens.map((s, i) => {
            const groupLabel = s.group && s.group !== lastGroup ? s.group : undefined
            lastGroup = s.group
            return (
              <span key={s.id} className="contents">
                {groupLabel && <span className="sc-group" aria-hidden>{groupLabel}</span>}
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  tabIndex={i === index ? 0 : -1}
                  className="sc-tab press"
                  onClick={() => go(i)}
                  onPointerEnter={() => warm(s)}
                  onFocus={() => warm(s)}
                >
                  {i === index && <motion.span layoutId={`tab-${sc.slug}`} className="sc-tab-bg" transition={{ type: 'spring', stiffness: 520, damping: 40 }} />}
                  <span className="relative">{s.label}</span>
                </button>
              </span>
            )
          })}
        </div>
        <div className="sc-toggles">
          {allLangs.length > 1 && (
            <Segmented
              label="Language"
              value={shownLang}
              options={allLangs.map((l) => ({ value: l, label: LANG_LABEL[l], disabled: !langs.includes(l), title: l === 'ar' ? 'Arabic' : 'English' }))}
              onChange={(v) => setLang(v as Lang)}
            />
          )}
          {allThemes.length > 1 && (
            <Segmented
              label="Theme"
              value={shownTheme}
              options={allThemes.map((t) => ({ value: t, label: t === 'dark' ? 'Dark' : 'Light', disabled: !themes.includes(t) }))}
              onChange={(v) => setTheme(v as Theme)}
            />
          )}
          {!duo && both && (
            <Segmented
              label="Device"
              value={shown}
              options={[{ value: 'desktop', label: 'Desktop' }, { value: 'mobile', label: 'Phone' }]}
              onChange={(v) => setDevice(v as Device)}
            />
          )}
        </div>
      </div>

      <div className="sc-stage" data-kind={isApp ? 'app' : duo ? 'duo' : shown}>
        {isApp ? (
          <AppStage sc={sc} index={index} lang={lang} theme={theme} wide={wide} onPick={go} label={label} />
        ) : duo ? (
          <>
            <Browser sc={sc} screen={screen} view={screen.desktop!} lang={lang} theme={theme} progress={progress} onProgress={setProgress} label={label('desktop', pick(screen.desktop, lang, theme))} />
            <Phone domain={sc.domain} live={sc.live?.href} view={screen.mobile!} lang={lang} theme={theme} progress={progress} onProgress={setProgress} label={label('mobile', pick(screen.mobile, lang, theme))} />
          </>
        ) : shown === 'desktop' ? (
          <Browser sc={sc} screen={screen} view={screen.desktop!} lang={lang} theme={theme} progress={progress} onProgress={setProgress} label={label('desktop', pick(screen.desktop, lang, theme))} />
        ) : (
          <Phone domain={sc.domain} live={sc.live?.href} view={screen.mobile!} lang={lang} theme={theme} progress={progress} onProgress={setProgress} label={label('mobile', pick(screen.mobile, lang, theme))} single />
        )}
      </div>

      {isScrub && <ScrubBar progress={progress} onChange={setProgress} count={Math.max(...[screen.desktop, screen.mobile].map((v) => (v?.kind === 'scrub' ? v.frames.length : 0)))} />}

      <div className="sc-foot">
        <p className="sc-note" aria-live="polite">
          <span className="text-fg">{screen.label}.</span> {screen.note}
        </p>
        <div className="flex shrink-0 gap-1">
          <button type="button" className="gallery-btn press" onClick={() => go(index - 1)} aria-label="Previous screen">
            <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3.5 5.5 8 10 12.5" /></svg>
          </button>
          <button type="button" className="gallery-btn press" onClick={() => go(index + 1)} aria-label="Next screen">
            <svg viewBox="0 0 16 16" aria-hidden><path d="M6 3.5 10.5 8 6 12.5" /></svg>
          </button>
        </div>
      </div>
    </section>
  )
}

function Segmented({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string; disabled?: boolean; title?: string }[]; onChange: (v: string) => void }) {
  return (
    <div className="sc-seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className="sc-seg-btn"
          aria-pressed={value === o.value}
          aria-disabled={o.disabled || undefined}
          title={o.disabled ? `${o.title ?? o.label}: not captured for this screen` : o.title}
          onClick={() => !o.disabled && onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

const LOCK = (
  <svg viewBox="0 0 10 12" aria-hidden className="sc-lock">
    <path fill="currentColor" d="M2 5V3.6a3 3 0 0 1 6 0V5h.4c.6 0 1 .4 1 1v4.6c0 .6-.4 1-1 1H1.6c-.6 0-1-.4-1-1V6c0-.6.4-1 1-1H2zm1.3 0h3.4V3.6a1.7 1.7 0 0 0-3.4 0V5z" />
  </svg>
)

function Browser({ sc, screen, view, lang, theme, progress, onProgress, label }: { sc: Showcase; screen: Screen; view: View; lang: Lang; theme: Theme; progress: number; onProgress: (p: number) => void; label: string }) {
  const shot = pick(view, lang, theme)
  const path = screen.path && lang === 'ar' && sc.slug === 'mazaj' ? screen.path.replace('/en', '/ar') : screen.path
  return (
    <div className="sc-browser">
      <div className="sc-bar" aria-hidden>
        <span className="sc-dots"><i /><i /><i /></span>
        <span className="sc-url">{LOCK}{sc.domain}<span className="text-muted">{path && path !== '/' ? path : ''}</span></span>
      </div>
      {view.kind === 'scrub' ? (
        <Scrub frames={view.frames} progress={progress} onProgress={onProgress} label={label} ratio="16 / 10" />
      ) : shot ? (
        <ScrollShot shot={shot} label={label} live={sc.live?.href} domain={sc.domain} />
      ) : null}
    </div>
  )
}

function StatusBar({ src }: { src?: string }) {
  const m = src ? media[src] : undefined
  return (
    <div className="sc-status" style={{ background: m?.tint ?? 'var(--frame)', color: m ? (m.dark ? '#fff' : '#111') : 'var(--text)' }} aria-hidden>
      <b>9:41</b>
      <svg viewBox="0 0 64 12"><g fill="currentColor"><rect x="0" y="7.5" width="3" height="4.5" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2.5" width="3" height="9.5" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /><rect x="40" y="1" width="21" height="10" rx="3" fill="none" stroke="currentColor" strokeOpacity=".45" /><rect x="42" y="3" width="15" height="6" rx="1.6" /></g></svg>
    </div>
  )
}

function Phone({ domain, live, view, lang, theme, progress, onProgress, label, single = false }: { domain: string; live?: string; view: View; lang: Lang; theme: Theme; progress: number; onProgress: (p: number) => void; label: string; single?: boolean }) {
  const shot = pick(view, lang, theme)
  const frameSrc = view.kind === 'scrub' ? view.frames[Math.round(progress * (view.frames.length - 1))] : shot?.src
  return (
    <div className={`sc-phone${single ? ' sc-phone--single' : ''}`}>
      <div className="sc-screen">
        <StatusBar src={frameSrc} />
        {view.kind === 'scrub' ? (
          <Scrub frames={view.frames} progress={progress} onProgress={onProgress} label={label} ratio="390 / 844" />
        ) : shot ? (
          <ScrollShot shot={shot} label={label} live={live} domain={domain} />
        ) : null}
        <div className="sc-safari" aria-hidden><span>{LOCK}{domain}</span><i /></div>
      </div>
      <span className="sc-island" aria-hidden />
    </div>
  )
}

/** A full-page capture inside a fixed-height window. Scrolls with the wheel, touch or keyboard. */
function ScrollShot({ shot, label, live, domain }: { shot: Shot; label: string; live?: string; domain: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  const [touched, setTouched] = useState(false)
  const m = media[shot.src]

  useEffect(() => {
    ref.current?.scrollTo({ top: 0 })
    setP(0)
  }, [shot.src])

  const onScroll = () => {
    const el = ref.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    setP(max > 0 ? el.scrollTop / max : 0)
    if (!touched && el.scrollTop > 8) setTouched(true)
  }

  return (
    <div className="sc-view">
      <div ref={ref} className="sc-scroll" tabIndex={0} onScroll={onScroll} aria-label={`${label}. Scroll to see the whole page.`}>
        <motion.img
          key={shot.src}
          src={shot.src}
          width={m?.w}
          height={m?.h}
          alt={label}
          decoding="async"
          draggable={false}
          initial={{ opacity: 0, filter: 'blur(6px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}
        />
        {m?.capped && (
          <div className="sc-more">
            {live ? (
              <a href={live} target="_blank" rel="noopener noreferrer" className="link">The page continues on {domain} ↗</a>
            ) : (
              <span>The page continues on {domain}</span>
            )}
          </div>
        )}
      </div>
      <span className="sc-rail" aria-hidden><span style={{ transform: `translateY(${p * 100 * 4}%)` }} /></span>
      {!touched && <span className="sc-hint" aria-hidden>Scroll</span>}
    </div>
  )
}

/** A scroll-driven page captured frame by frame. Drag across it, or use the slider, to scroll. */
function Scrub({ frames, progress, onProgress, label, ratio }: { frames: string[]; progress: number; onProgress: (p: number) => void; label: string; ratio: string }) {
  const i = Math.round(progress * (frames.length - 1))
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; p: number } | null>(null)
  const [touched, setTouched] = useState(false)

  // Load every frame once the viewer is on screen, so scrubbing never waits.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      frames.forEach((f, k) => window.setTimeout(() => preload(f), k * 40))
      io.disconnect()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [frames])

  const onDown = (e: ReactPointerEvent) => {
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, p: progress }
    setTouched(true)
  }
  const onMove = (e: ReactPointerEvent) => {
    const d = drag.current
    const el = ref.current
    if (!d || !el) return
    const r = el.getBoundingClientRect()
    // Dragging up or left moves forward, like scrolling the page.
    const delta = (d.x - e.clientX) / r.width + (d.y - e.clientY) / r.height
    onProgress(Math.min(1, Math.max(0, d.p + delta)))
  }
  const onUp = () => { drag.current = null }

  return (
    <div ref={ref} className="sc-scrub" style={{ aspectRatio: ratio }} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} role="img" aria-label={`${label}, frame ${i + 1} of ${frames.length}`}>
      <img src={frames[i]} alt="" draggable={false} decoding="sync" />
      {!touched && <span className="sc-hint" aria-hidden>Drag to scroll</span>}
    </div>
  )
}

function ScrubBar({ progress, onChange, count }: { progress: number; onChange: (p: number) => void; count: number }) {
  const [playing, setPlaying] = useState(false)
  const raf = useRef(0)
  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    let p = progress >= 1 ? 0 : progress
    const tick = (t: number) => {
      p = Math.min(1, p + (t - last) / 14000)
      last = t
      onChange(p)
      if (p < 1) raf.current = requestAnimationFrame(tick)
      else setPlaying(false)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
    // Starts from the progress at the moment Play is pressed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing])

  const frame = Math.round(progress * (count - 1)) + 1
  return (
    <div className="sc-scrubbar">
      <button type="button" className="sc-play press" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause' : 'Play the scroll'}>
        {playing ? (
          <svg viewBox="0 0 16 16" aria-hidden><path d="M5.5 3.5v9M10.5 3.5v9" /></svg>
        ) : (
          <svg viewBox="0 0 16 16" aria-hidden><path d="M5 3.2v9.6L12.5 8z" /></svg>
        )}
      </button>
      <input
        type="range"
        min={0}
        max={1000}
        value={Math.round(progress * 1000)}
        onChange={(e) => { setPlaying(false); onChange(Number(e.target.value) / 1000) }}
        aria-label="Scroll position"
        aria-valuetext={`Frame ${frame} of ${count}`}
        className="sc-range"
        style={{ ['--p' as string]: `${progress * 100}%` }}
      />
      <span className="w-[52px] shrink-0 text-right text-[12px] tabular-nums text-muted">{String(frame).padStart(2, '0')} / {count}</span>
    </div>
  )
}

/** A phone app: the chosen screen in the middle, its neighbours beside it on wide screens. Swipe on touch screens. */
function AppStage({ sc, index, lang, theme, wide, onPick, label }: { sc: Showcase; index: number; lang: Lang; theme: Theme; wide: boolean; onPick: (i: number) => void; label: (d: Device, shot?: Shot) => string }) {
  const n = sc.screens.length
  const slots = wide ? [-2, -1, 0, 1, 2] : [0]
  const swipe = useRef<{ x: number; y: number } | null>(null)
  return (
    <div
      className="sc-apps"
      onPointerDown={(e) => { if (e.pointerType !== 'mouse') swipe.current = { x: e.clientX, y: e.clientY } }}
      onPointerUp={(e) => {
        const s = swipe.current
        swipe.current = null
        if (!s) return
        const dx = e.clientX - s.x
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) onPick(index + (dx < 0 ? 1 : -1))
      }}
      onPointerCancel={() => { swipe.current = null }}
    >
      {slots.map((off) => {
        const i = (index + off + n) % n
        const s = sc.screens[i]
        const shot = pick(s.mobile, lang, theme)
        if (!shot) return null
        const m = media[shot.src]
        const phone = (
          <span className="sc-phone sc-phone--app">
            <span className="sc-screen">
              <StatusBar src={shot.src} />
              <motion.img
                key={shot.src}
                src={shot.src}
                width={m?.w}
                height={m?.h}
                alt={off === 0 ? label('mobile', shot) : ''}
                decoding="async"
                draggable={false}
                initial={{ opacity: 0.25, filter: 'blur(6px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.3 }}
              />
            </span>
            <span className="sc-island" />
          </span>
        )
        return off === 0 ? (
          <div key={off} className="sc-app" data-off={off}>{phone}</div>
        ) : (
          <button key={off} type="button" className="sc-app" data-off={off} onClick={() => onPick(i)} aria-label={`Show ${s.label}`}>
            {phone}
            <span className="sc-app-label" aria-hidden>{s.label}</span>
          </button>
        )
      })}
    </div>
  )
}
