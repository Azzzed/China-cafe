'use client'

import { useEffect, useRef } from 'react'

export default function HeroBanner() {
  const overlayRef = useRef<HTMLDivElement>(null)

  // Subtle parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      if (overlayRef.current) {
        const y = window.scrollY * 0.35
        overlayRef.current.style.transform = `translateY(${y}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="China Cafe — Portada principal"
    >
      {/* Background image */}
      <div ref={overlayRef} className="absolute inset-0 scale-110 will-change-transform">
        <img
          src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/95/d4/28/old-school-neon.jpg"
          alt="Letreros de neón clásicos de China Cafe en Grand Central Market, Los Angeles"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Multi-layer gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/55 to-ink/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-ink/40" />

      {/* Lattice pattern overlay */}
      <div className="absolute inset-0 bg-pattern opacity-20 pointer-events-none" />

      {/* Corner ornaments */}
      <div className="absolute top-28 left-6 sm:left-10 w-16 h-16 border-t border-l border-gold/30" />
      <div className="absolute top-28 right-6 sm:right-10 w-16 h-16 border-t border-r border-gold/30" />
      <div className="absolute bottom-20 left-6 sm:left-10 w-16 h-16 border-b border-l border-gold/30" />
      <div className="absolute bottom-20 right-6 sm:right-10 w-16 h-16 border-b border-r border-gold/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow label */}
        <div
          className="hero-cta flex items-center justify-center gap-3 mb-6"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="h-px w-12 bg-gold/60" />
          <span
            style={{ fontFamily: "'Cinzel', serif" }}
            className="text-gold text-[11px] tracking-[0.4em] uppercase"
          >
            Grand Central Market · Los Angeles
          </span>
          <span className="h-px w-12 bg-gold/60" />
        </div>

        {/* Main title */}
        <h1
          style={{ fontFamily: "'Playfair Display', serif" }}
          className="hero-title text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-none mb-4 tracking-tight"
        >
          <span className="block text-cream">China</span>
          <span className="block gold-shimmer italic">Café</span>
        </h1>

        {/* Year badge */}
        <div className="hero-subtitle flex items-center justify-center gap-4 my-6">
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-gold/50" />
          <span
            style={{ fontFamily: "'Cinzel', serif" }}
            className="text-gold/80 text-sm tracking-[0.3em] border border-gold/30 px-4 py-1.5"
          >
            DESDE 1959
          </span>
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-gold/50" />
        </div>

        {/* Subtitle */}
        <p
          className="hero-subtitle max-w-2xl mx-auto text-cream/80 text-lg sm:text-xl leading-relaxed mb-10"
          style={{ fontFamily: "'Lora', serif" }}
        >
          Un legado reconocido entre los vendedores del mercado — los mismos letreros de neón,
          el mismo contador de 22 asientos, los mismos favoritos chino-americanos que han
          deleitado a Los Ángeles durante más de seis décadas.
        </p>

        {/* CTA buttons */}
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#reservaciones" className="btn-primary text-sm py-4 px-10">
            <span>◆</span>
            Reservar Ahora
          </a>
          <a href="#menu" className="btn-outline text-sm py-4 px-10">
            Ver Menú
            <span className="text-xs">→</span>
          </a>
        </div>

        {/* Quick info strip */}
        <div
          className="hero-cta mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3"
          style={{ animationDelay: '1.2s' }}
        >
          {[
            { icon: '⏰', text: 'Lun–Sáb: 9 AM – 7:15 PM' },
            { icon: '☎', text: '(213) 628-8481' },
            { icon: '📍', text: '317 S Broadway, DTLA' },
          ].map(item => (
            <span
              key={item.text}
              style={{ fontFamily: "'Cinzel', serif" }}
              className="flex items-center gap-2 text-[11px] tracking-[0.12em] text-gold/70 uppercase"
            >
              <span className="not-italic">{item.icon}</span>
              {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span style={{ fontFamily: "'Cinzel', serif" }} className="text-gold/40 text-[9px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-gold/40 to-transparent" />
      </div>
    </section>
  )
}
