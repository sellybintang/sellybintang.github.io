import { useEffect, useState } from 'react'

/**
 * Adds `is-visible` to every `.reveal` element once it scrolls into view.
 * Runs a single observer for the whole page and re-scans when `deps` change.
 */
export function useReveal(deps = []) {
  useEffect(() => {
    // A hidden tab at load (opened in the background, prerendered, captured by a
    // screenshot tool) never fires the observer, so show everything at once.
    if (document.visibilityState === 'hidden') {
      document.documentElement.classList.add('reveal-off')
      return
    }

    const nodes = document.querySelectorAll('.reveal:not(.is-visible)')
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )

    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/**
 * Theme toggle. Follows the system setting until the visitor picks a theme;
 * only an explicit choice is saved to localStorage.
 */
export function useTheme() {
  const [dark, setDark] = useState(
    () => document.documentElement.classList.contains('dark'),
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => {
      try {
        if (localStorage.getItem('theme')) return
      } catch (err) {
        /* storage blocked — keep following the system */
      }
      setDark(e.matches)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch (e) {
      /* private mode — the choice lasts for this visit only */
    }
  }

  return [dark, toggle]
}

/** Returns the id of the section currently under the header. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const onScroll = () => {
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])

  return active
}
