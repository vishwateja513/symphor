import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { BackedByNature } from '@/components/BackedByNature'
import { HealthBenefits } from '@/components/HealthBenefits'
import { FeaturesBar } from '@/components/FeaturesBar'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <FeaturesBar />
      <BackedByNature />
      <HealthBenefits />
      <Footer />
    </div>
  )
}
