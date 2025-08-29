Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Evită Amenzi MVP - Starting Application" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Setting environment variables..." -ForegroundColor Yellow
$env:DATABASE_URL = "file:./dev.db"
$env:NEXTAUTH_SECRET = "your-secret-key-here-change-in-production"
$env:NEXTAUTH_URL = "http://localhost:3000"
$env:NEXT_PUBLIC_SUPABASE_URL = "https://jztfonscxjasgxsaldva.supabase.co"
$env:NEXT_PUBLIC_SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp6dGZvbnNjeGphc2d4c2FsZHZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0OTQ1ODYsImV4cCI6MjA3MjA3MDU4Nn0.XOP7IsHZL_Ryo771YLj9ED-auMMWpOA1wvKIkRBAwDc"

Write-Host "Starting development server..." -ForegroundColor Green
npm run dev

Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
