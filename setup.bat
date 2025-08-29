@echo off
echo ========================================
echo Evită Amenzi MVP - Setup Script
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js is not installed. Please install Node.js first:
    echo 1. Download from https://nodejs.org/
    echo 2. Or use: winget install OpenJS.NodeJS
    echo 3. Restart your terminal after installation
    pause
    exit /b 1
)

echo Node.js is installed!
echo.

echo Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Dependencies installed successfully!
echo.

echo Please create a .env.local file with the following content:
echo.
echo DATABASE_URL="postgresql://username:password@localhost:5432/evit_amenzi_mvp"
echo NEXTAUTH_SECRET="your-secret-key-here"
echo NEXTAUTH_URL="http://localhost:3000"
echo.

echo After creating the .env.local file, run:
echo npm run db:generate
echo npm run db:push
echo npm run dev
echo.

pause
