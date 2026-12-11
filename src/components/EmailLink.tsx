import { useState } from 'react'
import { emailAddress, emailShown } from '../content/site'

/**
 * Shows the address as "name (at) domain". The real mailto link is only added when someone points
 * at it, focuses it or taps it, so it never sits in the page for bots to collect.
 */
export function EmailLink({ className }: { className?: string }) {
  const [href, setHref] = useState<string>()
  const reveal = () => setHref(`mailto:${emailAddress()}`)
  return (
    <a
      className={className}
      href={href ?? '#email'}
      onPointerEnter={reveal}
      onFocus={reveal}
      onClick={(e) => {
        if (href) return
        e.preventDefault()
        window.location.href = `mailto:${emailAddress()}`
      }}
    >
      {emailShown}
    </a>
  )
}
