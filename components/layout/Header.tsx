'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'A Advogada', href: '/a-advogada' },
  { label: 'Atuação', href: '/atuacao' },
  { label: 'Trajetória Acadêmica', href: '/trajetoria-academica' },
  { label: 'Publicações', href: '/publicacoes' },
  { label: 'Contato', href: '/contato' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 40)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isHome = pathname === '/'

  return (
    <header
      role="banner"
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled || !isHome
          ? 'bg-white/95 dark:bg-grafite/95 backdrop-blur-md shadow-sm border-b border-[var(--border-color)]'
          : 'bg-transparent'
      )}
    >
      <div className="container-site">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo / Identidade */}
          <Link
            href="/"
            aria-label="Dra. Advogada Responsável — Página inicial"
            className="flex flex-col focus-ring"
          >
            <span
              className={cn(
                'font-heading text-xl font-semibold tracking-wide transition-colors duration-300',
                isScrolled || !isHome
                  ? 'text-vinho dark:text-offwhite'
                  : 'text-offwhite'
              )}
            >
              Advogada Responsável
            </span>
            <span
              className={cn(
                'font-body text-[10px] tracking-[0.25em] uppercase transition-colors duration-300',
                isScrolled || !isHome
                  ? 'text-dourado'
                  : 'text-dourado/90'
              )}
            >
              Advocacia Criminal
            </span>
          </Link>

          {/* Nav Desktop */}
          <nav aria-label="Menu principal" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={cn(
                  'font-body text-sm tracking-wide transition-all duration-200 relative group focus-ring',
                  'after:absolute after:bottom-0 after:left-0 after:h-px after:bg-dourado',
                  'after:transition-all after:duration-300 after:ease-elegant',
                  pathname === link.href
                    ? 'after:w-full text-dourado'
                    : 'after:w-0 group-hover:after:w-full',
                  isScrolled || !isHome
                    ? 'text-grafite dark:text-offwhite/90 hover:text-vinho dark:hover:text-dourado'
                    : 'text-offwhite/90 hover:text-white'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle isLight={isScrolled || !isHome} />

            <Link
              href="/contato"
              className={cn(
                'hidden lg:inline-flex items-center px-6 py-2.5 text-xs font-medium tracking-[0.12em] uppercase',
                'border transition-all duration-300 focus-ring',
                isScrolled || !isHome
                  ? 'border-vinho text-vinho hover:bg-vinho hover:text-white dark:border-dourado dark:text-dourado dark:hover:bg-dourado dark:hover:text-grafite'
                  : 'border-white/70 text-white hover:bg-white hover:text-vinho'
              )}
            >
              Agendar Consulta
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              className={cn(
                'lg:hidden p-2 transition-colors focus-ring',
                isScrolled || !isHome
                  ? 'text-grafite dark:text-offwhite'
                  : 'text-white'
              )}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:hidden bg-white dark:bg-grafite border-t border-[var(--border-color)]"
          >
            <nav aria-label="Menu mobile" className="container-site py-8 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className={cn(
                      'block py-3 px-2 font-body text-base border-b border-[var(--border-color)] last:border-0',
                      'transition-colors focus-ring',
                      pathname === link.href
                        ? 'text-vinho dark:text-dourado font-medium'
                        : 'text-grafite dark:text-offwhite/90 hover:text-vinho dark:hover:text-dourado'
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4"
              >
                <Link
                  href="/contato"
                  className="btn-primary w-full justify-center"
                >
                  Agendar Consulta
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

