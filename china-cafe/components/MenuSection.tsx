'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

interface MenuItem {
  id: number
  name: string
  description: string
  category: string
  tag: string
  image: string
  alt: string
  price: string
  priceRange: string
  ingredients: string[]
  allergens: string[]
  googleRating: number
  googleReviews: number
  googleQuote: string
  prepTime: string
  calories: string
  spiceLevel: 0 | 1 | 2 | 3
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'House Chow Mein',
    description:
      'Nuestro plato estrella. Fideos salteados con vegetales frescos y tu elección de proteína. Las porciones son generosas — perfectas para compartir. Se sirve con salsa de chile y salsa de soja.',
    category: 'Fideos',
    tag: 'Más Popular',
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=800&q=85&fit=crop',
    alt: 'House Chow Mein — fideos salteados clásicos de China Cafe',
    price: '$8.50',
    priceRange: '$7.50 – $10.50',
    ingredients: ['Fideos de huevo', 'Repollo', 'Apio', 'Cebolla', 'Zanahoria', 'Cerdo / Pollo / Camarón', 'Salsa de soja', 'Aceite de ajonjolí', 'Ajo', 'Jengibre'],
    allergens: ['Gluten', 'Soya', 'Huevo', 'Mariscos (versión camarón)'],
    googleRating: 4.3,
    googleReviews: 312,
    googleQuote: '"El House Chow Mein fue espléndido — las porciones son enormes, una sola hubiera sido suficiente para dos personas."',
    prepTime: '8–12 min',
    calories: '520–680 kcal',
    spiceLevel: 1,
  },
  {
    id: 2,
    name: 'Chicken Wonton Soup',
    description:
      'Sopa caliente y deliciosa con wontons de pollo en un caldo sabroso y reconfortante. El chili sauce que acompaña despeja los sentidos al instante.',
    category: 'Sopas',
    tag: 'Favorita',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=85&fit=crop',
    alt: 'Chicken Wonton Soup — sopa de wontons de pollo',
    price: '$7.25',
    priceRange: '$6.50 – $8.50',
    ingredients: ['Wontons de masa fina', 'Pollo molido', 'Caldo de pollo casero', 'Cebollín', 'Jengibre', 'Salsa de soja', 'Aceite de ajonjolí', 'Espinaca'],
    allergens: ['Gluten', 'Soya', 'Huevo'],
    googleRating: 4.5,
    googleReviews: 289,
    googleQuote: '"La chicken wonton soup estaba caliente y deliciosa — la mejor de Los Ángeles según nuestros clientes habituales."',
    prepTime: '10–15 min',
    calories: '320–420 kcal',
    spiceLevel: 1,
  },
  {
    id: 3,
    name: 'Pork Fried Rice',
    description:
      'Arroz frito al wok con cerdo, huevo, vegetales y salsa de soja. Abundante y preparado al momento. Un clásico chino-americano que nunca falla.',
    category: 'Arroz',
    tag: '',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=85&fit=crop',
    alt: 'Pork Fried Rice — arroz frito con cerdo estilo chino-americano',
    price: '$7.75',
    priceRange: '$6.75 – $9.00',
    ingredients: ['Arroz largo cocido del día anterior', 'Cerdo BBQ', 'Huevo', 'Chícharos', 'Zanahoria', 'Cebolla', 'Salsa de soja', 'Aceite vegetal', 'Cebollín'],
    allergens: ['Soya', 'Huevo'],
    googleRating: 4.2,
    googleReviews: 198,
    googleQuote: '"El pork fried rice es exactamente lo que esperas — abundante, lleno de sabor y a un precio que no puedes creer en Downtown LA."',
    prepTime: '6–10 min',
    calories: '580–720 kcal',
    spiceLevel: 0,
  },
  {
    id: 4,
    name: 'Egg Foo Yeung',
    description:
      'Tortilla esponjosa estilo chino-americano rellena con camarones, cerdo o pollo. Servida con salsa oscura y arroz al vapor. Favorito del menú desde 1959.',
    category: 'Especialidades',
    tag: 'Clásico desde 1959',
    image: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=800&q=85&fit=crop',
    alt: 'Egg Foo Yeung — tortilla china clásica con salsa',
    price: '$8.25',
    priceRange: '$7.50 – $10.00',
    ingredients: ['Huevos frescos', 'Camarones / Cerdo / Pollo', 'Brotes de soya', 'Cebolla', 'Champiñones', 'Salsa de ostión', 'Caldo de pollo', 'Maicena', 'Salsa de soja oscura'],
    allergens: ['Huevo', 'Soya', 'Mariscos (versión camarón)', 'Maní (trazas)'],
    googleRating: 4.1,
    googleReviews: 145,
    googleQuote: '"El Egg Foo Yeung es exactamente como lo recuerdo de mi infancia — esponjoso, aromático y con esa salsa oscura tan característica."',
    prepTime: '10–14 min',
    calories: '440–560 kcal',
    spiceLevel: 0,
  },
  {
    id: 5,
    name: 'BBQ Pork Chop Suey',
    description:
      'Mezcla de vegetales salteados con tiras de cerdo BBQ en salsa umami profunda. Uno de los platos más icónicos de la cocina chino-americana, con la receta original.',
    category: 'Especialidades',
    tag: '',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=85&fit=crop',
    alt: 'BBQ Pork Chop Suey — plato chino-americano clásico',
    price: '$9.00',
    priceRange: '$8.00 – $11.00',
    ingredients: ['Cerdo BBQ', 'Brotes de soya', 'Apio', 'Cebolla', 'Champiñones', 'Pimiento verde', 'Salsa de ostión', 'Caldo de pollo', 'Maicena', 'Salsa de soja'],
    allergens: ['Soya', 'Maní (trazas)', 'Gluten'],
    googleRating: 4.0,
    googleReviews: 112,
    googleQuote: '"El Chop Suey de China Cafe es un viaje en el tiempo — auténtico, generoso y preparado con la misma receta de hace décadas."',
    prepTime: '10–15 min',
    calories: '490–600 kcal',
    spiceLevel: 1,
  },
  {
    id: 6,
    name: 'Sweet & Sour Pork',
    description:
      '"El mejor agridulce que he probado" dicen nuestros clientes. Cerdo crujiente bañado en salsa agridulce de receta propia. Porción generosa, precio razonable.',
    category: 'Especialidades',
    tag: '',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&q=85&fit=crop',
    alt: 'Sweet & Sour Pork — agridulce clásico chino-americano',
    price: '$9.50',
    priceRange: '$8.50 – $11.50',
    ingredients: ['Cerdo magro', 'Pimiento rojo y verde', 'Piña', 'Cebolla', 'Vinagre de arroz', 'Azúcar morena', 'Puré de tomate', 'Maicena', 'Huevo', 'Aceite para freír'],
    allergens: ['Huevo', 'Soya', 'Gluten'],
    googleRating: 4.4,
    googleReviews: 176,
    googleQuote: '"El mejor sweet & sour que hemos probado — y hemos comido en muchos restaurantes chinos. Mi esposa devolvió la última gota de salsa."',
    prepTime: '12–16 min',
    calories: '620–750 kcal',
    spiceLevel: 0,
  },
  {
    id: 7,
    name: 'Kung Pao Chicken',
    description:
      'Pollo salteado con cacahuates, chile seco y cebolla de cambray en salsa especiada. Picante, sabroso y lleno de textura.',
    category: 'Aves',
    tag: '',
    image: 'https://images.unsplash.com/photo-1623689046147-f7ded85cc716?w=800&q=85&fit=crop',
    alt: 'Kung Pao Chicken — pollo con cacahuates y chile',
    price: '$9.75',
    priceRange: '$8.75 – $11.75',
    ingredients: ['Pechuga de pollo', 'Cacahuates tostados', 'Chile seco de árbol', 'Cebolla de cambray', 'Ajo', 'Jengibre', 'Salsa de soja', 'Vinagre de arroz', 'Azúcar', 'Aceite de chile'],
    allergens: ['Maní', 'Soya', 'Gluten'],
    googleRating: 4.2,
    googleReviews: 203,
    googleQuote: '"El Kung Pao tiene el nivel de picante perfecto — intenso sin ser extremo. Los cacahuates le dan un crunch increíble."',
    prepTime: '10–14 min',
    calories: '510–640 kcal',
    spiceLevel: 2,
  },
  {
    id: 8,
    name: 'Seafood Wonton Soup',
    description:
      'Wontons rellenos de mariscos frescos en caldo de la casa. Recomendado por nuestros visitantes más frecuentes del Grand Central Market.',
    category: 'Sopas',
    tag: 'Recomendado',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=85&fit=crop',
    alt: 'Seafood Wonton Soup — sopa de wontons de mariscos',
    price: '$8.75',
    priceRange: '$7.75 – $10.00',
    ingredients: ['Wontons de masa fina', 'Camarones frescos', 'Cangrejo', 'Caldo de mariscos', 'Cebollín', 'Jengibre', 'Salsa de soja ligera', 'Aceite de ajonjolí', 'Bok choy'],
    allergens: ['Mariscos', 'Gluten', 'Soya', 'Huevo'],
    googleRating: 4.4,
    googleReviews: 167,
    googleQuote: '"Ambas sopas wonton son deliciosas y a precio razonable — el seafood wonton es mi favorito personal después de años visitando el mercado."',
    prepTime: '12–16 min',
    calories: '350–450 kcal',
    spiceLevel: 1,
  },
]

function SpiceIndicator({ level }: { level: 0 | 1 | 2 | 3 }) {
  const labels = ['Sin picante', 'Suave', 'Medio', 'Picante']
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[1, 2, 3].map(i => (
          <span key={i} className={`text-base ${i <= level ? 'opacity-100' : 'opacity-20'}`}>
            🌶
          </span>
        ))}
      </div>
      <span style={{ fontFamily: "'Cinzel', serif" }} className="text-[10px] tracking-widest text-cream/50 uppercase">
        {labels[level]}
      </span>
    </div>
  )
}

function GoogleStars({ rating }: { rating: number }) {
  const full  = Math.floor(rating)
  const half  = rating % 1 >= 0.3 && rating % 1 < 0.8
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: full }).map((_, i) => (
        <svg key={`f${i}`} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
      {half && (
        <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
          <defs><linearGradient id="half"><stop offset="50%" stopColor="currentColor"/><stop offset="50%" stopColor="transparent"/></linearGradient></defs>
          <path fill="url(#half)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <svg key={`e${i}`} className="w-4 h-4 text-gold/20" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

function MenuModal({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle del plato: ${item.name}`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink/90 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal card */}
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-ink-light border border-gold/25 shadow-gold-lg animate-fade-up">

        {/* Image header */}
        <div className="relative h-52 sm:h-64 overflow-hidden flex-shrink-0">
          <img
            src={item.image}
            alt={item.alt}
            className="w-full h-full object-cover"
          />
          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-light via-ink/40 to-transparent" />

          {/* Corner ornaments */}
          <div className="absolute top-3 left-3 w-8 h-8 border-t border-l border-gold/50" />
          <div className="absolute top-3 right-12 w-8 h-8 border-t border-r border-gold/50" />

          {/* Category badge */}
          <span
            style={{ fontFamily: "'Cinzel', serif" }}
            className="absolute top-3 left-3 mt-10 bg-ink/80 text-gold/80 text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 border border-gold/20"
          >
            {item.category}
          </span>

          {/* Tag badge */}
          {item.tag && (
            <span
              style={{ fontFamily: "'Cinzel', serif" }}
              className="absolute top-3 right-12 mt-10 bg-crimson text-gold-pale text-[9px] tracking-[0.12em] uppercase px-2.5 py-1"
            >
              {item.tag}
            </span>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 bg-ink/80 border border-gold/30 text-gold/70 hover:text-gold hover:border-gold hover:bg-ink transition-all duration-200 flex items-center justify-center text-lg"
            aria-label="Cerrar modal"
          >
            ✕
          </button>

          {/* Price badge overlapping image/content */}
          <div className="absolute bottom-0 right-0 bg-crimson px-5 py-2.5">
            <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-gold-pale text-2xl font-bold">
              {item.price}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">

          {/* Title row */}
          <div className="mb-5">
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-2xl sm:text-3xl font-bold text-cream mb-1"
            >
              {item.name}
            </h2>
            <div className="h-px w-16 bg-gold/50 mb-4" />
            <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/70 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { icon: '💰', label: 'Rango de precio', value: item.priceRange },
              { icon: '⏱', label: 'Tiempo prep.', value: item.prepTime },
              { icon: '🔥', label: 'Calorías', value: item.calories },
              { icon: '📍', label: 'Disponibilidad', value: 'Todo el día' },
            ].map(stat => (
              <div key={stat.label} className="bg-ink/50 border border-gold/10 p-3 text-center">
                <div className="text-xl mb-1">{stat.icon}</div>
                <p style={{ fontFamily: "'Cinzel', serif" }} className="text-gold/50 text-[9px] tracking-[0.2em] uppercase mb-0.5">
                  {stat.label}
                </p>
                <p style={{ fontFamily: "'Lora', serif" }} className="text-cream text-xs font-medium">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Google rating */}
          <div className="bg-ink/60 border border-gold/15 p-5 mb-6">
            <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
              <div className="flex items-center gap-3">
                {/* Google "G" icon */}
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-5 h-5">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: "'Cinzel', serif" }} className="text-gold/60 text-[10px] tracking-[0.25em] uppercase">
                    Calificación Google
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <GoogleStars rating={item.googleRating} />
                    <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-gold font-bold">
                      {item.googleRating}
                    </span>
                    <span style={{ fontFamily: "'Lora', serif" }} className="text-cream/40 text-xs">
                      ({item.googleReviews.toLocaleString()} reseñas)
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <blockquote style={{ fontFamily: "'Lora', serif" }} className="text-cream/65 text-sm italic leading-relaxed border-l-2 border-gold/30 pl-3">
              {item.googleQuote}
            </blockquote>
          </div>

          {/* Two column: ingredients + allergens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            {/* Ingredients */}
            <div>
              <h3
                style={{ fontFamily: "'Cinzel', serif" }}
                className="text-gold text-[11px] tracking-[0.3em] uppercase mb-3 flex items-center gap-2"
              >
                <span className="text-gold/40">◆</span> Ingredientes
              </h3>
              <ul className="space-y-1.5">
                {item.ingredients.map((ing, i) => (
                  <li key={i} style={{ fontFamily: "'Lora', serif" }} className="flex items-start gap-2 text-cream/65 text-sm">
                    <span className="text-gold/40 mt-1 text-[8px]">▸</span>
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            {/* Allergens + spice */}
            <div className="space-y-5">
              <div>
                <h3
                  style={{ fontFamily: "'Cinzel', serif" }}
                  className="text-gold text-[11px] tracking-[0.3em] uppercase mb-3 flex items-center gap-2"
                >
                  <span className="text-gold/40">◆</span> Alérgenos
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.allergens.map((al, i) => (
                    <span
                      key={i}
                      style={{ fontFamily: "'Cinzel', serif" }}
                      className="bg-crimson/20 border border-crimson/30 text-cream/70 text-[9px] tracking-[0.15em] uppercase px-2.5 py-1"
                    >
                      ⚠ {al}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3
                  style={{ fontFamily: "'Cinzel', serif" }}
                  className="text-gold text-[11px] tracking-[0.3em] uppercase mb-3 flex items-center gap-2"
                >
                  <span className="text-gold/40">◆</span> Nivel de Picante
                </h3>
                <SpiceIndicator level={item.spiceLevel} />
              </div>
            </div>
          </div>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row gap-3 border-t border-gold/15 pt-6">
            <a
              href="#reservaciones"
              onClick={onClose}
              className="btn-primary flex-1 justify-center text-xs py-3"
            >
              <span>◆</span>
              Reservar Mesa
            </a>
            <a
              href="https://wa.me/12136288481?text=Hola%2C%20me%20gustar%C3%ADa%20pedir%20el%20plato%3A%20"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline flex-1 justify-center text-xs py-3"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Ordenar por WhatsApp
            </a>
          </div>

        </div>
      </div>
    </div>
  )
}

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  const openModal  = useCallback((item: MenuItem) => setSelectedItem(item), [])
  const closeModal = useCallback(() => setSelectedItem(null), [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section
        id="menu"
        ref={sectionRef}
        className="relative py-28 lg:py-40 bg-gradient-to-b from-ink via-ink-light to-ink overflow-hidden"
        aria-labelledby="menu-title"
      >
        <div className="absolute inset-0 bg-pattern opacity-20 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

          {/* Header */}
          <div className="text-center mb-16 reveal">
            <div className="section-ornament">
              <span style={{ fontFamily: "'Cinzel', serif" }} className="text-gold text-[11px] tracking-[0.4em] uppercase">
                ◆ Nuestro Menú ◆
              </span>
            </div>
            <h2
              id="menu-title"
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mt-3 mb-5"
            >
              Clásicos{' '}
              <em style={{ fontStyle: 'italic' }} className="text-gold">Chino-Americanos</em>
            </h2>
            <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/70 max-w-2xl mx-auto text-lg leading-relaxed">
              Toca cualquier plato para ver ingredientes, precio, nivel de picante y
              calificación en Google. Desde 1959, el mismo menú que hizo de China Cafe
              una institución de Los Ángeles.
            </p>
            <div style={{ fontFamily: "'Cinzel', serif" }}
              className="inline-flex items-center gap-3 mt-6 px-6 py-3 border border-gold/25 text-gold/60 text-[10px] tracking-[0.25em] uppercase">
              <span>💵</span> Solo efectivo · Cash only
            </div>
          </div>

          {/* Menu grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {menuItems.map((item, i) => (
              <article
                key={item.id}
                onClick={() => openModal(item)}
                className={`menu-card group bg-ink-light/60 border border-gold/15 overflow-hidden cursor-pointer reveal delay-${(i % 4) + 1}`}
                role="button"
                tabIndex={0}
                aria-label={`Ver detalles de ${item.name} — ${item.price}`}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(item) } }}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={item.image} alt={item.alt} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute top-3 left-3">
                    <span style={{ fontFamily: "'Cinzel', serif" }}
                      className="bg-ink/80 text-gold/80 text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 border border-gold/20">
                      {item.category}
                    </span>
                  </div>
                  {item.tag && (
                    <div className="absolute top-3 right-3">
                      <span style={{ fontFamily: "'Cinzel', serif" }}
                        className="bg-crimson text-gold-pale text-[9px] tracking-[0.15em] uppercase px-2.5 py-1">
                        {item.tag}
                      </span>
                    </div>
                  )}
                  {/* Price pill on image */}
                  <div className="absolute bottom-3 right-3 bg-ink/85 border border-gold/30 px-3 py-1">
                    <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-gold font-bold text-base">
                      {item.price}
                    </span>
                  </div>
                  {/* Hover "ver más" overlay */}
                  <div className="absolute inset-0 bg-ink/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span style={{ fontFamily: "'Cinzel', serif" }}
                      className="text-gold border border-gold/60 px-4 py-2 text-[11px] tracking-[0.3em] uppercase bg-ink/60">
                      Ver Detalles →
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                </div>

                {/* Card body */}
                <div className="p-5">
                  <h3 style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-cream font-bold text-lg mb-1 group-hover:text-gold transition-colors duration-300">
                    {item.name}
                  </h3>
                  {/* Google mini rating */}
                  <div className="flex items-center gap-1.5 mb-2">
                    <GoogleStars rating={item.googleRating} />
                    <span style={{ fontFamily: "'Lora', serif" }} className="text-cream/40 text-xs">
                      {item.googleRating} Google
                    </span>
                  </div>
                  <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/55 text-sm leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  <div className="mt-4 h-px w-0 bg-gold group-hover:w-full transition-all duration-500" />
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16 reveal">
            <p style={{ fontFamily: "'Lora', serif" }} className="text-cream/50 text-sm mb-6 italic">
              Toca cada plato para ver ingredientes, alérgenos, nivel de picante y calificación en Google.
            </p>
            <a href="#reservaciones" className="btn-primary">
              <span>◆</span> Reservar una Mesa
            </a>
          </div>

        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </section>

      {/* Modal */}
      {selectedItem && <MenuModal item={selectedItem} onClose={closeModal} />}
    </>
  )
}
