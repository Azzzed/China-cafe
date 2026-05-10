'use client'

import { useState, useEffect } from 'react'

const WA_NUMBER = '12136288481'
const WA_MESSAGE = encodeURIComponent(
  'Hola, China Cafe 👋 Me gustaría hacer una consulta sobre el menú / horarios / reservaciones.'
)
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`

export default function WhatsAppButton() {
  const [visible, setVisible]   = useState(false)
  const [tooltip, setTooltip]   = useState(false)
  const [pulse,   setPulse]     = useState(true)

  // Show after scrolling 300px
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    // Also show on load after 2s
    const t = setTimeout(() => setVisible(true), 2000)
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(t) }
  }, [])

  // Stop pulse after 6 seconds
  useEffect(() => {
    const t = setTimeout(() => setPulse(false), 6000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
      }`}
    >
      {/* Tooltip bubble */}
      {tooltip && (
        <div className="relative mr-1 animate-fade-up">
          <div className="bg-ink-light border border-gold/25 px-4 py-3 shadow-gold max-w-[220px]">
            <p style={{ fontFamily: "'Cinzel', serif" }}
              className="text-gold text-[10px] tracking-[0.2em] uppercase mb-1">
              China Cafe
            </p>
            <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/80 text-xs leading-relaxed">
              ¡Hola! ¿Tienes alguna pregunta sobre el menú, horarios o reservaciones?
            </p>
            <p style={{ fontFamily: "'Lora', serif" }} className="text-green-400 text-[10px] mt-1.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
              En línea ahora
            </p>
          </div>
          {/* Arrow pointing to button */}
          <div className="absolute -bottom-2 right-5 w-0 h-0
            border-l-[8px] border-l-transparent
            border-r-[8px] border-r-transparent
            border-t-[8px] border-t-gold/25" />
          <div className="absolute -bottom-[7px] right-[21px] w-0 h-0
            border-l-[7px] border-l-transparent
            border-r-[7px] border-r-transparent
            border-t-[7px] border-t-ink-light" />
        </div>
      )}

      {/* Main WhatsApp button */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setTooltip(true)}
        onMouseLeave={() => setTooltip(false)}
        onFocus={() => setTooltip(true)}
        onBlur={() => setTooltip(false)}
        aria-label="Contactar China Cafe por WhatsApp"
        className="group relative w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_24px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_32px_rgba(37,211,102,0.6)] transition-all duration-300 hover:scale-110 active:scale-95"
        style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
      >
        {/* Pulse rings */}
        {pulse && (
          <>
            <span className="absolute inset-0 rounded-full bg-green-400/30 animate-ping" />
            <span className="absolute inset-[-6px] rounded-full border border-green-400/20 animate-ping" style={{ animationDelay: '0.3s' }} />
          </>
        )}

        {/* WhatsApp SVG icon */}
        <svg
          className="w-7 h-7 text-white relative z-10"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* Label below button (desktop only) */}
      <span
        style={{ fontFamily: "'Cinzel', serif" }}
        className="hidden sm:block text-[9px] tracking-[0.25em] text-green-400/70 uppercase mr-1 text-right"
      >
        WhatsApp
      </span>
    </div>
  )
}
