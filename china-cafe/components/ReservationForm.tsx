'use client'
/* eslint-disable react/no-unescaped-entities */

import { useState, useEffect, useRef, FormEvent } from 'react'

interface FormData {
  nombre: string
  email: string
  telefono: string
  fecha: string
  hora: string
  personas: string
  mensaje: string
}

interface FormErrors {
  [key: string]: string
}

const TIMES = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
]

const PERSONAS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+']

const initialData: FormData = {
  nombre: '',
  email: '',
  telefono: '',
  fecha: '',
  hora: '',
  personas: '',
  mensaje: '',
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.nombre.trim()) {
    errors.nombre = 'El nombre es requerido.'
  } else if (data.nombre.trim().length < 2) {
    errors.nombre = 'El nombre debe tener al menos 2 caracteres.'
  }

  if (!data.email.trim()) {
    errors.email = 'El email es requerido.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Por favor ingresa un email válido.'
  }

  if (!data.telefono.trim()) {
    errors.telefono = 'El teléfono es requerido.'
  } else if (!/^[\d\s\-\+\(\)]{7,15}$/.test(data.telefono.trim())) {
    errors.telefono = 'Por favor ingresa un número de teléfono válido.'
  }

  if (!data.fecha) {
    errors.fecha = 'La fecha es requerida.'
  } else {
    const selected = new Date(data.fecha + 'T00:00:00')
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (selected < today) errors.fecha = 'La fecha no puede ser en el pasado.'
  }

  if (!data.hora) {
    errors.hora = 'Por favor selecciona una hora.'
  }

  if (!data.personas) {
    errors.personas = 'Por favor selecciona el número de personas.'
  }

  return errors
}

export default function ReservationForm() {
  const [formData, setFormData] = useState<FormData>(initialData)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Live validation when touched
  useEffect(() => {
    if (Object.keys(touched).length > 0) {
      const newErrors = validate(formData)
      const touchedErrors: FormErrors = {}
      Object.keys(touched).forEach(key => {
        if (newErrors[key]) touchedErrors[key] = newErrors[key]
      })
      setErrors(touchedErrors)
    }
  }, [formData, touched])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setTouched(prev => ({ ...prev, [e.target.name]: true }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const allTouched = Object.fromEntries(Object.keys(initialData).map(k => [k, true]))
    setTouched(allTouched)

    const newErrors = validate(formData)
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setSubmitting(false)
    setSubmitted(true)
  }

  const today = new Date().toISOString().split('T')[0]

  const inputClass = (field: string) =>
    `form-input ${touched[field] && errors[field] ? 'error' : ''}`

  return (
    <section
      id="reservaciones"
      ref={sectionRef}
      className="relative py-28 lg:py-40 bg-gradient-to-b from-ink-light via-ink to-ink-light overflow-hidden"
      aria-labelledby="reservaciones-title"
    >
      <div className="absolute inset-0 bg-pattern opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      {/* Crimson vertical accent left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-crimson/40 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="section-ornament">
            <span style={{ fontFamily: "'Cinzel', serif" }} className="text-gold text-[11px] tracking-[0.4em] uppercase">
              ◆ Reservaciones ◆
            </span>
          </div>
          <h2
            id="reservaciones-title"
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mt-3 mb-5"
          >
            Reserva Tu{' '}
            <em style={{ fontStyle: 'italic' }} className="text-gold">Mesa</em>
          </h2>
          <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/70 max-w-xl mx-auto text-lg leading-relaxed">
            Completa el formulario y nos pondremos en contacto contigo para confirmar
            tu reservación. ¡Nos alegra mucho recibirte!
          </p>
        </div>

        {/* Success state */}
        {submitted ? (
          <div className="ornamental-border bg-gradient-to-br from-crimson/20 to-ink/80 p-12 text-center reveal">
            <div className="text-6xl mb-6">✅</div>
            <h3
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-2xl font-bold text-cream mb-3"
            >
              ¡Solicitud Enviada!
            </h3>
            <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/70 text-lg mb-6">
              Gracias, <strong className="text-gold">{formData.nombre}</strong>. Hemos recibido tu solicitud para el{' '}
              <strong className="text-cream">{formData.fecha}</strong> a las{' '}
              <strong className="text-cream">{formData.hora}</strong> para{' '}
              <strong className="text-cream">{formData.personas} persona(s)</strong>.
            </p>
            <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/50 text-sm mb-8">
              Te contactaremos por email o teléfono en las próximas horas para confirmar.
            </p>
            <button
              onClick={() => { setSubmitted(false); setFormData(initialData); setTouched({}); setErrors({}) }}
              className="btn-outline"
            >
              Hacer otra reservación
            </button>
          </div>
        ) : (
          /* Form */
          <div className="ornamental-border bg-ink-light/50 p-8 lg:p-12 reveal">
            <form onSubmit={handleSubmit} noValidate aria-label="Formulario de reservación">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Nombre */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="nombre"
                    style={{ fontFamily: "'Cinzel', serif" }}
                    className="block text-[11px] tracking-[0.2em] uppercase text-gold/70"
                  >
                    📌 Nombre Completo <span className="text-crimson-light">*</span>
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tu nombre completo"
                    className={inputClass('nombre')}
                    autoComplete="name"
                    aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                    aria-invalid={!!errors.nombre}
                  />
                  {errors.nombre && (
                    <p id="nombre-error" className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <span>⚠</span> {errors.nombre}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    style={{ fontFamily: "'Cinzel', serif" }}
                    className="block text-[11px] tracking-[0.2em] uppercase text-gold/70"
                  >
                    📌 Correo Electrónico <span className="text-crimson-light">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="tu@email.com"
                    className={inputClass('email')}
                    autoComplete="email"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <span>⚠</span> {errors.email}
                    </p>
                  )}
                </div>

                {/* Teléfono */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="telefono"
                    style={{ fontFamily: "'Cinzel', serif" }}
                    className="block text-[11px] tracking-[0.2em] uppercase text-gold/70"
                  >
                    📌 Teléfono <span className="text-crimson-light">*</span>
                  </label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="+1 (213) 000-0000"
                    className={inputClass('telefono')}
                    autoComplete="tel"
                    aria-describedby={errors.telefono ? 'telefono-error' : undefined}
                    aria-invalid={!!errors.telefono}
                  />
                  {errors.telefono && (
                    <p id="telefono-error" className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <span>⚠</span> {errors.telefono}
                    </p>
                  )}
                </div>

                {/* Número de personas */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="personas"
                    style={{ fontFamily: "'Cinzel', serif" }}
                    className="block text-[11px] tracking-[0.2em] uppercase text-gold/70"
                  >
                    📌 Número de Personas <span className="text-crimson-light">*</span>
                  </label>
                  <select
                    id="personas"
                    name="personas"
                    value={formData.personas}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`${inputClass('personas')} cursor-pointer`}
                    aria-describedby={errors.personas ? 'personas-error' : undefined}
                    aria-invalid={!!errors.personas}
                  >
                    <option value="" disabled>Selecciona...</option>
                    {PERSONAS.map(p => (
                      <option key={p} value={p} className="bg-ink text-cream">{p} {p === '1' ? 'persona' : 'personas'}</option>
                    ))}
                  </select>
                  {errors.personas && (
                    <p id="personas-error" className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <span>⚠</span> {errors.personas}
                    </p>
                  )}
                </div>

                {/* Fecha */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="fecha"
                    style={{ fontFamily: "'Cinzel', serif" }}
                    className="block text-[11px] tracking-[0.2em] uppercase text-gold/70"
                  >
                    📌 Fecha Deseada <span className="text-crimson-light">*</span>
                  </label>
                  <input
                    type="date"
                    id="fecha"
                    name="fecha"
                    value={formData.fecha}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    min={today}
                    className={`${inputClass('fecha')} [color-scheme:dark]`}
                    aria-describedby={errors.fecha ? 'fecha-error' : undefined}
                    aria-invalid={!!errors.fecha}
                  />
                  {errors.fecha && (
                    <p id="fecha-error" className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <span>⚠</span> {errors.fecha}
                    </p>
                  )}
                </div>

                {/* Hora */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="hora"
                    style={{ fontFamily: "'Cinzel', serif" }}
                    className="block text-[11px] tracking-[0.2em] uppercase text-gold/70"
                  >
                    📌 Hora Preferida <span className="text-crimson-light">*</span>
                  </label>
                  <select
                    id="hora"
                    name="hora"
                    value={formData.hora}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`${inputClass('hora')} cursor-pointer`}
                    aria-describedby={errors.hora ? 'hora-error' : undefined}
                    aria-invalid={!!errors.hora}
                  >
                    <option value="" disabled>Selecciona una hora...</option>
                    {TIMES.map(t => (
                      <option key={t} value={t} className="bg-ink text-cream">{t}</option>
                    ))}
                  </select>
                  {errors.hora && (
                    <p id="hora-error" className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <span>⚠</span> {errors.hora}
                    </p>
                  )}
                </div>

                {/* Mensaje — full width */}
                <div className="md:col-span-2 space-y-1.5">
                  <label
                    htmlFor="mensaje"
                    style={{ fontFamily: "'Cinzel', serif" }}
                    className="block text-[11px] tracking-[0.2em] uppercase text-gold/70"
                  >
                    Mensaje o Solicitud Especial{' '}
                    <span className="text-cream/30 normal-case tracking-normal">(opcional)</span>
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Alergias, ocasiones especiales, preferencias de asiento..."
                    rows={4}
                    className="form-input resize-none"
                  />
                </div>
              </div>

              {/* Required note */}
              <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/30 text-xs mt-4 italic">
                <span className="text-crimson-light">*</span> Campos requeridos
              </p>

              {/* Hours reminder */}
              <div className="mt-6 p-4 bg-gold/5 border border-gold/15 flex items-start gap-3">
                <span className="text-gold text-lg mt-0.5" aria-hidden>⏰</span>
                <div>
                  <p style={{ fontFamily: "'Cinzel', serif" }} className="text-gold text-[11px] tracking-[0.2em] uppercase mb-1">
                    Horario de Atención
                  </p>
                  <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/60 text-sm">
                    Lunes a Sábado: 9:00 AM – 7:15 PM &nbsp;·&nbsp; Domingos: 9:00 AM – 5:30 PM
                  </p>
                </div>
              </div>

              {/* Submit */}
              <div className="flex justify-center mt-10">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary min-w-[240px] justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <span>◆</span>
                      Enviar Solicitud de Reservación
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  )
}
