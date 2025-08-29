# 🚀 Supabase Hosting Deployment Guide

## 📋 Prerequisites
- Supabase account (you have this ready)
- Supabase project: `jztfonscxjasgxsaldva`
- Git repository with your code
- Supabase CLI installed

## 🔧 Step-by-Step Deployment

### 1. **Install Supabase CLI**

```bash
# Windows (using winget)
winget install Supabase.CLI

# Or using npm
npm install -g supabase
```

### 2. **Login to Supabase CLI**

```bash
supabase login
```

### 3. **Link Your Project**

```bash
supabase link --project-ref jztfonscxjasgxsaldva
```

### 4. **Build Your Application**

```bash
npm run build
```

### 5. **Deploy Edge Functions**

```bash
# Deploy authentication functions
supabase functions deploy auth-register
supabase functions deploy auth-login
```

### 6. **Deploy to Supabase Hosting**

```bash
# Deploy your static site
supabase hosting deploy
```

## 🌐 **Alternative: Deploy via Supabase Dashboard**

### **Option A: Manual Upload**
1. **Go to:** https://supabase.com/dashboard/project/jztfonscxjasgxsaldva
2. **Click "Hosting"** in the left sidebar
3. **Click "Deploy"**
4. **Upload your `out` folder** (after running `npm run build`)

### **Option B: Git Integration**
1. **Connect your Git repository** to Supabase
2. **Configure build settings:**
   - **Build command:** `npm run build`
   - **Output directory:** `out`
   - **Node version:** `18`

## 🔧 **Environment Variables**

Set these in your Supabase project dashboard:

1. **Go to:** Settings → Environment Variables
2. **Add:**
   ```bash
   SITE_URL=https://your-project-ref.supabase.co
   SUPABASE_URL=https://jztfonscxjasgxsaldva.supabase.co
   SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp6dGZvbnNjeGphc2d4c2FsZHZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0OTQ1ODYsImV4cCI6MjA3MjA3MDU4Nn0.XOP7IsHZL_Ryo771YLj9ED-auMMWpOA1wvKIkRBAwDc
   ```

## 🔐 **Update Authentication Settings**

1. **Go to:** Authentication → Settings
2. **Update Site URL:** `https://your-project-ref.supabase.co`
3. **Add Redirect URLs:** `https://your-project-ref.supabase.co/auth/callback`

## 📁 **Project Structure for Supabase**

```
your-project/
├── supabase/
│   ├── config.toml          # Supabase configuration
│   ├── functions/
│   │   ├── auth-register/   # Registration function
│   │   └── auth-login/      # Login function
│   └── migrations/          # Database migrations
├── src/                     # Your Next.js app
├── out/                     # Built static files
└── package.json
```

## 🚀 **Deployment Commands**

### **Quick Deploy Script**
Create a `deploy-supabase.bat` file:

```batch
@echo off
echo Building for Supabase...
call "C:\Program Files\nodejs\npm.cmd" run build

echo Deploying to Supabase...
supabase functions deploy auth-register
supabase functions deploy auth-login
supabase hosting deploy

echo Deployment complete!
pause
```

### **Manual Steps**
```bash
# 1. Build the app
npm run build

# 2. Deploy functions
supabase functions deploy auth-register
supabase functions deploy auth-login

# 3. Deploy hosting
supabase hosting deploy
```

## 🔍 **Testing Your Deployment**

1. **Visit your Supabase hosting URL**
2. **Test registration** with a real email
3. **Test login** functionality
4. **Check Supabase Dashboard** for new users

## 📊 **Monitoring**

- **Supabase Dashboard:** Monitor database, auth, and hosting
- **Function Logs:** Check edge function performance
- **Analytics:** Built-in with Supabase hosting

## 🔒 **Security Features**

- **Automatic HTTPS** with Supabase hosting
- **Row Level Security (RLS)** in database
- **JWT authentication** with Supabase Auth
- **Edge functions** for serverless API

## 🎯 **Advantages of Supabase Hosting**

✅ **Integrated ecosystem** - Database, Auth, and Hosting in one place
✅ **Automatic scaling** - No server management needed
✅ **Global CDN** - Fast loading worldwide
✅ **Built-in security** - HTTPS, RLS, JWT
✅ **Real-time features** - WebSocket connections
✅ **Edge functions** - Serverless API endpoints
✅ **Free tier** - Generous limits for MVP

## 🆘 **Troubleshooting**

### **Build Errors**
- Check Node.js version (use 18)
- Verify all dependencies are installed
- Check for TypeScript errors

### **Function Errors**
- Check function logs in Supabase dashboard
- Verify environment variables are set
- Test functions locally with `supabase functions serve`

### **Authentication Issues**
- Verify redirect URLs in Supabase settings
- Check email confirmation settings
- Ensure CORS is properly configured

## 📱 **Custom Domain (Optional)**

1. **Go to:** Supabase Dashboard → Hosting
2. **Click "Add custom domain"**
3. **Configure DNS** as instructed
4. **Update authentication redirect URLs**

## 🎉 **Success Checklist**

- [ ] Supabase CLI installed and logged in
- [ ] Project linked to Supabase
- [ ] Application builds successfully
- [ ] Edge functions deployed
- [ ] Static site deployed
- [ ] Environment variables set
- [ ] Authentication settings updated
- [ ] Registration works
- [ ] Login works
- [ ] Users appear in Supabase dashboard

## 🚀 **Your App URL**

After deployment, your app will be available at:
`https://jztfonscxjasgxsaldva.supabase.co`

**Your Evită Amenzi MVP is now ready for production on Supabase!** 🎉
