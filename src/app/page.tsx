'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // For now, redirect to login since we don't have session management set up
    router.push('/auth/login')
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Evită Amenzi MVP</h1>
        <p className="text-gray-600">Se încarcă...</p>
      </div>
    </div>
  )
}
