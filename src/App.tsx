import './index.css'
// App.css removed — empty file
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import MenuHighlights from './components/MenuHighlights'
import WhyChooseUs from './components/WhyChooseUs'
import Reviews from './components/Reviews'
import OrderCTA from './components/OrderCTA'
import LocationHours from './components/LocationHours'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import MobileStickyCTA from './components/MobileStickyCTA'

function App() {
  return (
    <div className="min-h-screen pb-14 md:pb-0" style={{ background: 'var(--color-brand-cream)' }}>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <MenuHighlights />
        <WhyChooseUs />
        <Reviews />
        <OrderCTA />
        <LocationHours />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  )
}

export default App
