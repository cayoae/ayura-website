import { useState, useEffect } from 'react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo - switches between white and dark based on scroll */}
          <div className="flex-shrink-0">
            <img
              src={isScrolled ? "/assets/logo-dark.png" : "/assets/logo-white.png"}
              alt="Ayura"
              className="h-16 w-auto transition-all duration-300"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className={`transition-colors font-medium ${
                isScrolled ? 'text-ayura-neutral-dark hover:text-ayura-terracotta' : 'text-white hover:text-ayura-cream'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('chi-siamo')}
              className={`transition-colors font-medium ${
                isScrolled ? 'text-ayura-neutral-dark hover:text-ayura-terracotta' : 'text-white hover:text-ayura-cream'
              }`}
            >
              Chi Siamo
            </button>
            <button
              onClick={() => scrollToSection('servizi')}
              className={`transition-colors font-medium ${
                isScrolled ? 'text-ayura-neutral-dark hover:text-ayura-terracotta' : 'text-white hover:text-ayura-cream'
              }`}
            >
              Servizi
            </button>
            <button
              onClick={() => scrollToSection('contatti')}
              className={`px-6 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 ${
                isScrolled
                  ? 'bg-ayura-terracotta text-white hover:bg-ayura-rust'
                  : 'bg-white text-ayura-burgundy hover:bg-ayura-cream'
              }`}
            >
              Prenota
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 transition-colors ${
                isScrolled ? 'text-ayura-neutral-dark' : 'text-white'
              }`}
            >
              <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-4 space-y-2 bg-white shadow-lg">
          <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 text-ayura-neutral-dark hover:bg-ayura-cream rounded-md transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection('chi-siamo')} className="block w-full text-left px-3 py-2 text-ayura-neutral-dark hover:bg-ayura-cream rounded-md transition-colors">
            Chi Siamo
          </button>
          <button onClick={() => scrollToSection('servizi')} className="block w-full text-left px-3 py-2 text-ayura-neutral-dark hover:bg-ayura-cream rounded-md transition-colors">
            Servizi
          </button>
          <button onClick={() => scrollToSection('contatti')} className="block w-full text-left px-3 py-2 bg-ayura-terracotta text-white rounded-md hover:bg-ayura-rust transition-colors">
            Prenota
          </button>
        </div>
      </div>
    </nav>
  )
}
