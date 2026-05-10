'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

const reviews = [
  {
    id: 1,
    author: 'Clive R.',
    location: 'Royal Tunbridge Wells, UK',
    rating: 4,
    date: 'Marzo 2026',
    title: 'Sabor Excelente',
    text: 'Grand Central Market es donde encontrarás China Cafe. El House Chow Mein fue espléndido, las porciones son enormes — una sola hubiera sido suficiente para los dos. Viene con varias salsas de chile y soja para mejorar los sabores, pero francamente no las necesitaba...',
    dish: 'House Chow Mein',
    source: 'TripAdvisor',
  },
  {
    id: 2,
    author: 'SgtBuffy',
    location: 'Santa Clarita, California',
    rating: 5,
    date: 'Agosto 2015',
    title: 'Económico pero Excelente',
    text: 'Este café ha sido arrendatario en Grand Central Market desde los años 50 y sigue sirviendo los platos básicos chino-americanos: chow mein, chop suey, fried rice, won ton soup... Mi preferida es la sopa seafood won ton y la pork won ton. Ambas son deliciosas y a precio razonable.',
    dish: 'Seafood Wonton Soup',
    source: 'TripAdvisor',
  },
  {
    id: 3,
    author: 'AmyFatimah',
    location: 'La Crescenta, California',
    rating: 5,
    date: '2014',
    title: 'Una Gran Sorpresa',
    text: 'Mi mamá y yo fuimos al Downtown para el desayuno. Planeábamos ir a otro lugar pero China Cafe nos llamó la atención. El lugar está ocupado y es un poco caótico, pero vale la pena la espera. La chicken wonton soup estaba caliente y deliciosa y el chicken fried rice fue fantástico.',
    dish: 'Chicken Wonton Soup & Fried Rice',
    source: 'TripAdvisor',
  },
  {
    id: 4,
    author: 'AdeWotton',
    location: 'Bristol, United Kingdom',
    rating: 4,
    date: 'Diciembre 2018',
    title: 'De Primera',
    text: 'Visitamos una noche mientras nos quedábamos en el Downtown de LA. El mercado tiene docenas de lugares para comer y este fue nuestra elección. A mi esposa y a mí nos encanta la comida china. El mejor agridulce que he probado y los mejores fideos que ha probado mi esposa. ¡Y a precios increíbles para LA!',
    dish: 'Sweet & Sour / Noodles',
    source: 'TripAdvisor',
  },
  {
    id: 5,
    author: 'Ahems',
    location: 'Meridian, Idaho',
    rating: 5,
    date: 'Febrero 2016',
    title: '¡Gran Comida!',
    text: 'Pequeño café dentro del mercado. Excelentes precios, excelente calidad de comida y un menú bastante saludable. Un lugar muy popular que sirve la comida rápidamente. Si no conoces el menú, definitivamente pregunta qué incluye cada platillo.',
    dish: 'Menú completo',
    source: 'TripAdvisor',
  },
  {
    id: 6,
    author: 'Luvinspoonful',
    location: 'Rotorua, Nueva Zelanda',
    rating: 4,
    date: 'Julio 2019',
    title: 'Grandes Porciones, Gran Comida',
    text: 'El mercado está muy, muy concurrido, así que no esperes comida rápida. Menú enorme — lo que es agonizante con un grupo grande. Todos nuestros platillos estaban ricos, generosos, llenos de sabor. ¡Los precios son extremadamente razonables para esta zona y a todos les encantó lo que habían ordenado!',
    dish: 'Variado',
    source: 'TripAdvisor',
  },
]

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Calificación: ${rating} de ${max} estrellas`}>
      {Array.from({ length: max }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-gold' : 'text-gold/20'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function ReviewCarousel() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef(0)
  const sectionRef = useRef<HTMLElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback((idx: number) => {
    setCurrent((idx + reviews.length) % reviews.length)
  }, [])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  // Auto-advance
  useEffect(() => {
    if (!isAutoPlaying) return
    intervalRef.current = setInterval(next, 6000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isAutoPlaying, next])

  const pauseAuto = () => setIsAutoPlaying(false)
  const resumeAuto = () => setIsAutoPlaying(true)

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Drag/swipe handlers
  const onDragStart = (x: number) => { dragStart.current = x; setIsDragging(false) }
  const onDragEnd = (x: number) => {
    const diff = dragStart.current - x
    if (Math.abs(diff) > 50) { diff > 0 ? next() : prev() }
    setIsDragging(false)
  }

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)

  return (
    <section
      id="resenas"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-ink-light overflow-hidden"
      aria-labelledby="resenas-title"
    >
      <div className="absolute inset-0 bg-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="section-ornament">
            <span style={{ fontFamily: "'Cinzel', serif" }} className="text-gold text-[11px] tracking-[0.4em] uppercase">
              ◆ Lo Que Dicen Los Clientes ◆
            </span>
          </div>
          <h2
            id="resenas-title"
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mt-3 mb-5"
          >
            Reseñas{' '}
            <em style={{ fontStyle: 'italic' }} className="text-gold">Reales</em>
          </h2>

          {/* Aggregate rating */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <StarRating rating={4} />
            <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-gold text-2xl font-bold">
              {avgRating}
            </span>
            <span style={{ fontFamily: "'Cinzel', serif" }} className="text-cream/40 text-xs tracking-widest uppercase">
              / 5 · TripAdvisor
            </span>
          </div>
        </div>

        {/* Carousel */}
        <div
          className="reveal relative"
          onMouseEnter={pauseAuto}
          onMouseLeave={resumeAuto}
          onMouseDown={e => onDragStart(e.clientX)}
          onMouseUp={e => onDragEnd(e.clientX)}
          onTouchStart={e => onDragStart(e.touches[0].clientX)}
          onTouchEnd={e => onDragEnd(e.changedTouches[0].clientX)}
        >
          {/* Main review card */}
          <div className="relative min-h-[340px]">
            {reviews.map((review, i) => (
              <div
                key={review.id}
                className={`absolute inset-0 transition-all duration-700 ${
                  i === current
                    ? 'opacity-100 translate-x-0 z-10'
                    : i === (current - 1 + reviews.length) % reviews.length
                    ? 'opacity-0 -translate-x-8 z-0 pointer-events-none'
                    : 'opacity-0 translate-x-8 z-0 pointer-events-none'
                }`}
                role="tabpanel"
                aria-label={`Reseña de ${review.author}`}
              >
                <div className="ornamental-border bg-ink/70 p-8 lg:p-12 h-full">
                  {/* Open quote */}
                  <div
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-crimson/40 text-7xl leading-none mb-2 -mt-4 select-none"
                    aria-hidden="true"
                  >
                    "
                  </div>

                  {/* Stars + rating */}
                  <div className="flex items-center gap-3 mb-5">
                    <StarRating rating={review.rating} />
                    <span style={{ fontFamily: "'Cinzel', serif" }} className="text-gold/60 text-xs tracking-widest">
                      {review.rating}.0 / 5
                    </span>
                    <span
                      style={{ fontFamily: "'Cinzel', serif" }}
                      className="ml-auto text-gold/40 text-[10px] tracking-[0.2em] uppercase"
                    >
                      {review.source}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-xl lg:text-2xl font-bold text-cream mb-4 italic"
                  >
                    {review.title}
                  </h3>

                  {/* Review text */}
                  <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/75 text-base lg:text-lg leading-relaxed mb-6">
                    {review.text}
                  </p>

                  {/* Author */}
                  <div className="flex items-end justify-between flex-wrap gap-3 border-t border-gold/15 pt-5">
                    <div>
                      <p style={{ fontFamily: "'Cinzel', serif" }} className="text-gold text-sm tracking-[0.15em] font-semibold">
                        {review.author}
                      </p>
                      <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/40 text-xs italic mt-0.5">
                        {review.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <p style={{ fontFamily: "'Cinzel', serif" }} className="text-cream/30 text-[10px] tracking-[0.2em] uppercase">
                        {review.date}
                      </p>
                      {review.dish && (
                        <p style={{ fontFamily: "'Lora', serif" }} className="text-gold/50 text-xs italic mt-0.5">
                          Plato: {review.dish}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prev}
              aria-label="Reseña anterior"
              className="group w-12 h-12 border border-gold/25 flex items-center justify-center text-gold/60 hover:text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Seleccionar reseña">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  onClick={() => { goTo(i); pauseAuto() }}
                  aria-label={`Ver reseña ${i + 1}`}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-8 h-2 bg-gold'
                      : 'w-2 h-2 bg-gold/25 hover:bg-gold/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Siguiente reseña"
              className="w-12 h-12 border border-gold/25 flex items-center justify-center text-gold/60 hover:text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mini preview cards (desktop) */}
        <div className="hidden lg:grid grid-cols-3 gap-4 mt-10 reveal">
          {reviews.slice(0, 3).map((review, i) => (
            <button
              key={review.id}
              onClick={() => { goTo(i); pauseAuto() }}
              className={`text-left p-4 border transition-all duration-300 cursor-pointer ${
                i === current % 3
                  ? 'border-gold/40 bg-gold/5'
                  : 'border-gold/10 bg-ink/50 hover:border-gold/25 hover:bg-gold/5'
              }`}
            >
              <StarRating rating={review.rating} />
              <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-cream text-sm font-bold mt-2 mb-1 italic">
                {review.title}
              </p>
              <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/50 text-xs line-clamp-2 leading-relaxed">
                {review.text}
              </p>
              <p style={{ fontFamily: "'Cinzel', serif" }} className="text-gold/60 text-[10px] tracking-widest uppercase mt-2">
                — {review.author}
              </p>
            </button>
          ))}
        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  )
}
