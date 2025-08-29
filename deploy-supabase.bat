@echo off
echo ========================================
echo Evită Amenzi MVP - Supabase Deployment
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
echo 🚀 Next steps for Supabase deployment:
echo.
echo 1. Install Supabase CLI: winget install Supabase.CLI
echo 2. Login: supabase login
echo 3. Link project: supabase link --project-ref jztfonscxjasgxsaldva
echo 4. Deploy functions:
echo    - supabase functions deploy auth-register
echo    - supabase functions deploy auth-login
echo 5. Deploy hosting: supabase hosting deploy
echo.
echo 📖 See SUPABASE_DEPLOYMENT.md for detailed instructions
echo.
echo 🌐 Your app will be available at:
echo    https://jztfonscxjasgxsaldva.supabase.co
echo.
pause
