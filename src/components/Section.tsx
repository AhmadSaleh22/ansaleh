import type { ReactNode } from 'react'

export function Section({ id, title, children, tight = false, action }: { id: string; title: string; children: ReactNode; tight?: boolean; action?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${tight ? 'mt-14' : 'mt-24'} scroll-mt-16`}>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 id={`${id}-title`} className="text-muted">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}
