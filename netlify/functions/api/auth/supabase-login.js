const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const supabase = createClient(supabaseUrl, supabaseAnonKey)

exports.handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  }

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    }
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    }
  }

  try {
    const body = JSON.parse(event.body)
    const { email, password } = body

    // Basic validation
    if (!email || !password) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Email și parola sunt obligatorii' })
      }
    }

    // Login user with Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      console.error('Supabase login error:', error)
      return {
        statusCode: 401,
        headers,
        body: JSON.stringify({ error: error.message || 'Email sau parolă incorectă' })
      }
    }

    if (data.user) {
      console.log('User logged in successfully:', data.user.email)
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          message: 'Autentificare reușită!',
          user: {
            id: data.user.id,
            email: data.user.email
          },
          session: data.session
        })
      }
    }

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Eroare neașteptată la autentificare' })
    }

  } catch (error) {
    console.error('Login error:', error)
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Eroare internă a serverului' })
    }
  }
}
