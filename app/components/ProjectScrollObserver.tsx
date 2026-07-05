'use client'

import { useEffect } from 'react'

export function ProjectScrollObserver() {
  useEffect(() => {
    const handleScroll = () => {
      // Trigger once content below the cover starts entering the viewport from the bottom.
      // Body padding-top is ~48px; content starts just past that + 100dvh cover.
      // scrollY > 80 means ~30px of content is visibly entering.
      const unlocked = window.scrollY > 80
      document.documentElement.classList.toggle('project-unlocked', unlocked)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.documentElement.classList.remove('project-unlocked')
    }
  }, [])

  return null
}
