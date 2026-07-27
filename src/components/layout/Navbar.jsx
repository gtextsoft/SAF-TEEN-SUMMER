import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, org } from '@/data/program'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the drawer whenever we land on a new route.
  useEffect(() => setOpen(false), [pathname])

  // Lock body scroll behind the mobile drawer.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[var(--ease-out-expo)]',
        scrolled
          ? 'border-b border-brand-900/10 bg-white/85 backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <nav
        className="container-page flex h-20 items-center justify-between"
        aria-label="Primary"
      >
        <Link to="/" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-xl bg-brand-900 font-display text-sm font-bold text-accent-400 transition-transform duration-300 group-hover:scale-105"
          >
            SAF
          </span>
          <span className="hidden leading-tight sm:block">
            <span
              className={cn(
                'block font-display text-sm font-bold',
                scrolled ? 'text-brand-950' : 'text-brand-950',
              )}
            >
              Stephen Akintayo
            </span>
            <span className="block text-xs font-medium tracking-wide text-brand-500">
              Foundation
            </span>
          </span>
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-50 hover:text-brand-950"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Button to="/apply" size="sm">
            Apply now
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-xl text-brand-900 transition-colors hover:bg-brand-50 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-brand-900/10 bg-white lg:hidden"
          >
            <ul className="container-page flex flex-col gap-1 py-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-brand-800 transition-colors hover:bg-brand-50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-3">
                <Button to="/apply" size="lg" className="w-full">
                  Apply now
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <span className="sr-only">{org.name}</span>
    </header>
  )
}
