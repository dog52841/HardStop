# HardStop - Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to initialize

3. Go to **SQL Editor** and run this migration:

```sql
-- =============================================
-- HARDSTOP DATABASE SCHEMA
-- Run this in Supabase SQL Editor
-- =============================================

-- Users profile table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Subscription
  subscription_status TEXT DEFAULT 'free' CHECK (subscription_status IN ('free', 'pro_monthly', 'pro_yearly')),
  subscription_expires_at TIMESTAMPTZ,
  platform TEXT CHECK (platform IN ('android', 'ios')),
  store_transaction_id TEXT,
  
  -- Settings
  enforcement_mode TEXT DEFAULT 'soft' CHECK (enforcement_mode IN ('soft', 'hard', 'nuclear')),
  
  -- Stats
  current_streak INT DEFAULT 0,
  longest_streak INT DEFAULT 0,
  total_time_saved_minutes INT DEFAULT 0
);

-- Blocked apps/categories
CREATE TABLE IF NOT EXISTS public.blocked_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  
  item_type TEXT NOT NULL CHECK (item_type IN ('category', 'app')),
  item_identifier TEXT NOT NULL,
  item_name TEXT,
  
  -- Schedule (Pro only)
  schedule_enabled BOOLEAN DEFAULT FALSE,
  schedule_start_time TIME,
  schedule_end_time TIME,
  schedule_days INT[],
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily logs (for streak + time saved)
CREATE TABLE IF NOT EXISTS public.daily_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  log_date DATE NOT NULL,
  
  blocks_triggered INT DEFAULT 0,
  overrides_used INT DEFAULT 0,
  time_saved_minutes INT DEFAULT 0,
  
  UNIQUE(user_id, log_date)
);

-- Override attempts (friction data)
CREATE TABLE IF NOT EXISTS public.override_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  blocked_item_id UUID REFERENCES public.blocked_items(id) ON DELETE CASCADE,
  
  attempt_at TIMESTAMPTZ DEFAULT NOW(),
  friction_type TEXT CHECK (friction_type IN ('delay', 'breathing', 'reason')),
  friction_completed BOOLEAN DEFAULT FALSE,
  reason_text TEXT,
  outcome TEXT CHECK (outcome IN ('blocked', 'allowed'))
);

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocked_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.override_attempts ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage own blocked items" ON public.blocked_items
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own logs" ON public.daily_logs
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own override attempts" ON public.override_attempts
  FOR ALL USING (auth.uid() = user_id);

-- =============================================
-- TRIGGER: Auto-create profile on signup
-- =============================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

4. Go to **Settings → API** and copy:
   - Project URL (looks like `https://xxxxx.supabase.co`)
   - `anon public` key

5. Update `src/lib/supabase.ts` with your keys:
```typescript
const SUPABASE_URL = 'YOUR_PROJECT_URL';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
```

### 3. Run the App
```bash
# Start Expo development server
npm start

# Or directly on Android
npm run android
```

---

## Google Play Billing Setup

### 1. Create In-App Products in Play Console

Go to **Google Play Console → Your App → Monetize → Products → Subscriptions**

Create these two subscriptions:

| Product ID | Price | Billing Period |
|------------|-------|----------------|
| `hardstop_pro_monthly` | ₹449/month ($4.99) | Monthly |
| `hardstop_pro_yearly` | ₹2,499/year ($29.99) | Yearly |

### 2. Configure Backend Webhook (Optional but Recommended)

Create a Supabase Edge Function to handle Play Store webhooks:

1. Install Supabase CLI: `npm install -g supabase`
2. Run `supabase functions new validate-purchase`
3. Deploy with `supabase functions deploy validate-purchase`

---

## Android Permissions

The app requires these permissions for blocking:

### Usage Access Permission
Required to detect which app is in the foreground.

**Manual Setup:**
1. Open Android Settings
2. Go to Apps → Special App Access → Usage Access
3. Enable for HardStop

### Overlay Permission
Required to show the friction overlay.

**Manual Setup:**
1. Open Android Settings
2. Go to Apps → Special App Access → Display over other apps
3. Enable for HardStop

### Setting Up Native Module (For Production)

For actual app blocking to work on Android, you need to:

1. Run `npx expo prebuild` to generate native code
2. Add the UsageStatsManager service in `android/app/src/main/java/`
3. Add the Overlay service

This is the most complex part and requires native Android development.

---

## Project Structure

```
HardStop/
├── app/                      # Expo Router screens
│   ├── _layout.tsx           # Root layout
│   ├── index.tsx             # Welcome screen
│   ├── home.tsx              # Daily driver screen
│   ├── paywall.tsx           # Subscription screen
│   ├── settings.tsx          # Settings
│   └── onboarding/
│       ├── pick-addiction.tsx
│       └── choose-mode.tsx
│
├── src/
│   ├── components/           # UI Components
│   │   ├── ui/               # Design system
│   │   ├── AddictionCard.tsx
│   │   ├── ModeSelector.tsx
│   │   ├── StreakCounter.tsx
│   │   ├── TimeSaved.tsx
│   │   └── FrictionOverlay.tsx  # THE CORE PRODUCT
│   │
│   └── lib/
│       ├── theme.ts          # Design tokens
│       ├── constants.ts      # App constants
│       ├── store.ts          # Zustand state
│       └── supabase.ts       # Supabase client
│
└── docs/
    └── README.txt            # Original spec
```

---

## Deployment Checklist

### Before Play Store Submission

- [ ] Update `app.json` with final package name
- [ ] Create app icon and splash screen
- [ ] Set up Google Play Billing products
- [ ] Configure Supabase Edge Function for purchase validation
- [ ] Test subscription flow on real device
- [ ] Create privacy policy and terms of service
- [ ] Prepare App Store screenshots and description
- [ ] Set up Firebase Crashlytics (optional)

### ASO Keywords to Target

- quit scrolling
- phone addiction
- app blocker
- stop gaming
- screen time blocker
- digital detox
- phone detox
- break phone addiction

---

## Support

If you hit issues:
1. Check the terminal for errors
2. Search StackOverflow
3. Check Expo docs: https://docs.expo.dev
4. Check Supabase docs: https://supabase.com/docs

---

**Built for one purpose: make you uncomfortable enough to stop scrolling.**
