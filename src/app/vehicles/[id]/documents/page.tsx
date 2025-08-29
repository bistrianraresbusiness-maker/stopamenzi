'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { format, differenceInDays } from 'date-fns'
import { ro } from 'date-fns/locale'

interface Vehicle {
  id: string
  plateNumber: string
  vin?: string
}

interface Document {
  id: string
  type: 'RCA' | 'ITP' | 'ROVINIETA'
  expiryDate: string
}

export default function VehicleDocumentsPage({ params }: { params: { id: string } }) {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [documents, setDocuments] = useState<Document[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newDocument, setNewDocument] = useState({
    type: 'RCA' as 'RCA' | 'ITP' | 'ROVINIETA',
    expiryDate: ''
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const router = useRouter()

  useEffect(() => {
    fetchVehicleAndDocuments()
  }, [router, params.id])

  const fetchVehicleAndDocuments = async () => {
    try {
      // Fetch vehicle details
      const vehicleResponse = await fetch(`/api/vehicles/${params.id}`)
      if (vehicleResponse.ok) {
        const vehicleData = await vehicleResponse.json()
        setVehicle(vehicleData)
      }

      // Fetch documents
      const documentsResponse = await fetch(`/api/documents?vehicleId=${params.id}`)
      if (documentsResponse.ok) {
        const documentsData = await documentsResponse.json()
        setDocuments(documentsData)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newDocument,
          vehicleId: params.id,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'A apărut o eroare')
      } else {
        setNewDocument({ type: 'RCA', expiryDate: '' })
        setShowAddForm(false)
        fetchVehicleAndDocuments()
      }
    } catch (error) {
      setError('A apărut o eroare. Încearcă din nou.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getExpiryStatus = (expiryDate: string) => {
    const daysUntilExpiry = differenceInDays(new Date(expiryDate), new Date())
    
    if (daysUntilExpiry < 0) return 'expired'
    if (daysUntilExpiry <= 15) return 'critical'
    if (daysUntilExpiry <= 30) return 'warning'
    return 'good'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'expired':
        return 'bg-red-100 text-red-800'
      case 'critical':
        return 'bg-red-100 text-red-800'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800'
      case 'good':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'expired':
        return 'Expirat'
      case 'critical':
        return 'Expiră în curând'
      case 'warning':
        return 'Expiră în 30 zile'
      case 'good':
        return 'Valid'
      default:
        return 'Necunoscut'
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Se încarcă...</p>
      </div>
    )
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Vehiculul nu a fost găsit</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto py-6 px-4">
        <div className="mb-6">
          <button
            onClick={() => router.push('/dashboard')}
            className="text-blue-600 hover:text-blue-800 mb-4 flex items-center space-x-2 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Înapoi la dashboard</span>
          </button>
          
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Documente pentru {vehicle.plateNumber}
                </h1>
                {vehicle.vin && (
                  <p className="text-gray-600 text-sm">VIN: {vehicle.vin}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Documente</h2>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  showAddForm 
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
                }`}
              >
                {showAddForm ? 'Anulează' : 'Adaugă document'}
              </button>
            </div>
          </div>

          {showAddForm && (
            <div className="px-6 py-4 border-b border-gray-200">
              <form onSubmit={handleAddDocument} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                      Tip document *
                    </label>
                    <select
                      id="type"
                      value={newDocument.type}
                      onChange={(e) => setNewDocument({ ...newDocument, type: e.target.value as 'RCA' | 'ITP' | 'ROVINIETA' })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="RCA">RCA</option>
                      <option value="ITP">ITP</option>
                      <option value="ROVINIETA">Rovinietă</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                      Data expirării *
                    </label>
                    <input
                      type="date"
                      id="expiryDate"
                      value={newDocument.expiryDate}
                      onChange={(e) => setNewDocument({ ...newDocument, expiryDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                {error && (
                  <div className="text-red-600 text-sm">{error}</div>
                )}

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Anulează
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Se adaugă...' : 'Adaugă document'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="px-6 py-4">
            {documents.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                Nu sunt documente adăugate pentru acest vehicul.
              </p>
            ) : (
              <div className="space-y-4">
                {documents.map((doc) => {
                  const status = getExpiryStatus(doc.expiryDate)
                  return (
                    <div key={doc.id} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{doc.type}</h3>
                        <p className="text-sm text-gray-600">
                          Expiră la: {format(new Date(doc.expiryDate), 'dd MMMM yyyy', { locale: ro })}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(status)}`}>
                        {getStatusText(status)}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
