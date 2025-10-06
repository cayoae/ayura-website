import { useState, useEffect, useRef } from 'react'

const journeyPackages = [
  {
    title: "Viaggio di Tranquillità",
    subtitle: "Il tuo rifugio dal caos quotidiano",
    description: "Un percorso completo di 3 ore che ti accompagna dalla tensione alla serenità profonda. Lasciati guidare attraverso un'esperienza multisensoriale che riequilibra mente, corpo e spirito.",
    duration: "3 ore",
    price: "€190",
    originalPrice: "€205",
    discount: "Risparmia €15",
    treatments: [
      { name: "Rituale di Equilibrio (Abhyangam)", duration: "90 min" },
      { name: "Rituale del Viso Splendente (Mukhabhyangam)", duration: "45 min" },
      { name: "Meditazione Guidata & Tè Ayurvedico", duration: "30 min" }
    ],
    benefits: ["Riduzione stress profonda", "Rilassamento totale", "Pelle radiosa", "Equilibrio energetico"],
    includes: ["Consulenza dosha personalizzata", "Tè ayurvedico", "Tempo di riposo in sala relax"],
    popular: true,
    icon: "lotus"
  },
  {
    title: "Rituale del Sonno",
    subtitle: "Per chi cerca il riposo profondo",
    description: "Effettuato dopo le 17:00, questo viaggio notturno prepara corpo e mente al riposo rigenerante. Tecniche specifiche per rilassare il sistema nervoso e favorire un sonno profondo e ristoratore.",
    duration: "2.5 ore",
    price: "€165",
    originalPrice: "€175",
    discount: "Risparmia €10",
    treatments: [
      { name: "Rituale delle Erbe Calde (Pinda Sweda)", duration: "75 min" },
      { name: "Rituale dei Guerrieri - Piedi (Kalari)", duration: "45 min" },
      { name: "Respirazione e Rilassamento Guidato", duration: "30 min" }
    ],
    benefits: ["Favorisce il sonno", "Scioglie tensioni profonde", "Calma la mente", "Rilassa il sistema nervoso"],
    includes: ["Infuso della sera", "Oli essenziali rilassanti", "Guida al sonno ayurvedico"],
    bestTime: "Dopo le 17:00",
    icon: "moon"
  },
  {
    title: "Viaggio di Rinascita",
    subtitle: "Purificazione e rinnovamento totale",
    description: "Un'esperienza trasformativa di 4 ore che detossifica, esfolia e rigenera. Perfetto per chi desidera un reset completo, lasciando andare il vecchio e accogliendo il nuovo.",
    duration: "4 ore",
    price: "€250",
    originalPrice: "€275",
    discount: "Risparmia €25",
    treatments: [
      { name: "Rituale della Pelle Radiosa (Udvartana)", duration: "75 min" },
      { name: "Rituale dell'Hammam Completo", duration: "90 min" },
      { name: "Rituale della Giovinezza (Kobido)", duration: "50 min" },
      { name: "Pranzo Ayurvedico Leggero", duration: "30 min" }
    ],
    benefits: ["Detox profondo", "Pelle nuova", "Anti-cellulite", "Luminosità viso", "Ringiovanimento"],
    includes: ["Pranzo ayurvedico", "Scrub corpo completo", "Trattamento viso premium", "Kit post-trattamento"],
    premium: true,
    icon: "sparkle"
  },
  {
    title: "Sinfonia per Due",
    subtitle: "Un'esperienza condivisa di benessere",
    description: "Vivete insieme un viaggio di relax e connessione. Due terapiste, due lettini affiancati, un'unica armonia. Perfetto per coppie, amiche o familiari che desiderano condividere un momento speciale.",
    duration: "2 ore",
    price: "€280 (coppia)",
    originalPrice: "€310",
    discount: "Risparmia €30",
    treatments: [
      { name: "Sinfonia del Benessere (4 Mani) per entrambi", duration: "60 min" },
      { name: "Rituale del Viso a scelta", duration: "45 min" },
      { name: "Prosecco e Dolcetti", duration: "15 min" }
    ],
    benefits: ["Esperienza condivisa", "Relax simultaneo", "Connessione profonda", "Momento speciale"],
    includes: ["Prosecco biologico", "Dolcetti artigianali", "Sala privata per due"],
    forCouples: true,
    icon: "heart"
  }
]

function PackageIcon({ type }) {
  const icons = {
    lotus: (
      <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2C12 2 8 6 8 10C8 12 10 14 12 14C14 14 16 12 16 10C16 6 12 2 12 2Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14C12 14 8 14 6 16C4 18 4 20 6 22C8 22 12 22 12 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14C12 14 16 14 18 16C20 18 20 20 18 22C16 22 12 22 12 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    moon: (
      <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="17" cy="7" r="1" fill="currentColor"/>
      </svg>
    ),
    sparkle: (
      <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19 5L19.5 7L21.5 7.5L19.5 8L19 10L18.5 8L16.5 7.5L18.5 7L19 5Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    heart: (
      <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  return icons[type] || icons.lotus
}

function JourneyPackageCard({ package: pkg, index }) {
  const [isVisible, setIsVisible] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, index * 150)
        }
      },
      { threshold: 0.1 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current)
      }
    }
  }, [index])

  return (
    <div
      ref={cardRef}
      className={`relative bg-gradient-to-br from-white to-ayura-neutral-light rounded-3xl p-8 border-2 border-ayura-cream hover:border-ayura-terracotta transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${pkg.premium ? 'ring-4 ring-ayura-gold/20 shadow-2xl' : 'shadow-xl'}`}
    >
      {/* Badges */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-2">
        {pkg.popular && (
          <div className="bg-gradient-to-r from-ayura-terracotta to-ayura-rust text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
            ⭐ Più Amato
          </div>
        )}
        {pkg.premium && (
          <div className="bg-gradient-to-r from-ayura-gold to-ayura-amber text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
            ✨ Premium
          </div>
        )}
        {pkg.forCouples && (
          <div className="bg-gradient-to-r from-pink-400 to-rose-400 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
            💑 Per Due
          </div>
        )}
      </div>

      {/* Icon */}
      <div className="flex justify-center mb-6 text-ayura-terracotta">
        <PackageIcon type={pkg.icon} />
      </div>

      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-3xl font-bold text-ayura-neutral-dark mb-2">
          {pkg.title}
        </h3>
        <p className="text-ayura-terracotta/80 italic font-medium mb-4">
          {pkg.subtitle}
        </p>

        {/* Pricing */}
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="text-4xl font-bold text-ayura-rust">{pkg.price}</span>
          <div className="text-left">
            <div className="text-sm text-ayura-neutral-dark/40 line-through">{pkg.originalPrice}</div>
            <div className="text-xs text-green-600 font-semibold">{pkg.discount}</div>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 bg-ayura-terracotta/10 text-ayura-terracotta px-4 py-2 rounded-full text-sm font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {pkg.duration}
        </div>
        {pkg.bestTime && (
          <div className="mt-2 text-xs text-ayura-amber font-medium">
            🌙 Ideale {pkg.bestTime}
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-ayura-neutral-dark/70 text-center leading-relaxed mb-6">
        {pkg.description}
      </p>

      {/* Benefits */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-ayura-neutral-dark mb-3 flex items-center justify-center gap-1">
          <svg className="w-4 h-4 text-ayura-terracotta" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Benefici Chiave
        </h4>
        <div className="flex flex-wrap gap-2 justify-center">
          {pkg.benefits.map((benefit, idx) => (
            <span
              key={idx}
              className="text-xs bg-ayura-cream text-ayura-neutral-dark px-3 py-1.5 rounded-full border border-ayura-terracotta/20"
            >
              {benefit}
            </span>
          ))}
        </div>
      </div>

      {/* Expandable Details */}
      <div className="mb-6">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full text-ayura-terracotta font-semibold flex items-center justify-center gap-2 hover:text-ayura-rust transition-colors"
        >
          <svg
            className={`w-5 h-5 transition-transform ${showDetails ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
          {showDetails ? 'Nascondi Dettagli' : 'Vedi Trattamenti Inclusi'}
        </button>

        <div
          className={`overflow-hidden transition-all duration-500 ${
            showDetails ? 'max-h-[1000px] mt-4' : 'max-h-0'
          }`}
        >
          {/* Treatments */}
          <div className="bg-ayura-cream/30 rounded-xl p-4 mb-4">
            <h5 className="font-semibold text-ayura-neutral-dark mb-3 text-sm">Sequenza del Viaggio:</h5>
            <div className="space-y-2">
              {pkg.treatments.map((treatment, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-ayura-terracotta rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ayura-neutral-dark">{treatment.name}</p>
                    <p className="text-xs text-ayura-neutral-dark/60">{treatment.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Includes */}
          <div className="bg-ayura-sage/10 rounded-xl p-4">
            <h5 className="font-semibold text-ayura-neutral-dark mb-2 text-sm">Include Anche:</h5>
            <ul className="space-y-1">
              {pkg.includes.map((item, idx) => (
                <li key={idx} className="text-xs text-ayura-neutral-dark/70 flex items-start gap-2">
                  <span className="text-ayura-terracotta mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={() => {
          const contactSection = document.getElementById('contatti')
          if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' })
          }
        }}
        className="w-full bg-gradient-to-r from-ayura-terracotta to-ayura-rust text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 group"
      >
        Prenota il Tuo Viaggio
        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>
    </div>
  )
}

export default function JourneyPackages() {
  return (
    <section id="viaggi" className="py-20 bg-gradient-to-b from-ayura-neutral-light to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-ayura-neutral-dark mb-4">
            Viaggi di Benessere
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ayura-terracotta to-ayura-gold mx-auto mb-6"></div>
          <p className="text-xl text-ayura-neutral-dark/70 max-w-3xl mx-auto">
            Esperienze complete che combinano più rituali in percorsi trasformativi.
            <br className="hidden sm:block" />
            Risparmia fino a €30 scegliendo un viaggio rispetto ai trattamenti singoli.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {journeyPackages.map((pkg, index) => (
            <JourneyPackageCard key={index} package={pkg} index={index} />
          ))}
        </div>

        {/* Custom Package CTA */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-ayura-rust/10 via-ayura-terracotta/10 to-ayura-amber/10 border-2 border-ayura-terracotta/30 rounded-3xl p-8 text-center">
          <h3 className="text-2xl font-bold text-ayura-neutral-dark mb-4">
            Crea il Tuo Viaggio Personalizzato
          </h3>
          <p className="text-ayura-neutral-dark/70 mb-6 max-w-2xl mx-auto">
            Preferisci combinare trattamenti specifici per le tue esigenze? Contattaci e creeremo insieme
            un percorso su misura per te, con un risparmio garantito sui trattamenti multipli.
          </p>
          <button
            onClick={() => {
              const contactSection = document.getElementById('contatti')
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' })
              }
            }}
            className="bg-ayura-terracotta text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-ayura-rust transition-all transform hover:scale-105 shadow-lg inline-flex items-center gap-2"
          >
            Richiedi Consulenza Personalizzata
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
