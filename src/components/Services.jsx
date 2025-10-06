import { useState, useEffect, useRef } from 'react'
import DownloadMenu from './DownloadMenu'

// Elegant SVG Icon Component
function ServiceIcon({ type }) {
  const icons = {
    lotus: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2C12 2 8 6 8 10C8 12 10 14 12 14C14 14 16 12 16 10C16 6 12 2 12 2Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14C12 14 8 14 6 16C4 18 4 20 6 22C8 22 12 22 12 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14C12 14 16 14 18 16C20 18 20 20 18 22C16 22 12 22 12 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    water: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2.69L17.66 8.35C20.78 11.47 20.78 16.53 17.66 19.65C14.54 22.77 9.46 22.77 6.34 19.65C3.22 16.53 3.22 11.47 6.34 8.35L12 2.69Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    sparkle: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19 5L19.5 7L21.5 7.5L19.5 8L19 10L18.5 8L16.5 7.5L18.5 7L19 5Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    herb: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M7 20C7 20 10 16 10 12C10 8 7 4 7 4" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M17 20C17 20 14 16 14 12C14 8 17 4 17 4" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 4V20" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="2" strokeWidth="1.5"/>
      </svg>
    ),
    hand: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M18 11V6C18 4.89543 17.1046 4 16 4C14.8954 4 14 4.89543 14 6V11" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 10V5C14 3.89543 13.1046 3 12 3C10.8954 3 10 3.89543 10 5V10" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 10V6C10 4.89543 9.10457 4 8 4C6.89543 4 6 4.89543 6 6V14C6 17.3137 8.68629 20 12 20C15.3137 20 18 17.3137 18 14V11" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    fourHands: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="8" cy="8" r="4" strokeWidth="1.5"/>
        <circle cx="16" cy="16" r="4" strokeWidth="1.5"/>
        <path d="M10 10L14 14" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    face: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" strokeWidth="1.5"/>
        <path d="M8 14C8 14 9 16 12 16C15 16 16 14 16 14" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="9" cy="10" r="1" fill="currentColor"/>
        <circle cx="15" cy="10" r="1" fill="currentColor"/>
      </svg>
    ),
    meditation: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 3C12 3 8 5 8 8C8 10 9.5 11.5 12 11.5C14.5 11.5 16 10 16 8C16 5 12 3 12 3Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
        <path d="M8 18L10 21" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 18L14 21" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 16V18" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    spa: (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2C9.38 2 7 3.37 7 7C7 10.25 12 15 12 15C12 15 17 10.25 17 7C17 3.37 14.62 2 12 2Z" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M7 13C5 14 4 15.5 4 17.5C4 19.43 5.57 21 7.5 21H16.5C18.43 21 20 19.43 20 17.5C20 15.5 19 14 17 13" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  };

  return (
    <div className="text-ayura-terracotta mb-4 group-hover:scale-110 group-hover:text-ayura-rust transition-all duration-300">
      {icons[type] || icons.lotus}
    </div>
  );
}

const services = [
  {
    title: "Rituale di Equilibrio",
    subtitle: "Abhyangam",
    description: "Un viaggio attraverso la sapienza millenaria dell'Ayurveda. Oli medicati caldi accarezzano il corpo con movimenti ritmici, sciogliendo tensioni profonde e risvegliando l'energia vitale. Un'esperienza che unisce corpo, mente e spirito in perfetta armonia.",
    duration: "60-90 min",
    price: "Da €70",
    benefits: ["Riduce stress profondo", "Migliora circolazione", "Detossifica l'organismo"],
    popular: true,
    iconType: "lotus",
    journey: "Inizia con un momento di accoglienza e consulenza personalizzata, seguito dal massaggio con oli ayurvedici selezionati per il tuo dosha, concludendo con un rilassamento guidato."
  },
  {
    title: "Rituale dell'Acqua",
    subtitle: "Neerabhyangam",
    description: "Come un ruscello di montagna che purifica e rigenera, questo rituale linfodrenante ayurvedico risveglia i canali energetici, eliminando ristagni e donando una leggerezza eterea al corpo.",
    duration: "60 min",
    price: "Da €65",
    benefits: ["Drenaggio linfatico profondo", "Riduce gonfiore", "Energizza"],
    iconType: "water",
    journey: "Un preludio di respirazione consapevole apre i canali energetici, seguito da tecniche linfodrenanti che seguono il flusso naturale del corpo."
  },
  {
    title: "Rituale della Pelle Radiosa",
    subtitle: "Udvartana & Udgharshana",
    description: "Polveri ayurvediche pregiate danzano sulla pelle, esfoliando delicatamente e rivelando la luminosità nascosta. Un'esperienza sensoriale che scolpisce, tonifica e dona nuova vita alla pelle.",
    duration: "75 min",
    price: "Da €75",
    benefits: ["Effetto anti-cellulite", "Esfoliazione profonda", "Tonificazione"],
    popular: true,
    iconType: "sparkle",
    journey: "Inizia con un massaggio preparatorio, seguito dall'applicazione di polveri ayurvediche con movimenti vigorosi, terminando con oli nutrienti che sigillano i benefici."
  },
  {
    title: "Rituale delle Erbe Calde",
    subtitle: "Pinda Sweda",
    description: "Sacchetti di tela colmi di erbe medicinali, riscaldati e tamponati sul corpo con movimenti danzanti. Il calore penetra in profondità, sciogliendo dolori antichi e tensioni radicate, mentre il profumo delle erbe avvolge i sensi.",
    duration: "75 min",
    price: "Da €80",
    benefits: ["Rilassa muscoli profondi", "Allevia dolori articolari", "Rigenerante"],
    iconType: "herb",
    journey: "Preparazione con oli caldi seguita dall'applicazione ritmica dei sacchetti di erbe, alternando calore e pressione per un effetto profondamente terapeutico."
  },
  {
    title: "Rituale dei Guerrieri",
    subtitle: "Kalari",
    description: "Dalla tradizione marziale del Kerala nasce questa tecnica potente che lavora sui punti marma, i centri energetici vitali. Per mani o piedi, un viaggio che riequilibra l'intero sistema attraverso pressioni precise e consapevoli.",
    duration: "45 min",
    price: "Da €50",
    benefits: ["Riequilibra energia vitale", "Riduce tensioni", "Clarità mentale"],
    iconType: "hand",
    journey: "Dopo una breve meditazione di centratura, pressioni precise sui punti marma liberano blocchi energetici, culminando in un profondo stato di rilassamento."
  },
  {
    title: "Sinfonia del Benessere",
    subtitle: "Massaggio a 4 Mani",
    description: "Due terapiste, un'unica danza. Quattro mani si muovono in perfetta sincronia creando una sinfonia di sensazioni. Un'esperienza che trascende il massaggio tradizionale, trasportandoti in uno stato di abbandono totale dove il tempo si dissolve.",
    duration: "60 min",
    price: "Da €120",
    benefits: ["Esperienza sensoriale unica", "Relax totale", "Armonia profonda"],
    popular: true,
    premium: true,
    iconType: "fourHands",
    journey: "Un preludio musicale prepara i sensi, seguito dalla coreografia sincronizzata delle quattro mani che avvolgono il corpo in onde di benessere."
  },
  {
    title: "Rituale della Giovinezza",
    subtitle: "Kobido",
    description: "L'arte antica del lifting giapponese incontra la maestria contemporanea. 47 movimenti precisi scolpiscono, tonificano e illuminano il viso, risvegliando la naturale bellezza e riducendo i segni del tempo con delicatezza estrema.",
    duration: "50 min",
    price: "Da €60",
    benefits: ["Effetto anti-aging", "Tonifica muscoli facciali", "Luminosità immediata"],
    iconType: "face",
    journey: "Inizia con la pulizia e preparazione della pelle, seguita dalla sequenza rituale di 47 movimenti Kobido, terminando con maschere naturali nutrienti."
  },
  {
    title: "Rituale del Viso Splendente",
    subtitle: "Mukhabhyangam",
    description: "La saggezza ayurvedica dedicata al viso. Oli preziosi e movimenti circolari donano luminosità immediata, dissolvendo tensioni del viso e segni di stanchezza. Un momento di pura bellezza e rinascita.",
    duration: "45 min",
    price: "Da €55",
    benefits: ["Riduce tensioni facciali", "Pelle radiosa", "Effetto ringiovanente"],
    iconType: "meditation",
    journey: "Dopo la detersione rituale, oli ayurvedici caldi vengono massaggiati seguendo i meridiani energetici del viso, includendo anche collo e décolleté."
  },
  {
    title: "Rituale dell'Hammam",
    subtitle: "Tradizione Marocchina",
    description: "Un viaggio sensoriale nel cuore del Marocco. Sapone nero ancestrale prepara la pelle, seguito dall'esfoliazione vigorosa con il guanto kessa. La pelle emerge morbida come seta, purificata e rinnovata.",
    duration: "60 min",
    price: "Da €65",
    benefits: ["Esfoliazione totale", "Pelle vellutata", "Purificazione profonda"],
    iconType: "spa",
    journey: "Il calore apre i pori, il sapone nero ammorbidisce, il guanto kessa esfolia, e gli oli d'argan concludono questo viaggio purificante."
  }
]

function ServiceCard({ service, index }) {
  const [isVisible, setIsVisible] = useState(false)
  const [showJourney, setShowJourney] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, index * 100) // Stagger animation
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
      className={`group bg-ayura-neutral-light rounded-2xl p-6 border border-ayura-cream hover:border-ayura-terracotta transition-all duration-500 relative ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${service.premium ? 'ring-2 ring-ayura-gold/30' : ''}`}
      style={{
        transform: isVisible ? 'translateY(0)' : 'translateY(32px)',
      }}
    >
      {/* Popular Badge */}
      {service.popular && (
        <div className="absolute -top-3 -right-3 bg-gradient-to-r from-ayura-terracotta to-ayura-rust text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg transform rotate-3 group-hover:rotate-6 transition-transform">
          Più Richiesto
        </div>
      )}

      {/* Premium Badge */}
      {service.premium && (
        <div className="absolute -top-3 -left-3 bg-gradient-to-r from-ayura-gold to-ayura-amber text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg">
          Premium
        </div>
      )}

      {/* Icon */}
      <ServiceIcon type={service.iconType} />

      <div className="mb-4">
        <h3 className="text-2xl font-semibold text-ayura-neutral-dark mb-1 group-hover:text-ayura-terracotta transition-colors">
          {service.title}
        </h3>
        {service.subtitle && (
          <p className="text-sm text-ayura-terracotta/70 font-medium italic mb-3">
            {service.subtitle}
          </p>
        )}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 bg-ayura-terracotta/10 text-ayura-terracotta px-3 py-1 rounded-full text-sm font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {service.duration}
          </span>
          <span className="inline-flex items-center gap-1 bg-ayura-sage/20 text-ayura-neutral-dark px-3 py-1 rounded-full text-sm font-bold">
            {service.price}
          </span>
        </div>
      </div>

      <p className="text-ayura-neutral-dark/70 mb-4 leading-relaxed min-h-[100px]">
        {service.description}
      </p>

      {/* Journey Details - Expandable */}
      {service.journey && (
        <div className="mb-4">
          <button
            onClick={() => setShowJourney(!showJourney)}
            className="text-ayura-terracotta text-sm font-semibold flex items-center gap-1 hover:text-ayura-rust transition-colors"
          >
            <svg
              className={`w-4 h-4 transition-transform ${showJourney ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
            {showJourney ? 'Nascondi' : 'Scopri'} il Viaggio
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              showJourney ? 'max-h-96 mt-3' : 'max-h-0'
            }`}
          >
            <div className="bg-ayura-cream/30 p-4 rounded-xl border-l-4 border-ayura-terracotta">
              <p className="text-sm text-ayura-neutral-dark/80 leading-relaxed italic">
                {service.journey}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3 mb-6">
        <p className="text-sm font-semibold text-ayura-neutral-dark flex items-center gap-1">
          <svg className="w-4 h-4 text-ayura-terracotta" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Benefici:
        </p>
        <div className="flex flex-wrap gap-2">
          {service.benefits.map((benefit, idx) => (
            <span
              key={idx}
              className="text-xs bg-ayura-cream text-ayura-neutral-dark px-3 py-1.5 rounded-full border border-ayura-cream hover:border-ayura-terracotta transition-colors"
            >
              {benefit}
            </span>
          ))}
        </div>
      </div>

      {/* Book Button */}
      <button
        onClick={() => {
          const contactSection = document.getElementById('contatti')
          if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' })
            // Pre-select the service in the form
            setTimeout(() => {
              const serviceSelect = document.querySelector('select[name="service"]')
              if (serviceSelect) {
                serviceSelect.value = service.title
              }
            }, 500)
          }
        }}
        className="w-full bg-ayura-terracotta text-white py-3 rounded-xl font-semibold hover:bg-ayura-rust transition-all transform hover:scale-[1.02] shadow-md hover:shadow-lg flex items-center justify-center gap-2 group/btn"
      >
        Prenota Ora
        <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>
    </div>
  )
}

export default function Services() {
  return (
    <section id="servizi" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-ayura-neutral-dark mb-4">
            I Nostri Servizi
          </h2>
          <div className="w-24 h-1 bg-ayura-terracotta mx-auto mb-6"></div>
          <p className="text-xl text-ayura-neutral-dark/70 max-w-3xl mx-auto">
            Scopri la nostra selezione di massaggi e trattamenti ayurvedici,
            ciascuno pensato per donare benessere e armonia.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* Download PDF Menu */}
        <div className="mt-16 max-w-5xl mx-auto">
          <DownloadMenu />
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-gradient-to-r from-ayura-cream/50 to-ayura-neutral-light border-l-4 border-ayura-terracotta rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-ayura-terracotta rounded-full flex items-center justify-center text-white text-xl">
              💡
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ayura-neutral-dark mb-2">
                Non sai quale trattamento scegliere?
              </h3>
              <p className="text-ayura-neutral-dark/70 mb-4">
                Ogni persona è unica e merita un approccio personalizzato. Contattaci per una consulenza
                gratuita e scopri quale trattamento ayurvedico è più adatto alle tue esigenze.
              </p>
              <button
                onClick={() => document.getElementById('contatti').scrollIntoView({ behavior: 'smooth' })}
                className="bg-ayura-terracotta text-white px-6 py-3 rounded-full font-semibold hover:bg-ayura-rust transition-all transform hover:scale-105 shadow-md inline-flex items-center gap-2"
              >
                Richiedi Consulenza Gratuita
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
