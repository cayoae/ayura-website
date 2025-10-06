import { useEffect } from 'react'
import FreshaBooking from './FreshaBooking'

export default function BookingModal({ isOpen, onClose, businessSlug }) {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-6xl h-[90vh] mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-gradient-to-r from-ayura-terracotta to-ayura-rust text-white px-6 py-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2C12 2 8 6 8 10C8 12 10 14 12 14C14 14 16 12 16 10C16 6 12 2 12 2Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 14C12 14 8 14 6 16C4 18 4 20 6 22C8 22 12 22 12 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 14C12 14 16 14 18 16C20 18 20 20 18 22C16 22 12 22 12 22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div>
              <h2 className="text-xl font-bold">Prenota il Tuo Rituale</h2>
              <p className="text-sm text-white/90">Scegli data, orario e trattamento</p>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="group p-2 hover:bg-white/20 rounded-full transition-all"
            aria-label="Chiudi"
          >
            <svg
              className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="h-[calc(100%-80px)] overflow-auto p-6">
          <FreshaBooking businessSlug={businessSlug} onClose={onClose} />
        </div>

        {/* Footer Helper */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ayura-neutral-light to-transparent p-4 pointer-events-none">
          <div className="text-center text-xs text-ayura-neutral-dark/60">
            <p>💳 Paga in sede • ⏰ Prenota 24/7 • 📱 Conferma istantanea</p>
          </div>
        </div>
      </div>
    </div>
  )
}
