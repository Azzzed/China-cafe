import Navbar from '@/components/Navbar'
import HeroBanner from '@/components/HeroBanner'
import HistoriaSection from '@/components/HistoriaSection'
import MenuSection from '@/components/MenuSection'
import ReviewCarousel from '@/components/ReviewCarousel'
import ReservationForm from '@/components/ReservationForm'
import ContactMapSection from '@/components/ContactMapSection'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroBanner />
        <HistoriaSection />
        <MenuSection />
        <ReviewCarousel />
        <ReservationForm />
        <ContactMapSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
