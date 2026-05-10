# China Cafe — Sitio Web Oficial

Aplicación Next.js 14 para el restaurante **China Cafe**, ubicado en Grand Central Market, Los Angeles, desde **1959**.

---

## 🚀 Inicio Rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Modo desarrollo (http://localhost:3000)
npm run dev

# 3. Build de producción
npm run build
npm start
```

---

## 📁 Estructura del Proyecto

```
china-cafe/
├── app/
│   ├── globals.css       # Estilos globales, animaciones, variables CSS
│   ├── layout.tsx        # Layout raíz + metadatos SEO
│   └── page.tsx          # Página principal (ensamblaje de secciones)
│
├── components/
│   ├── Navbar.tsx            # Barra de navegación fija con scroll detection
│   ├── HeroBanner.tsx        # Hero full-screen con parallax
│   ├── HistoriaSection.tsx   # Historia + Timeline visual
│   ├── MenuSection.tsx       # Cards de menú responsivos
│   ├── ReviewCarousel.tsx    # Carrusel de reseñas de TripAdvisor
│   ├── ReservationForm.tsx   # Formulario con validación frontend
│   ├── ContactMapSection.tsx # Mapa + información de contacto
│   └── Footer.tsx            # Pie de página con enlaces rápidos
│
├── tailwind.config.ts    # Tokens de diseño personalizados
├── next.config.mjs       # Configuración de Next.js
└── package.json
```

---

## 🎨 Sistema de Diseño

### Paleta de Colores
| Token       | Color     | Uso                        |
|-------------|-----------|----------------------------|
| `ink`       | `#100805` | Fondo principal            |
| `crimson`   | `#8C1C1C` | Acentos rojos, botones     |
| `gold`      | `#C8963E` | Acentos dorados, titulos   |
| `cream`     | `#FDF6E9` | Texto principal            |
| `muted`     | `#7A5C48` | Texto secundario           |

### Tipografía
- **Display**: Playfair Display (serif) — títulos y jerarquía principal
- **Body**: Lora (serif) — texto corrido y descripción
- **Accent**: Cinzel (serif) — etiquetas, badges, navegación

---

## ✅ Funcionalidades

- [x] **Navbar fija** con detección de sección activa y menú móvil
- [x] **Hero** con parallax suave, animaciones CSS y CTAs
- [x] **Historia** con timeline visual y scroll-reveal
- [x] **Menú** con grid responsivo y hover effects
- [x] **Carrusel de reseñas** con auto-advance y swipe táctil
- [x] **Formulario de reservaciones** con validación completa en frontend
- [x] **Mapa de Google Maps** con iframe integrado
- [x] **SEO** — meta title, description, OpenGraph, Twitter Card
- [x] **Accesibilidad** — aria-labels, roles semánticos, focus ring
- [x] **Motivos chinos** — patrones lattice como fondo y separadores ornamentales
- [x] **Totalmente responsivo** — mobile, tablet, desktop

---

## 📍 Información del Restaurante

- **Dirección**: 317 S Broadway, Grand Central Market, Los Angeles, CA 90013
- **Teléfono**: (213) 628-8481
- **Horario**: Lunes–Sábado 9AM–7:15PM · Domingos 9AM–5:30PM
- **Pago**: Solo efectivo (cash only)
- **Propietarios**: Susie y Rinco Cheung
- **Fundación**: 1959

---

## 🛠 Stack Tecnológico

- **Next.js** 14.2 (App Router)
- **React** 18
- **TypeScript** 5
- **Tailwind CSS** 3.4
- **Google Fonts** — Playfair Display, Lora, Cinzel
- **Google Maps Embed API**
