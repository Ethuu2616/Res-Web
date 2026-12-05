import { useState } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import OfferBooking from './components/OfferBooking'
import ServiceStrip from './components/ServiceStrip'
import Footer from './components/Footer'

export default function App() {
  const [cartCount, setCartCount] = useState(0)

  const handleAddToCart = () => {
    setCartCount((c) => c + 1)
  }

  return (
    <>
      <TopBar />
      <Navbar cartCount={cartCount} />
      <main>
        <Hero />
        <About />
        <Menu onAddToCart={handleAddToCart} />
        <OfferBooking />
        <ServiceStrip />
      </main>
      <Footer />
    </>
  )
}
