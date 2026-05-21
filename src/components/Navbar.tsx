import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { ContactDialog } from './ContactDialog'

const navItems = [
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Experience', to: 'experience' },
  { label: 'Contact', to: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, ease: 'easeOut' }}
      className={`glass-nav sticky top-0 z-50 transition-shadow duration-500 ${
        scrolled ? 'shadow-soft' : ''
      }`}
    >
      <div className="section-padding flex h-[60px] items-center justify-between">
        {/* Logo */}
        <Link
          to="hero"
          smooth
          duration={500}
          className="cursor-pointer flex items-center gap-2"
        >
          <span className="text-lg font-semibold tracking-tight text-ink">
            Arju
          </span>
          <span className="text-ink/25">·</span>
          <span className="text-[13px] text-ink/40 font-medium">Portfolio</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              spy
              smooth
              offset={-80}
              duration={500}
              className="nav-link cursor-pointer"
              activeClass="active"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <ContactDialog>
          <button className="hidden lg:inline-flex items-center rounded-full bg-ink text-white text-[13px] font-medium px-5 py-2 transition-all hover:bg-ink/85 hover:shadow-lift active:scale-[0.97]">
            Get in Touch
          </button>
        </ContactDialog>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-ink/50 hover:text-ink transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-line/40"
          >
            <div className="section-padding py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  spy
                  smooth
                  offset={-80}
                  duration={500}
                  className="block py-2.5 text-[14px] text-ink/50 hover:text-ink transition-colors cursor-pointer"
                  activeClass="!text-ink"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
