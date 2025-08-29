'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState, useEffect } from 'react'

interface Vehicle {
  id: string
  plateNumber: string
  vin?: string
  documents?: Document[]
}

interface Document {
  id: string
  type: string
  expiryDate: Date
}

export default function Dashboard() {
  const router = useRouter()
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // For now, we'll use mock data since API isn't ready
    const mockVehicles: Vehicle[] = [
      {
        id: '1',
        plateNumber: 'TM-99-ABC',
        vin: '1HGBH41JXMN109186',
        documents: []
      },
      {
        id: '2',
        plateNumber: 'B-123-ABC',
        vin: '2T1BURHE0JC123456',
        documents: []
      },
      {
        id: '3',
        plateNumber: 'CJ-45-DEF',
        vin: '3VWDX7AJ5DM123789',
        documents: []
      }
    ]

    setVehicles(mockVehicles)
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="glass-card p-8 rounded-2xl text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
          <p className="text-gray-300">Se încarcă...</p>
        </div>
      </div>
    )
  }

  // For now, always show the dashboard

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Navigation Header */}
      <nav className="glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold gradient-text">Evită Amenzi</h1>
              <span className="text-sm text-gray-400">MVP 2025</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-300">
                Bună, utilizator
              </span>
              <button
                onClick={() => router.push('/auth/login')}
                className="btn-primary text-sm"
              >
                Deconectare
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-white mb-2">
            Dashboard Vehicule
          </h2>
          <p className="text-gray-400">
            Gestionează-ți vehiculele și documentele importante
          </p>
        </div>

        {/* Add Vehicle Button */}
        <div className="mb-8 animate-fade-in-up">
          <Link
            href="/vehicles/add"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Adaugă Vehicul</span>
          </Link>
        </div>

        {/* Vehicles Grid */}
        {vehicles.length === 0 ? (
          <div className="glass-card p-12 rounded-2xl text-center animate-fade-in-up">
            <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Nu ai vehicule încă
            </h3>
            <p className="text-gray-400 mb-6">
              Adaugă primul tău vehicul pentru a începe să gestionezi documentele
            </p>
            <Link href="/vehicles/add" className="btn-primary">
              Adaugă Primul Vehicul
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                         {vehicles.map((vehicle: Vehicle, index: number) => (
              <div
                key={vehicle.id}
                className="glass-card p-6 rounded-2xl animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Vehicle Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {vehicle.plateNumber}
                      </h3>
                      {vehicle.vin && (
                        <p className="text-sm text-gray-400">
                          VIN: {vehicle.vin}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Documents Section */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-gray-300 uppercase tracking-wide">
                    Documente
                  </h4>
                  
                  {/* RCA */}
                  <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-sm text-white">RCA</span>
                    </div>
                    <span className="status-pending">În așteptare</span>
                  </div>

                  {/* ITP */}
                  <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm text-white">ITP</span>
                    </div>
                    <span className="status-pending">În așteptare</span>
                  </div>

                  {/* Rovinietă */}
                  <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-white">Rovinietă</span>
                    </div>
                    <span className="status-pending">În așteptare</span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-6">
                  <Link
                    href={`/vehicles/${vehicle.id}/documents`}
                    className="w-full btn-primary text-center block"
                  >
                    Gestionează Documente
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Section */}
        <div className="mt-12 glass-card p-6 rounded-2xl animate-fade-in-up">
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                API în dezvoltare
              </h3>
              <p className="text-gray-400">
                Funcționalitatea completă pentru gestionarea documentelor va fi disponibilă în curând. 
                Pentru moment, poți adăuga vehicule și vizualiza structura aplicației.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
