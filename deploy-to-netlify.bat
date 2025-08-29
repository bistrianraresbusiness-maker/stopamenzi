@echo off
echo ========================================
echo Evită Amenzi MVP - Netlify Deployment
echo ========================================
echo.

echo Building for production...
call "C:\Program Files\nodejs\npm.cmd" run build

if %ERRORLEVEL% NEQ 0 (
    echo Build failed! Please check the errors above.
    pause
    exit /b 1
)

echo.
echo ✅ Build completed successfully!
echo.
echo 🚀 Next steps for Netlify deployment:
echo.
echo 1. Go to: https://app.netlify.com/
echo 2. Click "New site from Git"
echo 3. Connect your repository
echo 4. Set build command: npm run build
echo 5. Set publish directory: .next
echo 6. Add environment variables:
echo    - NEXT_PUBLIC_SUPABASE_URL
echo    - NEXT_PUBLIC_SUPABASE_ANON_KEY
echo    - NEXTAUTH_URL
echo    - NEXTAUTH_SECRET
echo.
echo 📖 See NETLIFY_DEPLOYMENT.md for detailed instructions
echo.
pause
