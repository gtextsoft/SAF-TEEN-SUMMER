import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Restores sane scroll behaviour across route changes: jump to the top on a new
 * page, but honour `/#section` links by scrolling to the target once it exists.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Wait for the new route's DOM before looking for the anchor.
      const id = hash.slice(1)
      const raf = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
      return () => cancelAnimationFrame(raf)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
