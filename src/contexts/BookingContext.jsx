import { createContext, useContext, useState } from 'react'
import BookingModal from '../components/BookingModal'

const BookingContext = createContext()

export function BookingProvider({ children }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [businessSlug, setBusinessSlug] = useState('ayura-benessere-roma')

  const openBooking = (slug) => {
    if (slug) setBusinessSlug(slug)
    setIsModalOpen(true)
  }

  const closeBooking = () => {
    setIsModalOpen(false)
  }

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking, isModalOpen }}>
      {children}
      <BookingModal
        isOpen={isModalOpen}
        onClose={closeBooking}
        businessSlug={businessSlug}
      />
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider')
  }
  return context
}
