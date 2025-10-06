import { useState, useEffect } from 'react'

export default function FreshaBooking({ businessSlug = 'ayura-benessere-roma', onClose }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate iframe loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  // Fresha widget URL structure
  // Replace 'ayura-benessere-roma' with your actual Fresha business slug once created
  const freshaUrl = `https://www.fresha.com/book-now/${businessSlug}`

  return (
    <div className="fresha-booking-container h-full flex flex-col">
      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 bg-white flex flex-col items-center justify-center z-10">
          <div className="animate-breathing mb-4">
            <svg className="w-16 h-16 text-ayura-terracotta" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2C12 2 8 6 8 10C8 12 10 14 12 14C14 14 16 12 16 10C16 6 12 2 12 2Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 14C12 14 8 14 6 16C4 18 4 20 6 22C8 22 12 22 12 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 14C12 14 16 14 18 16C20 18 20 20 18 22C16 22 12 22 12 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="text-ayura-neutral-dark font-medium">Caricamento prenotazioni...</p>
          <p className="text-sm text-ayura-neutral-dark/60 mt-2">Preparando il tuo viaggio di benessere</p>
        </div>
      )}

      {/* Fresha Iframe */}
      <iframe
        src={freshaUrl}
        width="100%"
        height="100%"
        frameBorder="0"
        className="fresha-iframe rounded-lg"
        title="Prenota il tuo trattamento Ayura"
        allow="payment"
        onLoad={() => setIsLoading(false)}
      />

      {/* Helper Text */}
      <div className="mt-4 text-center text-sm text-ayura-neutral-dark/60">
        <p>
          Prenotazioni sicure tramite{' '}
          <a
            href="https://www.fresha.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ayura-terracotta hover:text-ayura-rust underline"
          >
            Fresha
          </a>
        </p>
      </div>
    </div>
  )
}
