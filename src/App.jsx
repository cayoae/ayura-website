import { useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import JourneyPackages from './components/JourneyPackages'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import InstagramFeed from './components/InstagramFeed'
import GiftCertificates from './components/GiftCertificates'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <div className="min-h-screen bg-ayura-neutral-light">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <JourneyPackages />
      <Team />
      <Testimonials />
      <InstagramFeed />
      <GiftCertificates />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
