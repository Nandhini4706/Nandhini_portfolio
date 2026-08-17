import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, FileDown } from 'lucide-react'
import { navLinks, profile } from '../data/profile'
import ThemeToggle from './ThemeToggle'

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleLinkClick = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-navy-950/85 backdrop-blur-md border-b border-navy-100 dark:border-navy-800'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="section-shell flex items-center justify-between h-16">
        <a
          href="#home"
          className="font-display font-bold text-lg tracking-tight text-navy-900 dark:text-white"
        >
          Nandhini M
        </a>

        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-navy-600 dark:text-navy-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <a
            href={profile.resumePath}
            download
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 dark:bg-accent-500 text-white px-4 py-2 text-sm font-medium hover:bg-navy-800 dark:hover:bg-accent-600 transition-colors"
          >
            <FileDown className="h-4 w-4" strokeWidth={2} />
            Resume
          </a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 dark:border-navy-700 text-navy-700 dark:text-navy-200"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white dark:bg-navy-950 border-b border-navy-100 dark:border-navy-800"
          >
            <ul className="section-shell flex flex-col py-4 gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block py-2.5 text-navy-700 dark:text-navy-200 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={profile.resumePath}
                  download
                  onClick={handleLinkClick}
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 dark:bg-accent-500 text-white px-4 py-2 text-sm font-medium"
                >
                  <FileDown className="h-4 w-4" strokeWidth={2} />
                  Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
