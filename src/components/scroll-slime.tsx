import { useEffect, useRef } from 'react'
import { useLocale } from '../use-locale'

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
  const { t } = useLocale()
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
    let position: number | undefined
    let direction = -1
    let lastScrollAt = -Infinity
    const stop = () => element.classList.remove('is-hopping')
    const hide = () => {
      stop()
      element.classList.remove('is-visible')
    }
    const rightEdge = () => Math.max(0, document.documentElement.clientWidth - element.offsetWidth - 12)
    const hop = () => {
      const now = performance.now()
      const freshScroll = now - lastScrollAt > 180
      lastScrollAt = now
      if (!freshScroll || dismissed || reducedMotion.matches || element.classList.contains('is-hopping')) return

      const right = rightEdge()
      const left = Math.min(12, right)
      if (right === left) return
      const start = Math.max(left, Math.min(position ?? right, right))
      let room = direction < 0 ? start - left : right - start
      if (room === 0) {
        direction *= -1
        room = direction < 0 ? start - left : right - start
      }
      position = start + direction * room * (.45 + Math.random() * .5)
      element.classList.toggle('is-facing-right', direction > 0)
      direction *= -1
      element.style.setProperty('--slime-from-x', `${start}px`)
      element.style.setProperty('--slime-x', `${position}px`)
      element.classList.add('is-visible', 'is-hopping')
    }

    const resize = () => {
      if (position === undefined) return
      stop()
      position = Math.min(position, rightEdge())
      element.style.setProperty('--slime-x', `${position}px`)
    }

    const dismiss = () => {
      dismissed = true
      hide()
      try {
        window.sessionStorage.setItem(dismissalKey, '1')
      } catch {
        // Dismissal still applies for this document.
      }
    }

    const restore = (event: PageTransitionEvent) => {
      if (!event.persisted) return
      readDismissal()
      if (dismissed) hide()
    }

    const finish = (event: AnimationEvent) => {
      if (event.animationName === 'scroll-slime-cross') stop()
    }

    window.addEventListener('scroll', hop, { passive: true })
    window.addEventListener('pageshow', restore)
    window.addEventListener('resize', resize)
    element.addEventListener('animationend', finish)
    element.addEventListener('click', dismiss)
    reducedMotion.addEventListener('change', hide)
    return () => {
      window.removeEventListener('scroll', hop)
      window.removeEventListener('pageshow', restore)
      window.removeEventListener('resize', resize)
      element.removeEventListener('animationend', finish)
      element.removeEventListener('click', dismiss)
      reducedMotion.removeEventListener('change', hide)
    }
  }, [])

  return <button ref={sprite} className="scroll-slime" type="button" aria-label={t('スライムを消す', 'Dismiss slime')}>
    <span className="scroll-slime-face" aria-hidden="true" />
  </button>
}
