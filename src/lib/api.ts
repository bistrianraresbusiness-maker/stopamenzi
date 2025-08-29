import { supabase } from './supabase'
import type { Database } from './supabase'

type Vehicle = Database['public']['Tables']['vehicles']['Row']
type Document = Database['public']['Tables']['documents']['Row']

// Vehicle API functions
export const vehicleAPI = {
  // Get all vehicles for the current user
  async getVehicles(): Promise<Vehicle[]> {
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching vehicles:', error)
      throw new Error('Failed to fetch vehicles')
    }

    return data || []
  },

  // Get a single vehicle by ID
  async getVehicle(id: string): Promise<Vehicle | null> {
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching vehicle:', error)
      throw new Error('Failed to fetch vehicle')
    }

    return data
  },

  // Create a new vehicle
  async createVehicle(vehicle: {
    plate_number: string
    vin?: string
  }): Promise<Vehicle> {
    const { data, error } = await supabase
      .from('vehicles')
      .insert([vehicle])
      .select()
      .single()

    if (error) {
      console.error('Error creating vehicle:', error)
      throw new Error('Failed to create vehicle')
    }

    return data
  },

  // Update a vehicle
  async updateVehicle(id: string, updates: Partial<Vehicle>): Promise<Vehicle> {
    const { data, error } = await supabase
      .from('vehicles')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating vehicle:', error)
      throw new Error('Failed to update vehicle')
    }

    return data
  },

  // Delete a vehicle
  async deleteVehicle(id: string): Promise<void> {
    const { error } = await supabase
      .from('vehicles')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting vehicle:', error)
      throw new Error('Failed to delete vehicle')
    }
  }
}

// Document API functions
export const documentAPI = {
  // Get all documents for a vehicle
  async getDocuments(vehicleId: string): Promise<Document[]> {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('vehicle_id', vehicleId)
      .order('expiry_date', { ascending: true })

    if (error) {
      console.error('Error fetching documents:', error)
      throw new Error('Failed to fetch documents')
    }

    return data || []
  },

  // Get a single document by ID
  async getDocument(id: string): Promise<Document | null> {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching document:', error)
      throw new Error('Failed to fetch document')
    }

    return data
  },

  // Create a new document
  async createDocument(document: {
    type: string
    expiry_date: string
    vehicle_id: string
  }): Promise<Document> {
    const { data, error } = await supabase
      .from('documents')
      .insert([document])
      .select()
      .single()

    if (error) {
      console.error('Error creating document:', error)
      throw new Error('Failed to create document')
    }

    return data
  },

  // Update a document
  async updateDocument(id: string, updates: Partial<Document>): Promise<Document> {
    const { data, error } = await supabase
      .from('documents')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating document:', error)
      throw new Error('Failed to update document')
    }

    return data
  },

  // Delete a document
  async deleteDocument(id: string): Promise<void> {
    const { error } = await supabase
      .from('documents')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting document:', error)
      throw new Error('Failed to delete document')
    }
  },

  // Get expiring documents (for reminders)
  async getExpiringDocuments(daysThreshold: number = 30): Promise<Document[]> {
    const thresholdDate = new Date()
    thresholdDate.setDate(thresholdDate.getDate() + daysThreshold)

    const { data, error } = await supabase
      .from('documents')
      .select(`
        *,
        vehicles!inner(
          plate_number,
          users!inner(email)
        )
      `)
      .lte('expiry_date', thresholdDate.toISOString().split('T')[0])
      .gte('expiry_date', new Date().toISOString().split('T')[0])
      .order('expiry_date', { ascending: true })

    if (error) {
      console.error('Error fetching expiring documents:', error)
      throw new Error('Failed to fetch expiring documents')
    }

    return data || []
  }
}

// User API functions
export const userAPI = {
  // Get current user profile
  async getCurrentUser() {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return null
    }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) {
      console.error('Error fetching user profile:', error)
      return null
    }

    return data
  },

  // Update user profile
  async updateProfile(updates: { email?: string }) {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      throw new Error('User not authenticated')
    }

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', user.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating user profile:', error)
      throw new Error('Failed to update profile')
    }

    return data
  }
}

// Subscription API functions (for payments)
export const subscriptionAPI = {
  // Get current user's subscription
  async getCurrentSubscription() {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return null
    }

    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .single()

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
      console.error('Error fetching subscription:', error)
      throw new Error('Failed to fetch subscription')
    }

    return data
  },

  // Create a new subscription
  async createSubscription(subscription: {
    plan_type: string
    stripe_subscription_id?: string
    stripe_customer_id?: string
  }) {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      throw new Error('User not authenticated')
    }

    const { data, error } = await supabase
      .from('subscriptions')
      .insert([{
        user_id: user.id,
        status: 'active',
        ...subscription
      }])
      .select()
      .single()

    if (error) {
      console.error('Error creating subscription:', error)
      throw new Error('Failed to create subscription')
    }

    return data
  }
}
