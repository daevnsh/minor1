-- Create database schema for crop disease prediction system

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  farm_name TEXT,
  location TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crop types table
CREATE TABLE IF NOT EXISTS public.crop_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  scientific_name TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Disease types table
CREATE TABLE IF NOT EXISTS public.disease_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  scientific_name TEXT,
  description TEXT,
  severity_levels TEXT[] DEFAULT ARRAY['Low', 'Medium', 'High', 'Critical'],
  symptoms TEXT[],
  causes TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Disease analysis results table
CREATE TABLE IF NOT EXISTS public.disease_analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  crop_type_id UUID REFERENCES public.crop_types(id),
  detected_disease_id UUID REFERENCES public.disease_types(id),
  confidence_score DECIMAL(5,4) CHECK (confidence_score >= 0 AND confidence_score <= 1),
  severity_level TEXT,
  analysis_metadata JSONB, -- Store AI model details, processing time, etc.
  location_data JSONB, -- GPS coordinates, weather data, etc.
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Treatment recommendations table
CREATE TABLE IF NOT EXISTS public.treatment_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  disease_type_id UUID NOT NULL REFERENCES public.disease_types(id),
  severity_level TEXT NOT NULL,
  treatment_type TEXT NOT NULL, -- 'chemical', 'organic', 'cultural', 'biological'
  treatment_name TEXT NOT NULL,
  description TEXT,
  application_method TEXT,
  dosage TEXT,
  frequency TEXT,
  duration TEXT,
  precautions TEXT[],
  cost_estimate DECIMAL(10,2),
  effectiveness_rating INTEGER CHECK (effectiveness_rating >= 1 AND effectiveness_rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Analysis history for tracking trends
CREATE TABLE IF NOT EXISTS public.analysis_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  analysis_id UUID NOT NULL REFERENCES public.disease_analyses(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL, -- 'created', 'viewed', 'treated', 'resolved'
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crop_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disease_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disease_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.treatment_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analysis_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "profiles_delete_own" ON public.profiles FOR DELETE USING (auth.uid() = id);

-- RLS Policies for crop_types (public read, admin write)
CREATE POLICY "crop_types_select_all" ON public.crop_types FOR SELECT TO authenticated USING (true);

-- RLS Policies for disease_types (public read, admin write)
CREATE POLICY "disease_types_select_all" ON public.disease_types FOR SELECT TO authenticated USING (true);

-- RLS Policies for disease_analyses
CREATE POLICY "disease_analyses_select_own" ON public.disease_analyses FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "disease_analyses_insert_own" ON public.disease_analyses FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "disease_analyses_update_own" ON public.disease_analyses FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "disease_analyses_delete_own" ON public.disease_analyses FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for treatment_recommendations (public read, admin write)
CREATE POLICY "treatment_recommendations_select_all" ON public.treatment_recommendations FOR SELECT TO authenticated USING (true);

-- RLS Policies for analysis_history
CREATE POLICY "analysis_history_select_own" ON public.analysis_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "analysis_history_insert_own" ON public.analysis_history FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_disease_analyses_user_id ON public.disease_analyses(user_id);
CREATE INDEX IF NOT EXISTS idx_disease_analyses_created_at ON public.disease_analyses(created_at);
CREATE INDEX IF NOT EXISTS idx_analysis_history_user_id ON public.analysis_history(user_id);
CREATE INDEX IF NOT EXISTS idx_analysis_history_analysis_id ON public.analysis_history(analysis_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for profiles table
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
