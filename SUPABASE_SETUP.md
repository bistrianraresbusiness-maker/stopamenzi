# 🚀 Supabase Setup Guide for Evită Amenzi MVP

## 📋 Overview

This guide will help you set up Supabase for your Evită Amenzi MVP application, including authentication, database, and payment integration.

## 🎯 What We'll Set Up

- ✅ **Supabase Project** - Database and authentication
- ✅ **Database Schema** - Tables for users, vehicles, documents, subscriptions
- ✅ **Authentication** - Email/password auth with Row Level Security
- ✅ **Payment Integration** - Stripe integration for subscriptions
- ✅ **API Integration** - Replace mock data with real Supabase API

## 🔧 Step 1: Create Supabase Account

1. **Go to [supabase.com](https://supabase.com)**
2. **Click "Start your project"**
3. **Sign up with GitHub or email**
4. **Create a new organization** (if needed)

## 🏗️ Step 2: Create New Project

1. **Click "New Project"**
2. **Choose your organization**
3. **Project Details:**
   - **Name:** `evit-amenzi-mvp`
   - **Database Password:** Generate a strong password
   - **Region:** Choose closest to your users (e.g., West Europe)
4. **Click "Create new project"**
5. **Wait for setup to complete** (2-3 minutes)

## 🔑 Step 3: Get API Keys

1. **Go to Settings → API**
2. **Copy these values:**
   - **Project URL** (e.g., `https://your-project.supabase.co`)
   - **Anon public key** (starts with `eyJ...`)

## ⚙️ Step 4: Update Environment Variables

Update your `.env.local` file with the real values:

```bash
# Database (keep SQLite for local dev)
DATABASE_URL="file:./dev.db"

# NextAuth (keep for now)
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"
NEXTAUTH_URL="http://localhost:3000"

# Supabase (replace with your real values)
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

## 🗄️ Step 5: Set Up Database Schema

### Option A: Using Supabase Dashboard (Recommended)

1. **Go to SQL Editor in Supabase Dashboard**
2. **Create a new query**
3. **Copy and paste the content from `supabase/migrations/001_initial_schema.sql`**
4. **Click "Run"**

### Option B: Using Supabase CLI

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Push the migration
supabase db push
```

## 🔐 Step 6: Configure Authentication

1. **Go to Authentication → Settings**
2. **Configure Site URL:**
   - **Site URL:** `http://localhost:3000`
   - **Redirect URLs:** `http://localhost:3000/auth/callback`
3. **Email Templates (Optional):**
   - Customize welcome emails
   - Add your branding

## 💳 Step 7: Set Up Stripe for Payments

### Create Stripe Account

1. **Go to [stripe.com](https://stripe.com)**
2. **Sign up for a free account**
3. **Get your API keys from Dashboard**

### Configure Stripe in Supabase

1. **Go to Settings → API**
2. **Add Stripe keys to environment variables:**
   ```bash
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   ```

## 🚀 Step 8: Test the Setup

1. **Start your development server:**
   ```bash
   npm run dev
   ```

2. **Test authentication:**
   - Go to `http://localhost:3000`
   - Try to register a new user
   - Check if user appears in Supabase Dashboard

3. **Test database:**
   - Add a vehicle
   - Check if it appears in Supabase Dashboard

## 📊 Step 9: Monitor Your Application

### Supabase Dashboard Features

- **Table Editor** - View and edit data
- **SQL Editor** - Run custom queries
- **Authentication** - Manage users
- **Logs** - Monitor API calls
- **Storage** - File uploads (if needed)

### Useful Queries

```sql
-- View all users
SELECT * FROM auth.users;

-- View user profiles
SELECT * FROM public.users;

-- View vehicles with user info
SELECT v.*, u.email 
FROM public.vehicles v 
JOIN public.users u ON v.user_id = u.id;

-- View documents with vehicle info
SELECT d.*, v.plate_number 
FROM public.documents d 
JOIN public.vehicles v ON d.vehicle_id = v.id;
```

## 🔄 Step 10: Migration from SQLite to Supabase

Once Supabase is working, you can migrate from SQLite:

1. **Update database URL in `.env.local`:**
   ```bash
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
   ```

2. **Update Prisma schema to use PostgreSQL:**
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

3. **Run migrations:**
   ```bash
   npx prisma db push
   ```

## 🎨 Step 11: Payment Plans Setup

### Create Subscription Plans

1. **In Stripe Dashboard:**
   - Create products for different plans
   - Set up pricing (monthly/yearly)

2. **Plans to consider:**
   - **Free:** 1 vehicle, basic features
   - **Basic:** 5 vehicles, email reminders
   - **Premium:** Unlimited vehicles, SMS reminders, priority support

## 🛠️ Troubleshooting

### Common Issues

1. **"Invalid API key"**
   - Check your Supabase URL and anon key
   - Make sure you copied the correct values

2. **"RLS policy violation"**
   - Check Row Level Security policies
   - Ensure user is authenticated

3. **"Database connection failed"**
   - Check your database URL
   - Verify network connectivity

### Getting Help

- **Supabase Docs:** [supabase.com/docs](https://supabase.com/docs)
- **Discord Community:** [discord.gg/supabase](https://discord.gg/supabase)
- **GitHub Issues:** [github.com/supabase/supabase](https://github.com/supabase/supabase)

## 🎉 Next Steps

Once Supabase is set up:

1. **Replace mock data** with real Supabase API calls
2. **Implement payment flows** with Stripe
3. **Add real-time features** (document expiry notifications)
4. **Set up email notifications** for document reminders
5. **Deploy to production** (Vercel, Netlify, etc.)

## 📞 Support

If you need help with this setup:

1. **Check the troubleshooting section above**
2. **Review Supabase documentation**
3. **Join the Supabase Discord community**
4. **Create an issue in this repository**

---

**Happy coding! 🚗💨**
