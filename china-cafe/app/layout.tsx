import type { Metadata, Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'China Cafe — Restaurante Clásico en Grand Central Market | Desde 1959',
  description:
    'China Cafe es un ícono culinario en Grand Central Market, Los Ángeles, abierto desde 1959. Disfruta de clásicos chino-americanos como chow mein, wonton soup, chop suey y fried rice. Administrado por Susie y Rinco Cheung.',
  keywords: [
    'China Cafe', 'Grand Central Market', 'Los Angeles', 'Chinese food',
    'chow mein', 'wonton soup', 'Downtown LA restaurant', 'restaurante chino Los Angeles',
  ],
  authors: [{ name: 'China Cafe' }],
  openGraph: {
    title: 'China Cafe — Restaurante Clásico Desde 1959 | Grand Central Market LA',
    description: 'Un legado reconocido entre los vendedores de Grand Central Market. Desde 1959 sirven los mismos favoritos chino-americanos con los mismos letreros de neon.',
    url: 'https://chinacafela.com',
    siteName: 'China Cafe Los Angeles',
    locale: 'es_CO',
    type: 'website',
    images: [{
      url: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/9f/b8/8f/china-cafe.jpg',
      width: 600,
      height: 400,
      alt: 'China Cafe en Grand Central Market, Los Angeles',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'China Cafe — Restaurante Clasico Desde 1959 | Grand Central Market LA',
    description: 'Chow mein, wonton soup, chop suey y mas en el corazon de Downtown Los Angeles desde 1959.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;0,800;1,400;1,700&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Cinzel:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-ink text-cream">{children}</body>
    </html>
  )
}
