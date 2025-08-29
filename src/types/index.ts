export interface User {
  id: string
  email: string
  createdAt: Date
  updatedAt: Date
}

export interface Vehicle {
  id: string
  plateNumber: string
  vin?: string
  userId: string
  createdAt: Date
  updatedAt: Date
  user?: User
  documents?: Document[]
}

export interface Document {
  id: string
  type: DocumentType
  expiryDate: Date
  vehicleId: string
  createdAt: Date
  updatedAt: Date
  vehicle?: Vehicle
}

export type DocumentType = 'RCA' | 'ITP' | 'ROVINIETA'

export interface ExpiryStatus {
  status: 'expired' | 'critical' | 'warning' | 'good'
  daysUntilExpiry: number
}

// NextAuth types
declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
    }
  }

  interface User {
    id: string
    email: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
  }
}
