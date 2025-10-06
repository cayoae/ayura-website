import { useState, useEffect } from 'react'

const testimonials = [
  {
    name: "Maria R.",
    treatment: "Massaggio Abhyangam",
    rating: 5,
    text: "Un'esperienza straordinaria! Isabella è molto professionale e attenta. Il massaggio Abhyangam mi ha regalato un profondo senso di pace e benessere. Lo consiglio vivamente!",
    date: "2 settimane fa"
  },
  {
    name: "Giulia C.",
    treatment: "Massaggio a 4 Mani",
    rating: 5,
    text: "Il massaggio a 4 mani è stato semplicemente magico. Isabella e Germana lavorano in perfetta armonia. Mi sono sentita completamente rinnovata. Un vero regalo per il corpo e la mente!",
    date: "1 mese fa"
  },
  {
    name: "Alessandro T.",
    treatment: "Massaggio Pinda Sweda",
    rating: 5,
    text: "Soffrivo di dolori muscolari cronici. Dopo il trattamento Pinda Sweda mi sono sentito rinato. L'ambiente è accogliente e le operatrici sono molto competenti. Tornerò sicuramente!",
    date: "3 settimane fa"
  },
  {
    name: "Francesca B.",
    treatment: "Massaggio Viso Kobido",
    rating: 5,
    text: "Il massaggio viso Kobido ha superato le mie aspettative. La pelle è visibilmente più tonica e luminosa. Un trattamento anti-aging naturale ed efficace. Fantastico!",
    date: "1 settimana fa"
  },
  {
    name: "Roberto M.",
    treatment: "Massaggio Kalari",
    rating: 5,
    text: "Ho scoperto Ayura per caso e sono felicissimo. Il massaggio Kalari ai piedi è stato rilassante e rigenerante. Personale gentile e preparato. Highly recommended!",
    date: "2 mesi fa"
  },
  {
    name: "Laura S.",
    treatment: "Udvartana",
    rating: 5,
    text: "Il trattamento Udvartana è incredibile! La pelle è morbidissima e levigata. Ho notato anche una riduzione della cellulite. Isabella è un'artista del benessere!",
    date: "3 settimane fa"
  }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToTestimonial = (index) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-ayura-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-ayura-neutral-dark mb-4">
            Le Esperienze dei Nostri Clienti
          </h2>
          <div className="w-24 h-1 bg-ayura-terracotta mx-auto mb-6"></div>
          <p className="text-xl text-ayura-neutral-dark/70 max-w-3xl mx-auto">
            Scopri cosa dicono le persone che hanno vissuto l'esperienza Ayura
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 min-h-[400px] flex flex-col justify-between">
            <div>
              {/* Rating Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-ayura-amber fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <div className="relative mb-8">
                <svg
                  className="absolute -top-4 -left-2 w-12 h-12 text-ayura-cream opacity-50"
                  fill="currentColor"
                  viewBox="0 0 32 32"
                >
                  <path d="M10 8c-3.314 0-6 2.686-6 6s2.686 6 6 6c1.657 0 3.157-.672 4.243-1.757L12 24h6l2-6c0-3.314-2.686-6-6-6H10zm14 0c-3.314 0-6 2.686-6 6s2.686 6 6 6c1.657 0 3.157-.672 4.243-1.757L26 24h6l2-6c0-3.314-2.686-6-6-6h-4z" />
                </svg>
                <p className="text-lg sm:text-xl text-ayura-neutral-dark/80 leading-relaxed text-center relative z-10 italic">
                  "{testimonials[currentIndex].text}"
                </p>
              </div>
            </div>

            {/* Author Info */}
            <div className="text-center border-t border-ayura-cream pt-6">
              <p className="font-semibold text-ayura-neutral-dark text-lg mb-1">
                {testimonials[currentIndex].name}
              </p>
              <p className="text-ayura-terracotta text-sm mb-2">
                {testimonials[currentIndex].treatment}
              </p>
              <p className="text-ayura-neutral-dark/50 text-sm">
                {testimonials[currentIndex].date}
              </p>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-ayura-terracotta hover:bg-ayura-terracotta hover:text-white transition-all transform hover:scale-110"
            aria-label="Testimonianza precedente"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-ayura-terracotta hover:bg-ayura-terracotta hover:text-white transition-all transform hover:scale-110"
            aria-label="Testimonianza successiva"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'w-8 bg-ayura-terracotta'
                    : 'w-2 bg-ayura-neutral-dark/20 hover:bg-ayura-neutral-dark/40'
                }`}
                aria-label={`Vai alla testimonianza ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-ayura-terracotta mb-2">500+</div>
            <div className="text-sm text-ayura-neutral-dark/70">Clienti Soddisfatti</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-ayura-terracotta mb-2">5.0</div>
            <div className="text-sm text-ayura-neutral-dark/70">Rating Medio</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-ayura-terracotta mb-2">8+</div>
            <div className="text-sm text-ayura-neutral-dark/70">Anni di Esperienza</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-ayura-terracotta mb-2">9</div>
            <div className="text-sm text-ayura-neutral-dark/70">Trattamenti Esclusivi</div>
          </div>
        </div>
      </div>
    </section>
  )
}
