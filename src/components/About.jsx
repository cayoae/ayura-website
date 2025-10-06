export default function About() {
  return (
    <section id="chi-siamo" className="py-20 bg-ayura-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-ayura-neutral-dark mb-6">
              Benvenuti in Ayura
            </h2>
            <div className="w-24 h-1 bg-ayura-terracotta mb-8"></div>

            <div className="space-y-6 text-lg text-ayura-neutral-dark/80 leading-relaxed">
              <p>
                <span className="font-semibold text-ayura-terracotta">Ayura</span> è un luogo di{' '}
                <span className="italic">tranquillità e rinascita</span>, dove il benessere prende forma
                attraverso l'antica arte del massaggio ayurvedico.
              </p>

              <p>
                Guidate da <span className="font-semibold">Isabella e Germana</span>, operatrici
                esperte e appassionate, offriamo un viaggio di rinascita interiore che connette{' '}
                <span className="font-semibold">corpo, mente e anima</span>.
              </p>

              <p>
                La nostra filosofia si basa sui principi millenari dell'Ayurveda, la scienza
                della vita che considera l'essere umano nella sua totalità. Ogni trattamento
                è personalizzato per riequilibrare le energie vitali e promuovere il benessere
                naturale.
              </p>

              <div className="bg-white/50 p-6 rounded-xl border-l-4 border-ayura-terracotta mt-8">
                <p className="text-ayura-neutral-dark font-medium italic">
                  "Rilassa corpo, mente e anima. Un viaggio di rinascita interiore.
                  Dedicati un momento solo per te."
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-ayura-terracotta rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-ayura-neutral-dark mb-1">Operatrici Esperte</h3>
                  <p className="text-sm text-ayura-neutral-dark/70">
                    Professioniste certificate in tecniche ayurvediche tradizionali
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-ayura-terracotta rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-ayura-neutral-dark mb-1">Solo su Appuntamento</h3>
                  <p className="text-sm text-ayura-neutral-dark/70">
                    Lun-Sab 10:00-18:00, per garantirti attenzione dedicata
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-ayura-terracotta rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-ayura-neutral-dark mb-1">Approccio Olistico</h3>
                  <p className="text-sm text-ayura-neutral-dark/70">
                    Trattamenti che curano corpo, mente e spirito
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-ayura-terracotta rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-ayura-neutral-dark mb-1">Nel Cuore di Roma</h3>
                  <p className="text-sm text-ayura-neutral-dark/70">
                    Facilmente raggiungibile in Via Borghesiana
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image/Logo */}
          <div className="relative">
            <div className="bg-gradient-to-br from-ayura-terracotta to-ayura-rust rounded-3xl p-12 flex items-center justify-center">
              <img
                src="/assets/logo.png"
                alt="Ayura Logo"
                className="w-full max-w-md drop-shadow-2xl"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-ayura-amber/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-ayura-terracotta/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
