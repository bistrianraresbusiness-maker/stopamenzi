# 🚀 Netlify Deployment Guide

## 📋 Prerequisites
- Netlify account (you have this ready)
- Supabase project configured
- Git repository with your code

## 🔧 Step-by-Step Deployment

### 1. **Prepare Your Repository**
Make sure your code is in a Git repository (GitHub, GitLab, or Bitbucket).

### 2. **Connect to Netlify**

#### Option A: Deploy from Git (Recommended)
1. **Go to:** https://app.netlify.com/
2. **Click "New site from Git"**
3. **Choose your Git provider** (GitHub, GitLab, etc.)
4. **Select your repository**
5. **Configure build settings:**
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
   - **Node version:** `18`

#### Option B: Manual Upload
1. **Run locally:** `npm run build`
2. **Upload the `out` folder** to Netlify

### 3. **Configure Environment Variables**

In your Netlify dashboard, go to **Site settings** → **Environment variables** and add:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://jztfonscxjasgxsaldva.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp6dGZvbnNjeGphc2d4c2FsZHZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0OTQ1ODYsImV4cCI6MjA3MjA3MDU4Nn0.XOP7IsHZL_Ryo771YLj9ED-auMMWpOA1wvKIkRBAwDc
NEXTAUTH_URL=https://your-site-name.netlify.app
NEXTAUTH_SECRET=your-production-secret-key-change-this
```

### 4. **Update Supabase Settings**

1. **Go to:** https://supabase.com/dashboard/project/jztfonscxjasgxsaldva
2. **Click "Authentication"** → **"Settings"**
3. **Update Site URL:** `https://your-site-name.netlify.app`
4. **Add Redirect URLs:** `https://your-site-name.netlify.app/auth/callback`

### 5. **Deploy Functions**

The Netlify functions are already configured in the `netlify/functions/` directory.

### 6. **Test Your Deployment**

1. **Visit your Netlify URL**
2. **Test registration** with a real email
3. **Test login** functionality
4. **Check Supabase Dashboard** for new users

## 🔍 Troubleshooting

### Build Errors
- **Node version:** Make sure you're using Node 18
- **Dependencies:** Run `npm install` locally first
- **Environment variables:** Double-check all variables are set

### Function Errors
- **Check Netlify function logs** in the dashboard
- **Verify Supabase credentials** are correct
- **Test functions locally** with Netlify CLI

### Authentication Issues
- **Check Supabase redirect URLs** are correct
- **Verify email confirmation** settings
- **Check CORS settings** in Supabase

## 📱 Custom Domain (Optional)

1. **Go to:** Netlify Dashboard → **Domain settings**
2. **Add custom domain**
3. **Update Supabase redirect URLs** with your custom domain
4. **Update environment variables** with your custom domain

## 🔒 Security Notes

- **Change NEXTAUTH_SECRET** to a strong random string
- **Enable HTTPS** (automatic with Netlify)
- **Set up proper CORS** in Supabase if needed
- **Consider rate limiting** for production

## 📊 Monitoring

- **Netlify Analytics:** Built-in with Netlify
- **Supabase Dashboard:** Monitor database usage
- **Function logs:** Check Netlify function performance

## 🎯 Success Checklist

- [ ] Site deploys without errors
- [ ] Registration works
- [ ] Login works
- [ ] Users appear in Supabase
- [ ] All pages load correctly
- [ ] Mobile responsive
- [ ] Environment variables set
- [ ] Supabase redirect URLs updated

## 🆘 Support

If you encounter issues:
1. **Check Netlify build logs**
2. **Check Supabase logs**
3. **Test locally first**
4. **Verify all environment variables**

Your app should now be ready for production deployment! 🚀
