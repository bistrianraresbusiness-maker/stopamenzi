/** @type {import('next').NextConfig} */
const nextConfig = {
  // For Supabase hosting
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
