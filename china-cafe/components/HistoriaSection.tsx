'use client'

import { useEffect, useRef } from 'react'

const timelineEvents = [
  {
    year: '1959',
    title: 'El Nacimiento de un Ícono',
    text: 'China Cafe abre sus puertas en Grand Central Market, en el corazón del Downtown de Los Ángeles. Desde el primer día, el local opera con un contador de 22 asientos y los mismos letreros de neón que todavía hoy flotan sobre la barra — una imagen que se convirtió en parte del alma del mercado.',
    side: 'left',
  },
  {
    year: '1960s–1980s',
    title: 'Décadas de Autenticidad',
    text: 'Mientras la ciudad crece y cambia a su alrededor, China Cafe mantiene su identidad intacta. El menú de clásicos chino-americanos — chow mein, chop suey, egg foo yeung, wonton soup y fried rice — permanece esencialmente igual. Los vecinos del barrio, los empleados del Ayuntamiento y los visitantes del mercado se convierten en fieles habituales.',
    side: 'right',
  },
  {
    year: '1990s–2000s',
    title: 'Una Comunidad Fiel',
    text: 'China Cafe construye una base de seguidores leales entre empleados del LAPD, del Ayuntamiento de Los Ángeles y del LA Times, todos ubicados a pocas cuadras. El local, económico, rápido y sin pretensiones, se convierte en el almuerzo de referencia del Downtown para generaciones de trabajadores.',
    side: 'left',
  },
  {
    year: 'Hoy',
    title: 'La Familia Cheung Continúa el Legado',
    text: 'Administrado actualmente por Susie y Rinco Cheung, China Cafe mantiene viva la misma esencia que lo hizo querido hace más de seis décadas. Los mismos neones, el mismo mostrador, el mismo menú de favoritos chino-americanos. Un legado reconocido entre los vendedores históricos de Grand Central Market.',
    side: 'right',
  },
]

function useScrollReveal() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    els?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return sectionRef
}

export default function HistoriaSection() {
  const sectionRef = useScrollReveal()

  return (
    <section
      id="historia"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-ink overflow-hidden"
      aria-labelledby="historia-title"
    >
      {/* Pattern background */}
      <div className="absolute inset-0 bg-pattern opacity-30 pointer-events-none" />

      {/* Crimson side accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-crimson/50 to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-crimson/50 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">

        {/* Section header */}
        <div className="text-center mb-20 reveal">
          <div className="section-ornament">
            <span style={{ fontFamily: "'Cinzel', serif" }} className="text-gold text-[11px] tracking-[0.4em] uppercase">
              ◆ Nuestra Historia ◆
            </span>
          </div>
          <h2
            id="historia-title"
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mt-3 mb-6"
          >
            Seis Décadas de{' '}
            <em className="italic text-gold not-italic" style={{ fontStyle: 'italic' }}>
              Tradición
            </em>
          </h2>
          <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Desde 1959, China Cafe ha servido los mismos sabores auténticos en el corazón de
            Los Ángeles, convirtiéndose en uno de los vendedores más queridos y reconocidos
            de Grand Central Market.
          </p>
        </div>

        {/* Photo strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20 reveal">
          {[
            {
              src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/9f/b8/8f/china-cafe.jpg',
              alt: 'Interior de China Cafe con su icónico contador y letreros de neón',
              caption: 'El contador clásico de 22 asientos',
            },
            {
              src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/ae/ab/96/china-cafe.jpg',
              alt: 'Exterior de China Cafe en Grand Central Market',
              caption: 'Fachada en Grand Central Market',
            },
            {
              src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/7d/74/e4/china-cafe-on-february.jpg',
              alt: 'China Cafe en febrero de 2024',
              caption: 'Un ícono vigente en el mercado',
            },
          ].map((photo, i) => (
            <figure key={i} className={`group cursor-default reveal delay-${i + 1}`}>
              <div className="relative overflow-hidden ornamental-border aspect-[4/3]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/0 transition-colors duration-500" />
              </div>
              <figcaption
                style={{ fontFamily: "'Cinzel', serif" }}
                className="text-center text-gold/60 text-[10px] tracking-[0.2em] uppercase mt-3"
              >
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Gold divider */}
        <div className="lattice-divider mb-20 reveal" />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div className="hidden md:block timeline-line" />

          <div className="space-y-0">
            {timelineEvents.map((event, i) => (
              <div
                key={event.year}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-0 md:gap-8 mb-16 ${
                  event.side === 'right' ? 'md:flex-row-reverse' : ''
                } ${event.side === 'left' ? 'reveal-left' : 'reveal-right'} delay-${i + 1}`}
              >
                {/* Content card */}
                <div className="flex-1 md:max-w-[calc(50%-2rem)]">
                  <div className="ornamental-border bg-ink-light/50 p-6 lg:p-8 group hover:bg-ink-light/80 transition-colors duration-300">
                    <div
                      style={{ fontFamily: "'Cinzel', serif" }}
                      className="text-crimson text-sm tracking-[0.3em] uppercase mb-2"
                    >
                      {event.year}
                    </div>
                    <h3
                      style={{ fontFamily: "'Playfair Display', serif" }}
                      className="text-xl lg:text-2xl font-bold text-cream mb-3"
                    >
                      {event.title}
                    </h3>
                    <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/70 leading-relaxed text-sm lg:text-base">
                      {event.text}
                    </p>
                  </div>
                </div>

                {/* Center dot (desktop) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 flex-col items-center z-10">
                  <div className="w-4 h-4 rounded-full bg-crimson border-2 border-gold shadow-crimson" />
                </div>

                {/* Spacer (desktop) */}
                <div className="flex-1 md:max-w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>

        {/* Quote highlight */}
        <div className="relative mt-16 reveal">
          <div className="ornamental-border bg-gradient-to-br from-crimson/20 to-ink/80 p-10 lg:p-16 text-center">
            <span
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-gold/30 text-8xl leading-none block -mb-6"
            >
              "
            </span>
            <blockquote
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-xl sm:text-2xl lg:text-3xl text-cream/90 italic leading-relaxed max-w-3xl mx-auto"
            >
              El mismo menú y los mismos letreros de neón que han flotado sobre el
              mostrador de 22 asientos desde que abrió.
            </blockquote>
            <cite
              style={{ fontFamily: "'Cinzel', serif" }}
              className="block text-gold/60 text-xs tracking-[0.3em] uppercase mt-6 not-italic"
            >
              — Grand Central Market
            </cite>
          </div>
        </div>

      </div>
    </section>
  )
}
