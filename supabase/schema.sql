-- Users table (handled by Supabase Auth by default, but we can extend it)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text UNIQUE,
  name text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habits table
CREATE TABLE IF NOT EXISTS public.habits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  icon text,
  category text,
  color text,
  frequency text NOT NULL DEFAULT 'daily', -- 'daily' or 'weekly'
  goal_count integer DEFAULT 1,
  weekly_days jsonb DEFAULT '[]'::jsonb, -- for weekly habits: [1,3,5]
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  is_archived boolean DEFAULT false
);

-- Completions table
CREATE TABLE IF NOT EXISTS public.completions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id uuid REFERENCES public.habits ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  completed_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  date date NOT NULL, -- for grouping by day
  UNIQUE(habit_id, date)
);

-- Streaks table (updated via triggers or application logic)
CREATE TABLE IF NOT EXISTS public.streaks (
  habit_id uuid PRIMARY KEY REFERENCES public.habits ON DELETE CASCADE,
  current_streak integer DEFAULT 0,
  best_streak integer DEFAULT 0,
  last_completed date,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS Policies

-- Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Habits
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own habits" ON public.habits FOR ALL USING (auth.uid() = user_id);

-- Completions
ALTER TABLE public.completions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own completions" ON public.completions FOR ALL USING (auth.uid() = user_id);

-- Streaks
ALTER TABLE public.streaks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own streaks" ON public.streaks FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.habits WHERE habits.id = streaks.habit_id AND habits.user_id = auth.uid())
);
