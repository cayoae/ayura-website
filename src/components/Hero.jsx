import { useState, useEffect } from 'react'
import { useBooking } from '../contexts/BookingContext'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const { openBooking } = useBooking()

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById('contatti')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-ayura-burgundy/85 via-ayura-rust/75 to-ayura-terracotta/60 z-10"></div>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/hero-massage.png"
          className={`w-full h-full object-cover transition-transform duration-1000 ${
            isLoaded ? 'scale-100' : 'scale-110'
          }`}
        >
          <source src="/assets/hero-video.webm" type="video/webm" />
          <source src="/assets/hero-video.mp4" type="video/mp4" />
          {/* Fallback to image if video not supported */}
          <img
            src="/assets/hero-massage.png"
            alt="Ayurvedic Massage"
            className="w-full h-full object-cover"
          />
        </video>
      </div>

      {/* Decorative Floating Elements */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-ayura-amber/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-32 right-20 w-40 h-40 bg-ayura-cream/10 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center sm:text-left">
        <div className="max-w-3xl">
          {/* Animated Title */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            Ayurveda e Benessere
          </h1>

          {/* Animated Subtitle 1 */}
          <p
            className={`text-xl sm:text-2xl text-white/95 mb-4 font-light transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            Un luogo di tranquillità e rinascita
          </p>

          {/* Animated Subtitle 2 */}
          <p
            className={`text-lg sm:text-xl text-white/90 mb-8 font-light max-w-2xl transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            Dove il benessere prende forma attraverso l'arte del massaggio ayurvedico
          </p>

          {/* Animated Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <button
              onClick={() => openBooking()}
              className="group bg-white text-ayura-burgundy px-8 py-4 rounded-full font-semibold text-lg hover:bg-ayura-cream transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl relative overflow-hidden"
            >
              <span className="relative z-10">Prenota il Tuo Trattamento</span>
              <div className="absolute inset-0 bg-gradient-to-r from-ayura-cream to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <button
              onClick={() => document.getElementById('servizi').scrollIntoView({ behavior: 'smooth' })}
              className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-ayura-burgundy transition-all transform hover:scale-105"
            >
              Scopri i Servizi
            </button>
          </div>

          {/* Animated Contact Info */}
          <div
            className={`mt-12 flex flex-col sm:flex-row gap-6 text-white/90 transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '1000ms' }}
          >
            <div className="flex items-center gap-2 hover:text-white transition-colors group">
              <svg className="w-5 h-5 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:3514497361" className="hover:text-white transition-colors">351 449 7361</a>
            </div>
            <div className="flex items-center gap-2 hover:text-white transition-colors group">
              <svg className="w-5 h-5 transform group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Via Borghesiana, Roma</span>
            </div>
          </div>

          {/* Trust Badge */}
          <div
            className={`mt-8 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/90 text-sm transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '1200ms' }}
          >
            <svg className="w-5 h-5 text-ayura-amber fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
            <span>5.0 · 500+ Clienti Soddisfatti</span>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/80 text-sm font-light">Scopri di più</span>
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
