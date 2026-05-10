'use client'

import { useEffect, useRef } from 'react'

const contactDetails = [
  {
    icon: '📍',
    label: 'Dirección',
    value: '317 S Broadway, Grand Central Market',
    sub: 'Los Angeles, CA 90013',
    link: 'https://www.google.com/maps/place/Grand+Central+Market/@34.050872,-118.2516301,17z',
    linkLabel: 'Ver en Google Maps →',
  },
  {
    icon: '☎',
    label: 'Teléfono',
    value: '(213) 628-8481',
    sub: null,
    link: 'tel:+12136288481',
    linkLabel: 'Llamar ahora →',
  },
  {
    icon: '⏰',
    label: 'Horario de Atención',
    value: 'Lunes – Sábado: 9:00 AM – 7:15 PM',
    sub: 'Domingos: 9:00 AM – 5:30 PM',
    link: null,
    linkLabel: null,
  },
  {
    icon: '💵',
    label: 'Método de Pago',
    value: 'Solo Efectivo',
    sub: 'No se aceptan tarjetas de crédito',
    link: null,
    linkLabel: null,
  },
]

export default function ContactMapSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-ink overflow-hidden"
      aria-labelledby="contacto-title"
    >
      <div className="absolute inset-0 bg-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-ornament">
            <span style={{ fontFamily: "'Cinzel', serif" }} className="text-gold text-[11px] tracking-[0.4em] uppercase">
              ◆ Ubicación y Contacto ◆
            </span>
          </div>
          <h2
            id="contacto-title"
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mt-3 mb-5"
          >
            Encuéntranos en{' '}
            <em style={{ fontStyle: 'italic' }} className="text-gold">Downtown LA</em>
          </h2>
          <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/70 max-w-xl mx-auto text-lg">
            Estamos en el corazón de Los Ángeles, dentro del histórico Grand Central Market,
            cerca del Ayuntamiento, LAPD y LA Times.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">

          {/* Contact cards — left column */}
          <div className="lg:col-span-2 space-y-4 reveal-left">
            {contactDetails.map((item, i) => (
              <article
                key={i}
                className="ornamental-border bg-ink-light/60 p-5 hover:bg-ink-light/80 transition-colors duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="text-2xl mt-0.5 flex-shrink-0" aria-hidden>{item.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p
                      style={{ fontFamily: "'Cinzel', serif" }}
                      className="text-gold/70 text-[10px] tracking-[0.3em] uppercase mb-1"
                    >
                      {item.label}
                    </p>
                    <p
                      style={{ fontFamily: "'Lora', serif" }}
                      className="text-cream text-sm font-medium leading-relaxed"
                    >
                      {item.value}
                    </p>
                    {item.sub && (
                      <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/50 text-sm">
                        {item.sub}
                      </p>
                    )}
                    {item.link && (
                      <a
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : undefined}
                        rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        style={{ fontFamily: "'Cinzel', serif" }}
                        className="inline-block text-gold/60 text-[10px] tracking-[0.2em] uppercase mt-2 hover:text-gold transition-colors duration-300 group-hover:underline"
                      >
                        {item.linkLabel}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}

            {/* Grand Central Market note */}
            <div className="ornamental-border bg-crimson/10 border-crimson/20 p-5">
              <p
                style={{ fontFamily: "'Cinzel', serif" }}
                className="text-gold/80 text-[10px] tracking-[0.25em] uppercase mb-2 flex items-center gap-2"
              >
                <span aria-hidden>🏛</span> Grand Central Market
              </p>
              <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/65 text-sm leading-relaxed">
                Vendedor histórico de Grand Central Market desde 1959. El mercado está ubicado
                entre Broadway y Hill St., a pasos del Angels Flight Railway y el Bradbury Building.
              </p>
            </div>

            {/* Social note */}
            <div className="pt-2">
              <p style={{ fontFamily: "'Cinzel', serif" }} className="text-cream/30 text-[10px] tracking-[0.25em] uppercase mb-3">
                Síguenos en el mercado
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/grandcentralmarketla/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-gold/20 text-gold/50 hover:text-gold hover:border-gold/50 transition-all duration-300 text-xs"
                  style={{ fontFamily: "'Cinzel', serif" }}
                  aria-label="Instagram de Grand Central Market"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/GrandCentralMarket/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-gold/20 text-gold/50 hover:text-gold hover:border-gold/50 transition-all duration-300 text-xs"
                  style={{ fontFamily: "'Cinzel', serif" }}
                  aria-label="Facebook de Grand Central Market"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Map — right column */}
          <div className="lg:col-span-3 reveal-right">
            <div className="ornamental-border overflow-hidden h-full min-h-[400px] lg:min-h-[520px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.9087891!2d-118.2514801!3d34.0508722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c64b8e4372e7%3A0x489d4efdeb06d3d8!2sGrand%20Central%20Market!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                className="w-full h-full min-h-[400px] lg:min-h-[520px] grayscale-[30%] contrast-[1.1]"
                style={{ border: 0, filter: 'grayscale(20%) sepia(15%) brightness(0.95)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa: China Cafe en Grand Central Market, 317 S Broadway, Los Angeles"
                aria-label="Mapa de Google mostrando la ubicación de China Cafe en Grand Central Market"
              />
            </div>

            {/* Address bar below map */}
            <div className="flex items-center gap-4 mt-4 p-4 bg-ink-light/50 border border-gold/15">
              <span className="text-gold text-xl" aria-hidden>📌</span>
              <div className="flex-1">
                <p style={{ fontFamily: "'Cinzel', serif" }} className="text-cream text-xs tracking-[0.2em] uppercase">
                  317 S Broadway, Grand Central Market
                </p>
                <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/50 text-xs mt-0.5">
                  Los Angeles, CA 90013 · Downtown
                </p>
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Grand+Central+Market+Los+Angeles"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-[10px] py-2 px-4 whitespace-nowrap"
              >
                Cómo Llegar →
              </a>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  )
}
