import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { LocationCards } from "@/components/location-cards"
import { MapsSection } from "@/components/maps-section"
import { DoctorsSection } from "@/components/doctors-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <LocationCards />
      <MapsSection />
      <DoctorsSection />
      <Footer />
    </main>
  )
}
