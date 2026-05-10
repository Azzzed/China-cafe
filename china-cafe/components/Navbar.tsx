'use client'

import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#inicio',        label: 'Inicio' },
  { href: '#historia',      label: 'Historia' },
  { href: '#menu',          label: 'Menú' },
  { href: '#resenas',       label: 'Reseñas' },
  { href: '#reservaciones', label: 'Reservaciones' },
  { href: '#contacto',      label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [activeSection, setActive]  = useState('inicio')

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const hasBg = scrolled || menuOpen

  return (
    <>
      {/*
        ─────────────────────────────────────────────────────
        ONE single fixed wrapper that contains:
          • the topbar row
          • the mobile dropdown (height animates open/closed)
        Background + blur live HERE so they always cover
        everything rendered inside.
        ─────────────────────────────────────────────────────
      */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          hasBg
            ? 'bg-[#100805]/97 shadow-[0_2px_32px_rgba(0,0,0,0.6)]'
            : 'bg-transparent'
        }`}
        // NOTE: We purposely avoid backdrop-blur on mobile because it creates
        // a stacking context that can clip child content on iOS Safari.
        // Instead we use a near-opaque solid background for perfect legibility.
        role="navigation"
        aria-label="Navegación principal"
      >
        {/* Gold accent line at the very top */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-80" />

        {/* ── Top bar ── */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between backdrop-blur">

          {/* Logo */}
          <a
            href="#inicio"
            onClick={() => setMenuOpen(false)}
            className="group flex flex-col leading-none select-none"
            aria-label="China Cafe — Inicio"
          >
            <span style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-gold text-xl font-bold tracking-[0.15em] group-hover:text-gold-light transition-colors duration-300">
              CHINA
            </span>
            <span style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-cream text-xl font-bold tracking-[0.3em] -mt-1">
              CAFÉ
            </span>
            <span style={{ fontFamily: "'Cinzel', serif" }}
              className="text-gold/60 text-[9px] tracking-[0.35em] mt-0.5 hidden sm:block">
              GRAND CENTRAL MARKET · 1959
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                style={{ fontFamily: "'Cinzel', serif" }}
                className={`text-[11px] tracking-[0.18em] uppercase transition-all duration-300 relative group ${
                  activeSection === link.href.slice(1)
                    ? 'text-gold'
                    : 'text-cream/70 hover:text-gold'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                  activeSection === link.href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </a>
            ))}
            <a href="#reservaciones" className="btn-primary text-[11px] py-2.5 px-6">
              Reservar
            </a>
          </div>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="md:hidden flex flex-col justify-center items-center gap-[5px] w-10 h-10 p-2"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className={`block h-[1.5px] w-6 bg-gold transition-all duration-300 origin-center ${
              menuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`} />
            <span className={`block h-[1.5px] w-6 bg-gold transition-all duration-300 ${
              menuOpen ? 'opacity-0 scale-x-0' : ''
            }`} />
            <span className={`block h-[1.5px] w-6 bg-gold transition-all duration-300 origin-center ${
              menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`} />
          </button>
        </div>

        {/* ── Mobile dropdown ── lives INSIDE the same wrapper ── */}
        <div
          id="mobile-menu"
          aria-hidden={!menuOpen}
          className={`md:hidden overflow-hidden backdrop-blur transition-all duration-500 ease-in-out ${
            menuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          {/* Top separator */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

          {/* Nav links */}
          <nav aria-label="Menú móvil">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "'Cinzel', serif",
                  transitionDelay: menuOpen ? `${i * 50}ms` : '0ms',
                }}
                className={`flex items-center gap-3 px-8 py-4 text-[12px] tracking-[0.2em] uppercase border-b border-gold/10
                  transition-all duration-300
                  ${menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'}
                  ${activeSection === link.href.slice(1)
                    ? 'text-gold bg-gold/5'
                    : 'text-cream/70 hover:text-gold hover:bg-gold/5'
                  }`}
              >
                <span className={`text-[10px] transition-colors duration-300 ${
                  activeSection === link.href.slice(1) ? 'text-gold' : 'text-gold/30'
                }`}>
                  ◆
                </span>
                {link.label}
                {activeSection === link.href.slice(1) && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gold" />
                )}
              </a>
            ))}
          </nav>

          {/* CTA button */}
          <div className="px-8 py-6">
            <a
              href="#reservaciones"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full justify-center"
            >
              <span>◆</span>
              Hacer Reservación
            </a>
          </div>

          {/* Info strip */}
          <div className="px-8 pb-6 flex items-center justify-between">
            <span style={{ fontFamily: "'Cinzel', serif" }}
              className="text-gold/30 text-[9px] tracking-[0.25em] uppercase">
              (213) 628-8481
            </span>
            <span style={{ fontFamily: "'Cinzel', serif" }}
              className="text-gold/30 text-[9px] tracking-[0.25em] uppercase">
              Lun–Sáb 9AM–7:15PM
            </span>
          </div>

          {/* Bottom gold line */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
        </div>
      </div>

      {/* Full-screen overlay backdrop — tapping outside closes menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}
