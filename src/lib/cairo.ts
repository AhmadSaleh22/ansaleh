import { useEffect, useState } from 'react'

const ZONE = 'Africa/Cairo'

/**
 * Cairo's offset from UTC at this moment, for example "UTC+2", or "UTC+3" during Egyptian summer time.
 * It is read from the Africa/Cairo time zone when the page renders, so it never goes out of date.
 */
export function cairoOffset(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: ZONE,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(now)
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)?.value)
  const local = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'))
  const utc = Math.floor(now.getTime() / 60_000) * 60_000
  const minutes = Math.round((local - utc) / 60_000)
  const h = Math.floor(Math.abs(minutes) / 60)
  const m = Math.abs(minutes) % 60
  return `UTC${minutes < 0 ? '-' : '+'}${h}${m ? `:${String(m).padStart(2, '0')}` : ''}`
}

/** The same offset, kept current while the page stays open. */
export function useCairoOffset() {
  const [offset, setOffset] = useState(() => cairoOffset())
  useEffect(() => {
    const id = window.setInterval(() => setOffset(cairoOffset()), 60_000)
    return () => window.clearInterval(id)
  }, [])
  return offset
}
