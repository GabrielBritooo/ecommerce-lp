import Header from './components/Header'
import Hero from './components/Hero'
import AuthoritySection from './components/AuthoritySection'
import BenefitsSection from './components/BenefitsSection'
import ProductCards from './components/ProductCards'
import TestimonialsCarousel from './components/TestimonialsCarousel'
import NewsletterSection from './components/NewsletterSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <AuthoritySection />
        <BenefitsSection />
        <ProductCards />
        <TestimonialsCarousel />
        <NewsletterSection />
      </main>

      <Footer />
    </>
  )
}