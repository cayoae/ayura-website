import { useState, useEffect, useRef } from 'react'

const giftOptions = [
  {
    name: "Esperienza Relax",
    value: 50,
    description: "Perfetto per un massaggio Kalari o un trattamento viso",
    ideal: "Regalo ideale per un primo approccio al benessere ayurvedico",
    icon: "🎁"
  },
  {
    name: "Benessere Completo",
    value: 80,
    description: "Include massaggi corpo completi come Abhyangam o Pinda Sweda",
    ideal: "Per chi desidera un'esperienza di rinascita profonda",
    popular: true,
    icon: "✨"
  },
  {
    name: "Esperienza Premium",
    value: 120,
    description: "Il massaggio a 4 mani o pacchetti combinati",
    ideal: "Il regalo perfetto per occasioni speciali",
    premium: true,
    icon: "👑"
  },
  {
    name: "Importo Personalizzato",
    value: "custom",
    description: "Scegli tu l'importo del buono regalo",
    ideal: "Flessibilità totale per ogni esigenza",
    icon: "💝"
  }
]

function GiftCard({ gift, index, onSelect }) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, index * 100)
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
      className={`relative bg-gradient-to-br from-white to-ayura-cream rounded-2xl p-8 border-2 hover:border-ayura-terracotta transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${gift.premium ? 'border-ayura-gold ring-2 ring-ayura-gold/20' : 'border-ayura-cream'}`}
    >
      {/* Popular Badge */}
      {gift.popular && (
        <div className="absolute -top-3 right-8 bg-gradient-to-r from-ayura-terracotta to-ayura-rust text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg">
          ⭐ Più Scelto
        </div>
      )}

      {/* Premium Badge */}
      {gift.premium && (
        <div className="absolute -top-3 right-8 bg-gradient-to-r from-ayura-gold to-ayura-amber text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg">
          ✨ Premium
        </div>
      )}

      <div className="text-center">
        {/* Icon */}
        <div className="text-6xl mb-4">
          {gift.icon}
        </div>

        {/* Name */}
        <h3 className="text-2xl font-bold text-ayura-neutral-dark mb-2">
          {gift.name}
        </h3>

        {/* Value */}
        {gift.value !== "custom" ? (
          <div className="text-5xl font-bold text-ayura-terracotta mb-4">
            €{gift.value}
          </div>
        ) : (
          <div className="text-3xl font-bold text-ayura-terracotta mb-4">
            A Tua Scelta
          </div>
        )}

        {/* Description */}
        <p className="text-ayura-neutral-dark/70 mb-3 min-h-[60px]">
          {gift.description}
        </p>

        {/* Ideal For */}
        <div className="bg-ayura-cream/50 rounded-xl p-4 mb-6">
          <p className="text-sm text-ayura-neutral-dark/80 italic">
            {gift.ideal}
          </p>
        </div>

        {/* Select Button */}
        <button
          onClick={() => onSelect(gift)}
          className="w-full bg-ayura-terracotta text-white py-3 rounded-xl font-semibold hover:bg-ayura-rust transition-all transform hover:scale-105 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
        >
          Seleziona
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default function GiftCertificates() {
  const [selectedGift, setSelectedGift] = useState(null)

  const handleSelectGift = (gift) => {
    setSelectedGift(gift)
    // Scroll to contact form
    const contactSection = document.getElementById('contatti')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
      // Pre-fill the message
      setTimeout(() => {
        const messageField = document.querySelector('textarea[name="message"]')
        if (messageField && gift.value !== "custom") {
          messageField.value = `Vorrei acquistare il buono regalo "${gift.name}" del valore di €${gift.value}.`
        } else if (messageField) {
          messageField.value = `Vorrei acquistare un buono regalo personalizzato.`
        }
      }, 500)
    }
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-ayura-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-ayura-neutral-dark mb-4">
            Buoni Regalo
          </h2>
          <div className="w-24 h-1 bg-ayura-terracotta mx-auto mb-6"></div>
          <p className="text-xl text-ayura-neutral-dark/70 max-w-3xl mx-auto">
            Regala un'esperienza di benessere indimenticabile. I nostri buoni regalo
            sono il dono perfetto per ogni occasione speciale.
          </p>
        </div>

        {/* Gift Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {giftOptions.map((gift, index) => (
            <GiftCard
              key={index}
              gift={gift}
              index={index}
              onSelect={handleSelectGift}
            />
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-3xl p-12 shadow-xl border border-ayura-cream">
          <h3 className="text-3xl font-bold text-ayura-neutral-dark mb-8 text-center">
            Come Funziona
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-ayura-terracotta rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="text-xl font-semibold text-ayura-neutral-dark mb-3">
                Scegli l'Importo
              </h4>
              <p className="text-ayura-neutral-dark/70">
                Seleziona uno dei nostri buoni predefiniti o crea un importo personalizzato
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-ayura-terracotta rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="text-xl font-semibold text-ayura-neutral-dark mb-3">
                Acquista e Ricevi
              </h4>
              <p className="text-ayura-neutral-dark/70">
                Contattaci per completare l'acquisto. Riceverai il buono in formato digitale o stampabile
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-ayura-terracotta rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="text-xl font-semibold text-ayura-neutral-dark mb-3">
                Regala Benessere
              </h4>
              <p className="text-ayura-neutral-dark/70">
                Il destinatario potrà prenotare il suo trattamento preferito quando desidera
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 bg-ayura-cream/30 rounded-2xl p-6 border-l-4 border-ayura-terracotta">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 text-3xl">
                ℹ️
              </div>
              <div>
                <h4 className="font-semibold text-ayura-neutral-dark mb-2">
                  Informazioni Importanti
                </h4>
                <ul className="space-y-2 text-sm text-ayura-neutral-dark/70">
                  <li className="flex items-start gap-2">
                    <span className="text-ayura-terracotta mt-1">•</span>
                    <span>I buoni regalo sono validi per 12 mesi dalla data di acquisto</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-ayura-terracotta mt-1">•</span>
                    <span>Possono essere utilizzati per tutti i nostri trattamenti</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-ayura-terracotta mt-1">•</span>
                    <span>Disponibili in formato digitale per invio immediato via email</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-ayura-terracotta mt-1">•</span>
                    <span>Possibilità di personalizzare con un messaggio speciale</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-10">
            <button
              onClick={() => document.getElementById('contatti').scrollIntoView({ behavior: 'smooth' })}
              className="bg-ayura-terracotta text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-ayura-rust transition-all transform hover:scale-105 shadow-lg inline-flex items-center gap-2"
            >
              Acquista un Buono Regalo
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
