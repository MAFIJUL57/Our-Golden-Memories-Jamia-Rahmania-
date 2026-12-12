-- ============================================================================
-- OUR GOLDEN MEMORIES — JAMIA RAHMANIA
-- Complete Supabase PostgreSQL Schema + Role-Based Access Control + RLS
-- ============================================================================
-- এই সম্পূর্ণ কোডটি কপি করে Supabase Dashboard -> SQL Editor-এ পেস্ট করে RUN করুন।
-- ============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. ADMIN ROLES TABLE (Super Admin & Editor Admin)
CREATE TABLE IF NOT EXISTS public.admin_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'editor')),
  batch_label TEXT,
  permissions JSONB NOT NULL DEFAULT '{"upload": true, "edit": true, "approve": true, "students": true}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. MEMORIES & GUESTBOOK TABLE (All Sections + Pending Approval Workflow)
CREATE TABLE IF NOT EXISTS public.memories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section TEXT NOT NULL CHECK (section IN (
    'classroom', 'teachers', 'friends', 'programs',
    'farewell', 'yearwise', 'special', 'guestbook'
  )),
  title TEXT NOT NULL,
  author_name TEXT NOT NULL,
  memory_date TEXT NOT NULL,
  content TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. MEDIA ITEMS TABLE (Photos, Videos & Audio-Only Album)
CREATE TABLE IF NOT EXISTS public.media_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  media_type TEXT NOT NULL CHECK (media_type IN ('photo', 'video', 'audio')),
  year TEXT NOT NULL DEFAULT '2026',
  audio_category TEXT CHECK (audio_category IN ('qirat', 'gojol', 'speech', 'other') OR audio_category IS NULL),
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT NOT NULL,
  storage_path TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. STUDENTS DIRECTORY TABLE
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  batch TEXT NOT NULL,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. SECURITY HELPER FUNCTIONS (Check Admin & Super Admin via JWT Email)
CREATE OR REPLACE FUNCTION public.is_any_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_roles
    WHERE lower(email) = lower(auth.jwt() ->> 'email')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_roles
    WHERE lower(email) = lower(auth.jwt() ->> 'email')
      AND role = 'super_admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 7. ENABLE ROW LEVEL SECURITY (RLS) ON ALL TABLES
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

-- 8. RLS POLICIES FOR admin_roles
CREATE POLICY "Admins can view admin roles"
  ON public.admin_roles FOR SELECT
  TO authenticated
  USING (public.is_any_admin());

CREATE POLICY "Only Super Admin can manage admin roles"
  ON public.admin_roles FOR ALL
  TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- 9. RLS POLICIES FOR memories
-- Public can read ONLY approved memories & guestbook entries
CREATE POLICY "Public can view approved memories"
  ON public.memories FOR SELECT
  TO anon, authenticated
  USING (status = 'approved' OR public.is_any_admin());

-- Anyone (students/visitors) can submit a memory in 'pending' status
CREATE POLICY "Anyone can submit pending memory"
  ON public.memories FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'pending' OR public.is_any_admin());

-- Admins can update/approve/edit memories
CREATE POLICY "Admins can update memories"
  ON public.memories FOR UPDATE
  TO authenticated
  USING (public.is_any_admin())
  WITH CHECK (public.is_any_admin());

-- Admins can delete memories
CREATE POLICY "Admins can delete memories"
  ON public.memories FOR DELETE
  TO authenticated
  USING (public.is_any_admin());

-- 10. RLS POLICIES FOR media_items
CREATE POLICY "Public can view media"
  ON public.media_items FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can insert media"
  ON public.media_items FOR INSERT
  TO authenticated
  WITH CHECK (public.is_any_admin());

CREATE POLICY "Admins can update media"
  ON public.media_items FOR UPDATE
  TO authenticated
  USING (public.is_any_admin());

CREATE POLICY "Admins can delete media"
  ON public.media_items FOR DELETE
  TO authenticated
  USING (public.is_any_admin());

-- 11. RLS POLICIES FOR students
CREATE POLICY "Public can view students"
  ON public.students FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage students"
  ON public.students FOR ALL
  TO authenticated
  USING (public.is_any_admin())
  WITH CHECK (public.is_any_admin());

-- 12. STORAGE BUCKET & POLICIES (memories-media)
INSERT INTO storage.buckets (id, name, public)
VALUES ('memories-media', 'memories-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Read Access for memories-media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'memories-media');

CREATE POLICY "Admins Can Upload to memories-media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'memories-media' AND public.is_any_admin());

CREATE POLICY "Admins Can Delete from memories-media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'memories-media' AND public.is_any_admin());

-- ============================================================================
-- প্রথম SUPER ADMIN যুক্ত করার কমান্ড (নিচের ইমেইল পরিবর্তন করে RUN করুন):
-- INSERT INTO public.admin_roles (email, role, batch_label)
-- VALUES ('your-admin-email@gmail.com', 'super_admin', 'Founding Batch');
-- ============================================================================
