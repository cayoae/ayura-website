import { useState, useEffect, useRef } from 'react'

const team = [
  {
    name: "Isabella",
    role: "Operatrice Ayurvedica Certificata",
    specialties: ["Abhyangam", "Pinda Sweda", "Massaggio a 4 Mani"],
    experience: "8+ anni di esperienza",
    certifications: [
      "Certificazione Ayurveda Kerala",
      "Master in Massaggio Ayurvedico",
      "Specializzazione Panchakarma"
    ],
    bio: "Con oltre 8 anni di esperienza nell'arte del massaggio ayurvedico, Isabella porta a ogni trattamento una profonda conoscenza delle tecniche tradizionali e un approccio personalizzato. La sua passione per il benessere olistico si riflette nella cura e nell'attenzione che dedica a ogni cliente.",
    quote: "Il massaggio ayurvedico non è solo una tecnica, è un viaggio di rinascita interiore."
  },
  {
    name: "Germana",
    role: "Operatrice Ayurvedica Certificata",
    specialties: ["Udvartana", "Kalari", "Massaggio a 4 Mani"],
    experience: "7+ anni di esperienza",
    certifications: [
      "Certificazione Ayurveda Kerala",
      "Specializzazione Massaggio Viso",
      "Formazione Marma Therapy"
    ],
    bio: "Germana combina la saggezza antica dell'Ayurveda con una sensibilità moderna verso le esigenze individuali. La sua competenza nel massaggio Kalari e nei trattamenti esfolianti la rende una professionista ricercata per chi desidera un'esperienza autentica e trasformativa.",
    quote: "Ogni tocco è un'opportunità per riconnettere corpo, mente e spirito."
  }
]

function TeamMember({ member, index, isReversed }) {
  const [isVisible, setIsVisible] = useState(false)
  const memberRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, index * 200)
        }
      },
      { threshold: 0.2 }
    )

    if (memberRef.current) {
      observer.observe(memberRef.current)
    }

    return () => {
      if (memberRef.current) {
        observer.unobserve(memberRef.current)
      }
    }
  }, [index])

  return (
    <div
      ref={memberRef}
      className={`grid md:grid-cols-2 gap-8 items-center transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${isReversed ? 'md:grid-flow-dense' : ''}`}
    >
      {/* Image/Avatar Placeholder */}
      <div className={`${isReversed ? 'md:col-start-2' : ''}`}>
        <div className="relative group">
          {/* Decorative background */}
          <div className="absolute inset-0 bg-gradient-to-br from-ayura-terracotta to-ayura-rust rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform"></div>

          {/* Avatar with initials (since we don't have photos) */}
          <div className="relative bg-ayura-cream rounded-3xl p-12 aspect-square flex flex-col items-center justify-center border-4 border-white shadow-2xl transform group-hover:scale-105 transition-transform">
            <div className="text-8xl font-bold text-ayura-terracotta mb-4">
              {member.name.charAt(0)}
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold text-ayura-neutral-dark mb-2">
                {member.name}
              </h3>
              <p className="text-ayura-terracotta font-medium">
                {member.role}
              </p>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl px-6 py-3 shadow-xl border-2 border-ayura-terracotta">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-ayura-amber fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-semibold text-ayura-neutral-dark">{member.experience}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={`${isReversed ? 'md:col-start-1 md:row-start-1' : ''}`}>
        {/* Specialties */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-ayura-terracotta mb-3 uppercase tracking-wide">
            Specializzazioni
          </h4>
          <div className="flex flex-wrap gap-2">
            {member.specialties.map((specialty, idx) => (
              <span
                key={idx}
                className="bg-ayura-terracotta/10 text-ayura-terracotta px-4 py-2 rounded-full text-sm font-medium border border-ayura-terracotta/20"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

        {/* Bio */}
        <p className="text-ayura-neutral-dark/80 leading-relaxed mb-6 text-lg">
          {member.bio}
        </p>

        {/* Quote */}
        <div className="bg-gradient-to-r from-ayura-cream/50 to-transparent border-l-4 border-ayura-terracotta pl-6 py-4 mb-6 italic">
          <p className="text-ayura-neutral-dark/90">
            "{member.quote}"
          </p>
        </div>

        {/* Certifications */}
        <div>
          <h4 className="text-sm font-semibold text-ayura-neutral-dark mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-ayura-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            Certificazioni
          </h4>
          <ul className="space-y-2">
            {member.certifications.map((cert, idx) => (
              <li key={idx} className="flex items-start gap-2 text-ayura-neutral-dark/70">
                <svg className="w-5 h-5 text-ayura-terracotta flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function Team() {
  return (
    <section className="py-20 bg-gradient-to-b from-ayura-cream/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-ayura-neutral-dark mb-4">
            Le Nostre Operatrici
          </h2>
          <div className="w-24 h-1 bg-ayura-terracotta mx-auto mb-6"></div>
          <p className="text-xl text-ayura-neutral-dark/70 max-w-3xl mx-auto">
            Incontra le esperte che trasformeranno la tua esperienza di benessere
            con passione, competenza e dedizione.
          </p>
        </div>

        {/* Team Members */}
        <div className="space-y-24">
          {team.map((member, index) => (
            <TeamMember
              key={index}
              member={member}
              index={index}
              isReversed={index % 2 !== 0}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center bg-white rounded-3xl p-12 shadow-xl border border-ayura-cream">
          <h3 className="text-3xl font-bold text-ayura-neutral-dark mb-4">
            Pronto a Iniziare il Tuo Viaggio di Benessere?
          </h3>
          <p className="text-lg text-ayura-neutral-dark/70 mb-8 max-w-2xl mx-auto">
            Isabella e Germana sono pronte ad accoglierti in un'esperienza di rinascita
            e armonia. Prenota oggi la tua sessione personalizzata.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById('contatti').scrollIntoView({ behavior: 'smooth' })}
              className="bg-ayura-terracotta text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-ayura-rust transition-all transform hover:scale-105 shadow-lg inline-flex items-center justify-center gap-2"
            >
              Prenota un Trattamento
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <a
              href="tel:3514497361"
              className="bg-white border-2 border-ayura-terracotta text-ayura-terracotta px-8 py-4 rounded-full font-semibold text-lg hover:bg-ayura-cream transition-all inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Chiamaci Ora
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
