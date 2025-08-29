'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AddVehiclePage() {
  const [plateNumber, setPlateNumber] = useState('')
  const [vin, setVin] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/vehicles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plateNumber, vin: vin || undefined }),
      })

      if (response.ok) {
        router.push('/dashboard')
      } else {
        const data = await response.json()
        setError(data.error || 'A apărut o eroare la adăugarea vehiculului')
      }
    } catch (error) {
      setError('A apărut o eroare. Încearcă din nou.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Navigation Header */}
      <nav className="glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <h1 className="text-xl font-semibold text-white">Adaugă Vehicul</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass-card p-8 rounded-2xl animate-fade-in-up">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Adaugă un vehicul nou
            </h2>
            <p className="text-gray-400">
              Completează informațiile despre vehiculul tău
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="plateNumber" className="block text-sm font-medium text-gray-300 mb-2">
                Număr de înmatriculare *
              </label>
              <input
                id="plateNumber"
                type="text"
                value={plateNumber}
                onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                required
                className="input-modern w-full"
                placeholder="ex: TM-99-ABC"
                maxLength={10}
              />
              <p className="text-xs text-gray-500 mt-1">
                Format: XX-99-XXX sau X-999-XXX
              </p>
            </div>

            <div>
              <label htmlFor="vin" className="block text-sm font-medium text-gray-300 mb-2">
                Număr de șasiu (VIN)
              </label>
              <input
                id="vin"
                type="text"
                value={vin}
                onChange={(e) => setVin(e.target.value.toUpperCase())}
                className="input-modern w-full"
                placeholder="ex: 1HGBH41JXMN109186"
                maxLength={17}
              />
              <p className="text-xs text-gray-500 mt-1">
                Opțional - 17 caractere alfanumerice
              </p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <div className="flex space-x-4">
              <Link
                href="/dashboard"
                className="flex-1 px-4 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors text-center"
              >
                Anulează
              </Link>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 btn-primary"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Se adaugă...</span>
                  </div>
                ) : (
                  'Adaugă Vehicul'
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Info Section */}
        <div className="mt-6 glass-card p-6 rounded-2xl animate-fade-in-up">
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Informații importante
              </h3>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• Numărul de înmatriculare este obligatoriu</li>
                <li>• VIN-ul este opțional dar recomandat</li>
                <li>• Poți adăuga documentele după crearea vehiculului</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
