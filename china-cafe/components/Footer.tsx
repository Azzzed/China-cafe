export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#historia', label: 'Historia' },
    { href: '#menu', label: 'Menú' },
    { href: '#resenas', label: 'Reseñas' },
    { href: '#reservaciones', label: 'Reservaciones' },
    { href: '#contacto', label: 'Contacto' },
  ]

  const infoLinks = [
    {
      href: 'https://grandcentralmarket.com/vendor/china-cafe/',
      label: 'Grand Central Market',
      external: true,
    },
    {
      href: 'https://www.tripadvisor.com/Restaurant_Review-g32655-d4461415',
      label: 'TripAdvisor',
      external: true,
    },
    {
      href: 'https://www.google.com/maps/place/Grand+Central+Market',
      label: 'Google Maps',
      external: true,
    },
  ]

  return (
    <footer
      className="relative bg-ink-light border-t border-gold/15 overflow-hidden"
      role="contentinfo"
    >
      {/* Pattern overlay */}
      <div className="absolute inset-0 bg-pattern opacity-15 pointer-events-none" />

      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">

          {/* Brand column */}
          <div>
            <a href="#inicio" className="block mb-5">
              <span
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="block text-gold text-3xl font-bold tracking-[0.15em]"
              >
                CHINA
              </span>
              <span
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="block text-cream text-3xl font-bold tracking-[0.3em] -mt-1"
              >
                CAFÉ
              </span>
              <span
                style={{ fontFamily: "'Cinzel', serif" }}
                className="block text-gold/50 text-[10px] tracking-[0.4em] uppercase mt-2"
              >
                Grand Central Market · 1959
              </span>
            </a>
            <p
              style={{ fontFamily: "'Lora', serif" }}
              className="text-cream/50 text-sm leading-relaxed mb-6 max-w-xs"
            >
              Un legado culinario de más de seis décadas en el corazón de
              Los Ángeles. Los mismos sabores, el mismo neón, la misma pasión
              desde 1959.
            </p>

            {/* Star rating badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-gold/20 bg-gold/5">
              <span className="text-gold text-sm">★★★★</span>
              <span style={{ fontFamily: "'Cinzel', serif" }} className="text-gold/60 text-[10px] tracking-[0.2em] uppercase">
                4.0 · TripAdvisor
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3
              style={{ fontFamily: "'Cinzel', serif" }}
              className="text-gold text-[11px] tracking-[0.35em] uppercase mb-6 flex items-center gap-2"
            >
              <span className="text-gold/40">◆</span>
              Navegación
            </h3>
            <nav aria-label="Navegación del pie de página">
              <ul className="space-y-2.5">
                {quickLinks.map(link => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      style={{ fontFamily: "'Lora', serif" }}
                      className="text-cream/50 text-sm hover:text-gold transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-3 h-px bg-gold/30 group-hover:w-5 group-hover:bg-gold transition-all duration-300" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Info & hours */}
          <div>
            <h3
              style={{ fontFamily: "'Cinzel', serif" }}
              className="text-gold text-[11px] tracking-[0.35em] uppercase mb-6 flex items-center gap-2"
            >
              <span className="text-gold/40">◆</span>
              Información
            </h3>

            <div className="space-y-4 mb-6">
              <div>
                <p style={{ fontFamily: "'Cinzel', serif" }} className="text-gold/60 text-[10px] tracking-[0.25em] uppercase mb-1">
                  Horario
                </p>
                <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/60 text-sm">
                  Lun – Sáb: 9:00 AM – 7:15 PM
                </p>
                <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/60 text-sm">
                  Dom: 9:00 AM – 5:30 PM
                </p>
              </div>

              <div>
                <p style={{ fontFamily: "'Cinzel', serif" }} className="text-gold/60 text-[10px] tracking-[0.25em] uppercase mb-1">
                  Teléfono
                </p>
                <a
                  href="tel:+12136288481"
                  style={{ fontFamily: "'Lora', serif" }}
                  className="text-cream/60 text-sm hover:text-gold transition-colors duration-300"
                >
                  (213) 628-8481
                </a>
              </div>

              <div>
                <p style={{ fontFamily: "'Cinzel', serif" }} className="text-gold/60 text-[10px] tracking-[0.25em] uppercase mb-1">
                  Dirección
                </p>
                <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/60 text-sm">
                  317 S Broadway, Grand Central Market
                  <br />
                  Los Angeles, CA 90013
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {infoLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  style={{ fontFamily: "'Cinzel', serif" }}
                  className="flex items-center gap-2 text-[10px] tracking-[0.15em] text-gold/40 hover:text-gold/70 transition-colors duration-300 uppercase"
                >
                  <span className="text-[8px]">↗</span>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-gold/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            style={{ fontFamily: "'Cinzel', serif" }}
            className="text-cream/25 text-[10px] tracking-[0.2em] uppercase"
          >
            © {currentYear} China Cafe · Grand Central Market · Los Angeles, CA
          </p>

          <div className="flex items-center gap-4">
            <span
              style={{ fontFamily: "'Cinzel', serif" }}
              className="text-cream/20 text-[10px] tracking-[0.2em] uppercase"
            >
              Administrado por Susie & Rinco Cheung
            </span>
          </div>
        </div>

      </div>

      {/* Bottom decorative bar */}
      <div className="h-1 w-full bg-gradient-to-r from-crimson/60 via-gold to-crimson/60" />
    </footer>
  )
}
