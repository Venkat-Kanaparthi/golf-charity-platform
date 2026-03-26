-- Run this in your Supabase SQL Editor

-- Users Table (Extends Supabase Auth Users)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT UNIQUE,
  stripe_customer_id TEXT,
  subscription_status TEXT DEFAULT 'inactive',
  charity_id UUID,
  charity_contribution_percent INTEGER DEFAULT 10 CHECK (charity_contribution_percent >= 10 AND charity_contribution_percent <= 100),
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" 
ON public.users FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
ON public.users FOR UPDATE USING (auth.uid() = id);

-- Charities Table
CREATE TABLE public.charities (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  website_url TEXT,
  logo_url TEXT,
  total_donated NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.charities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view charities" ON public.charities FOR SELECT USING (true);
-- Admin only for insert/update/delete

-- Scores Table (1-45, Max 5 per user)
CREATE TABLE public.scores (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  score INTEGER CHECK (score >= 1 AND score <= 45),
  date_played DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.scores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own scores" ON public.scores FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own scores" ON public.scores FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own scores" ON public.scores FOR DELETE USING (auth.uid() = user_id);

-- Draws
CREATE TABLE public.draws (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  draw_date TIMESTAMPTZ NOT NULL,
  winning_numbers INTEGER[5],
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'completed')),
  jackpot_amount NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.draws ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view draws" ON public.draws FOR SELECT USING (true);

-- Entries (User's tickets)
CREATE TABLE public.entries (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  draw_id UUID REFERENCES public.draws(id) ON DELETE CASCADE,
  numbers INTEGER[5] NOT NULL,
  matches INTEGER DEFAULT 0,
  is_winner BOOLEAN DEFAULT false,
  prize_tier INTEGER,
  prize_amount NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own entries" ON public.entries FOR SELECT USING (auth.uid() = user_id);

-- Winnings (Proof of payment)
CREATE TABLE public.winnings (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  entry_id UUID REFERENCES public.entries(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  proof_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'paid')),
  amount NUMERIC NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.winnings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own winnings" ON public.winnings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own winnings (upload proof)" ON public.winnings FOR UPDATE USING (auth.uid() = user_id);

-- Function to handle new user auth setup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically add a record to our users table when auth.users is populated
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
