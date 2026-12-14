import { useEffect, useRef } from 'react'

const dismissalKey = 'dqm:scroll-slime-dismissed'
let initialized = false
let dismissed = false

function readDismissal() {
  try {
    dismissed = window.sessionStorage.getItem(dismissalKey) === '1'
  } catch {
    // The current page still remembers the dismissal if storage is blocked.
  }
}

export function ScrollSlime() {
  const sprite = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const element = sprite.current
    if (!element) return
    if (!initialized) {
      initialized = true
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
      if (navigation?.type === 'reload') {
        try {
          window.sessionStorage.removeItem(dismissalKey)
        } catch {
          // A new document starts with dismissal cleared in memory.
        }
      } else {
        readDismissal()
      }
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const stop = () => element.classList.remove('is-hopping')
    const hop = () => {
      if (!dismissed && !reducedMotion.matches && !element.classList.contains('is-hopping')) {
        element.classList.add('is-hopping')
      }
    }

    const dismiss = () => {
      dismissed = true
      stop()
      try {
        window.sessionStorage.setItem(dismissalKey, '1')
      } catch {
        // Dismissal still applies for this document.
      }
    }

    const restore = (event: PageTransitionEvent) => {
      if (!event.persisted) return
      readDismissal()
      if (dismissed) stop()
    }

    const finish = (event: AnimationEvent) => {
      if (event.animationName === 'scroll-slime-cross') stop()
    }

    window.addEventListener('scroll', hop, { passive: true })
    window.addEventListener('pageshow', restore)
    element.addEventListener('animationend', finish)
    element.addEventListener('click', dismiss)
    reducedMotion.addEventListener('change', stop)
    return () => {
      window.removeEventListener('scroll', hop)
      window.removeEventListener('pageshow', restore)
      element.removeEventListener('animationend', finish)
      element.removeEventListener('click', dismiss)
      reducedMotion.removeEventListener('change', stop)
    }
  }, [])

  return <button ref={sprite} className="scroll-slime" type="button" aria-label="スライムを消す" />
}
