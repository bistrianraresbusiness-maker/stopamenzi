@echo off
echo ========================================
echo Evită Amenzi MVP - Starting Application
echo ========================================
echo.

echo Setting environment variables...
set DATABASE_URL=file:./dev.db
set NEXTAUTH_SECRET=your-secret-key-here-change-in-production
set NEXTAUTH_URL=http://localhost:3000

echo Starting development server...
npm run dev

pause
