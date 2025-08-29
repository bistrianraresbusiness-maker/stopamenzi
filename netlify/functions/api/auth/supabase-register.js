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

    if (password.length < 6) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Parola trebuie să aibă cel puțin 6 caractere' })
      }
    }

    // Register user with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.URL || 'https://your-site.netlify.app'}/auth/callback`
      }
    })

    if (error) {
      console.error('Supabase registration error:', error)
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: error.message || 'Eroare la înregistrare' })
      }
    }

    if (data.user) {
      console.log('User registered successfully:', data.user.email)
      return {
        statusCode: 201,
        headers,
        body: JSON.stringify({
          message: 'Cont creat cu succes! Verifică email-ul pentru confirmare.',
          user: {
            id: data.user.id,
            email: data.user.email
          }
        })
      }
    }

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Eroare neașteptată la înregistrare' })
    }

  } catch (error) {
    console.error('Registration error:', error)
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Eroare internă a serverului' })
    }
  }
}
