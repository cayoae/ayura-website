import { useState } from 'react'

export default function DownloadMenu() {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = () => {
    setIsDownloading(true)

    // Simulate download - In production, this would trigger actual PDF download
    // You can use libraries like jsPDF or pdfmake to generate PDFs dynamically
    // Or simply link to a pre-made PDF file
    setTimeout(() => {
      // Trigger download of pre-made PDF
      const link = document.createElement('a')
      link.href = '/assets/menu-trattamenti-ayura.pdf'
      link.download = 'Menu-Trattamenti-Ayura-Benessere.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      setIsDownloading(false)
    }, 800)
  }

  return (
    <div className="bg-gradient-to-br from-ayura-neutral-light to-white rounded-2xl p-8 border-2 border-ayura-cream hover:border-ayura-terracotta transition-all duration-300 shadow-lg hover:shadow-xl">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Icon */}
        <div className="flex-shrink-0">
          <div className="w-20 h-20 bg-gradient-to-br from-ayura-terracotta to-ayura-rust rounded-2xl flex items-center justify-center text-white shadow-lg">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 3v6a1 1 0 001 1h6M9 13h6M9 17h6" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-bold text-ayura-neutral-dark mb-2">
            Menu Completo dei Trattamenti
          </h3>
          <p className="text-ayura-neutral-dark/70 mb-4">
            Scarica il nostro menu completo in PDF con tutti i trattamenti, descrizioni dettagliate,
            durate e prezzi. Perfetto per consultarlo offline o condividerlo.
          </p>
          <ul className="text-sm text-ayura-neutral-dark/60 space-y-1 mb-4">
            <li className="flex items-center gap-2 justify-center md:justify-start">
              <svg className="w-4 h-4 text-ayura-terracotta flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>9 Rituali individuali con descrizioni complete</span>
            </li>
            <li className="flex items-center gap-2 justify-center md:justify-start">
              <svg className="w-4 h-4 text-ayura-terracotta flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>4 Viaggi di Benessere multi-trattamento</span>
            </li>
            <li className="flex items-center gap-2 justify-center md:justify-start">
              <svg className="w-4 h-4 text-ayura-terracotta flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Prezzi, benefici e durate per ogni servizio</span>
            </li>
          </ul>
        </div>

        {/* Download Button */}
        <div className="flex-shrink-0">
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="group bg-gradient-to-r from-ayura-terracotta to-ayura-rust text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
          >
            {isDownloading ? (
              <>
                <svg className="animate-spin w-6 h-6" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Download...</span>
              </>
            ) : (
              <>
                <svg className="w-6 h-6 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                </svg>
                <span>Scarica PDF</span>
              </>
            )}
          </button>
          <p className="text-xs text-ayura-neutral-dark/50 text-center mt-2">
            PDF · 2.4 MB
          </p>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 pt-6 border-t border-ayura-cream/50">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-ayura-neutral-dark/60">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-ayura-amber" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>Aggiornato: Dicembre 2024</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-ayura-sage" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
            <span>Italiano & English</span>
          </div>
        </div>
      </div>
    </div>
  )
}
