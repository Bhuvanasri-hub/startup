
/*
# CareerForge AI — Full Database Schema

## Overview
Complete multi-user schema for CareerForge AI career development platform.

## Tables Created
1. profiles — Extended user profile data linked to auth.users
2. skills — Master skills catalog
3. user_skills — Skills associated with a user profile
4. courses — Learning courses catalog
5. enrollments — User course enrollments
6. roadmaps — AI-generated career roadmaps per user
7. projects — Project recommendations catalog
8. user_projects — Projects associated with a user
9. resume_analysis — AI resume analysis results per user
10. interview_history — Mock interview session records
11. certificates — User certificates/achievements
12. notifications — In-app notifications
13. payments — Payment/subscription records
14. contact_messages — Contact form submissions

## Security
- RLS enabled on all tables
- Authenticated users can only access their own data
- Owner columns default to auth.uid()
*/

-- ============================================
-- PROFILES
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  avatar_url text,
  bio text,
  phone text,
  location text,
  college text,
  degree text,
  branch text,
  graduation_year int,
  cgpa numeric(4,2),
  github_url text,
  linkedin_url text,
  portfolio_url text,
  resume_url text,
  career_goal text,
  experience_level text DEFAULT 'fresher',
  resume_score int DEFAULT 0,
  profile_completion int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_profile" ON profiles;
CREATE POLICY "delete_own_profile" ON profiles FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- SKILLS CATALOG
-- ============================================
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  category text NOT NULL,
  icon text,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone_select_skills" ON skills;
CREATE POLICY "anyone_select_skills" ON skills FOR SELECT
  TO anon, authenticated USING (true);

-- ============================================
-- USER SKILLS
-- ============================================
CREATE TABLE IF NOT EXISTS user_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  skill_name text NOT NULL,
  proficiency int DEFAULT 0 CHECK (proficiency >= 0 AND proficiency <= 100),
  category text,
  verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_user_skills" ON user_skills;
CREATE POLICY "select_own_user_skills" ON user_skills FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_user_skills" ON user_skills;
CREATE POLICY "insert_own_user_skills" ON user_skills FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_user_skills" ON user_skills;
CREATE POLICY "update_own_user_skills" ON user_skills FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_user_skills" ON user_skills;
CREATE POLICY "delete_own_user_skills" ON user_skills FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- COURSES CATALOG
-- ============================================
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text,
  level text DEFAULT 'beginner',
  duration_hours int,
  instructor text,
  thumbnail_url text,
  course_url text,
  platform text,
  is_free boolean DEFAULT true,
  rating numeric(3,2) DEFAULT 0,
  enrolled_count int DEFAULT 0,
  tags text[],
  created_at timestamptz DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone_select_courses" ON courses;
CREATE POLICY "anyone_select_courses" ON courses FOR SELECT
  TO anon, authenticated USING (true);

-- ============================================
-- ENROLLMENTS
-- ============================================
CREATE TABLE IF NOT EXISTS enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE,
  progress int DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  status text DEFAULT 'enrolled',
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, course_id)
);

ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_enrollments" ON enrollments;
CREATE POLICY "select_own_enrollments" ON enrollments FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_enrollments" ON enrollments;
CREATE POLICY "insert_own_enrollments" ON enrollments FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_enrollments" ON enrollments;
CREATE POLICY "update_own_enrollments" ON enrollments FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_enrollments" ON enrollments;
CREATE POLICY "delete_own_enrollments" ON enrollments FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- ROADMAPS
-- ============================================
CREATE TABLE IF NOT EXISTS roadmaps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  career_path text,
  description text,
  steps jsonb DEFAULT '[]',
  progress int DEFAULT 0,
  is_ai_generated boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_roadmaps" ON roadmaps;
CREATE POLICY "select_own_roadmaps" ON roadmaps FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_roadmaps" ON roadmaps;
CREATE POLICY "insert_own_roadmaps" ON roadmaps FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_roadmaps" ON roadmaps;
CREATE POLICY "update_own_roadmaps" ON roadmaps FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_roadmaps" ON roadmaps;
CREATE POLICY "delete_own_roadmaps" ON roadmaps FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- PROJECTS CATALOG
-- ============================================
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text,
  difficulty text DEFAULT 'beginner',
  tech_stack text[],
  estimated_hours int,
  github_url text,
  demo_url text,
  thumbnail_url text,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone_select_projects" ON projects;
CREATE POLICY "anyone_select_projects" ON projects FOR SELECT
  TO anon, authenticated USING (true);

-- ============================================
-- USER PROJECTS
-- ============================================
CREATE TABLE IF NOT EXISTS user_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  project_id uuid REFERENCES projects(id) ON DELETE SET NULL,
  title text,
  description text,
  github_url text,
  demo_url text,
  tech_stack text[],
  status text DEFAULT 'planned',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_user_projects" ON user_projects;
CREATE POLICY "select_own_user_projects" ON user_projects FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_user_projects" ON user_projects;
CREATE POLICY "insert_own_user_projects" ON user_projects FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_user_projects" ON user_projects;
CREATE POLICY "update_own_user_projects" ON user_projects FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_user_projects" ON user_projects;
CREATE POLICY "delete_own_user_projects" ON user_projects FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- RESUME ANALYSIS
-- ============================================
CREATE TABLE IF NOT EXISTS resume_analysis (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  resume_url text,
  score int DEFAULT 0,
  ats_score int DEFAULT 0,
  feedback jsonb DEFAULT '{}',
  suggestions jsonb DEFAULT '[]',
  keywords jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE resume_analysis ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_resume_analysis" ON resume_analysis;
CREATE POLICY "select_own_resume_analysis" ON resume_analysis FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_resume_analysis" ON resume_analysis;
CREATE POLICY "insert_own_resume_analysis" ON resume_analysis FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_resume_analysis" ON resume_analysis;
CREATE POLICY "update_own_resume_analysis" ON resume_analysis FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_resume_analysis" ON resume_analysis;
CREATE POLICY "delete_own_resume_analysis" ON resume_analysis FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- INTERVIEW HISTORY
-- ============================================
CREATE TABLE IF NOT EXISTS interview_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  session_type text DEFAULT 'technical',
  role_applied text,
  company text,
  questions jsonb DEFAULT '[]',
  answers jsonb DEFAULT '[]',
  score int DEFAULT 0,
  feedback text,
  duration_minutes int,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE interview_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_interview_history" ON interview_history;
CREATE POLICY "select_own_interview_history" ON interview_history FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_interview_history" ON interview_history;
CREATE POLICY "insert_own_interview_history" ON interview_history FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_interview_history" ON interview_history;
CREATE POLICY "update_own_interview_history" ON interview_history FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_interview_history" ON interview_history;
CREATE POLICY "delete_own_interview_history" ON interview_history FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- CERTIFICATES
-- ============================================
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  issuer text,
  issue_date date,
  expiry_date date,
  credential_url text,
  certificate_url text,
  skills text[],
  created_at timestamptz DEFAULT now()
);

ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_certificates" ON certificates;
CREATE POLICY "select_own_certificates" ON certificates FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_certificates" ON certificates;
CREATE POLICY "insert_own_certificates" ON certificates FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_certificates" ON certificates;
CREATE POLICY "update_own_certificates" ON certificates FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_certificates" ON certificates;
CREATE POLICY "delete_own_certificates" ON certificates FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- NOTIFICATIONS
-- ============================================
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  message text,
  type text DEFAULT 'info',
  is_read boolean DEFAULT false,
  action_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_notifications" ON notifications;
CREATE POLICY "select_own_notifications" ON notifications FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_notifications" ON notifications;
CREATE POLICY "insert_own_notifications" ON notifications FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_notifications" ON notifications;
CREATE POLICY "update_own_notifications" ON notifications FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_notifications" ON notifications;
CREATE POLICY "delete_own_notifications" ON notifications FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- PAYMENTS
-- ============================================
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  plan text NOT NULL,
  amount numeric(10,2) NOT NULL,
  currency text DEFAULT 'INR',
  status text DEFAULT 'pending',
  payment_method text,
  transaction_id text,
  billing_period text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_payments" ON payments;
CREATE POLICY "select_own_payments" ON payments FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_payments" ON payments;
CREATE POLICY "insert_own_payments" ON payments FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_payments" ON payments;
CREATE POLICY "update_own_payments" ON payments FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_payments" ON payments;
CREATE POLICY "delete_own_payments" ON payments FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================
-- CONTACT MESSAGES (public submissions)
-- ============================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_messages;
CREATE POLICY "anon_insert_contact" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_skills_user_id ON user_skills(user_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_user_id ON enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_roadmaps_user_id ON roadmaps(user_id);
CREATE INDEX IF NOT EXISTS idx_resume_analysis_user_id ON resume_analysis(user_id);
CREATE INDEX IF NOT EXISTS idx_interview_history_user_id ON interview_history(user_id);
CREATE INDEX IF NOT EXISTS idx_certificates_user_id ON certificates(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON payments(user_id);
CREATE INDEX IF NOT EXISTS idx_user_projects_user_id ON user_projects(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);

-- ============================================
-- SEED DATA — Skills Catalog
-- ============================================
INSERT INTO skills (name, category, description) VALUES
  ('JavaScript', 'Programming', 'Core web scripting language'),
  ('TypeScript', 'Programming', 'Typed superset of JavaScript'),
  ('Python', 'Programming', 'General purpose scripting language'),
  ('Java', 'Programming', 'Object-oriented language'),
  ('C++', 'Programming', 'System programming language'),
  ('React', 'Frontend', 'UI library by Meta'),
  ('Node.js', 'Backend', 'JavaScript runtime for servers'),
  ('SQL', 'Database', 'Relational query language'),
  ('MongoDB', 'Database', 'NoSQL document database'),
  ('Docker', 'DevOps', 'Container platform'),
  ('Git', 'Tools', 'Version control system'),
  ('Machine Learning', 'AI/ML', 'Statistical learning algorithms'),
  ('Deep Learning', 'AI/ML', 'Neural network methods'),
  ('Data Structures', 'CS Fundamentals', 'Core algorithm foundations'),
  ('System Design', 'Architecture', 'Scalable system patterns'),
  ('AWS', 'Cloud', 'Amazon Web Services'),
  ('Communication', 'Soft Skills', 'Verbal and written communication'),
  ('Problem Solving', 'Soft Skills', 'Analytical thinking'),
  ('Leadership', 'Soft Skills', 'Team and project leadership'),
  ('Agile', 'Methodology', 'Iterative development framework')
ON CONFLICT (name) DO NOTHING;

-- ============================================
-- SEED DATA — Courses
-- ============================================
INSERT INTO courses (title, description, category, level, duration_hours, instructor, platform, is_free, rating, tags) VALUES
  ('Full Stack Web Development', 'Build complete web apps with React and Node.js', 'Web Development', 'intermediate', 40, 'Angela Yu', 'Udemy', false, 4.8, ARRAY['react','nodejs','javascript']),
  ('Data Structures & Algorithms', 'Master DSA for coding interviews', 'Computer Science', 'intermediate', 60, 'Abdul Bari', 'YouTube', true, 4.9, ARRAY['dsa','algorithms','interviews']),
  ('Machine Learning with Python', 'Complete ML course from beginner to advanced', 'AI/ML', 'beginner', 55, 'Andrew Ng', 'Coursera', false, 4.9, ARRAY['ml','python','ai']),
  ('System Design for Interviews', 'Design scalable distributed systems', 'Architecture', 'advanced', 30, 'Gaurav Sen', 'YouTube', true, 4.7, ARRAY['system-design','interviews','scalability']),
  ('Cloud Computing with AWS', 'AWS fundamentals and certifications', 'Cloud', 'beginner', 45, 'Stephane Maarek', 'Udemy', false, 4.8, ARRAY['aws','cloud','devops']),
  ('Python for Data Science', 'NumPy, Pandas, Matplotlib, Seaborn', 'Data Science', 'beginner', 35, 'Jose Portilla', 'Udemy', false, 4.7, ARRAY['python','data','pandas'])
ON CONFLICT DO NOTHING;

-- ============================================
-- SEED DATA — Projects
-- ============================================
INSERT INTO projects (title, description, category, difficulty, tech_stack, estimated_hours, is_featured) VALUES
  ('E-Commerce Platform', 'Full-featured online store with payment integration', 'Web Development', 'intermediate', ARRAY['React','Node.js','MongoDB','Stripe'], 80, true),
  ('AI Chatbot', 'Intelligent chatbot using NLP and machine learning', 'AI/ML', 'advanced', ARRAY['Python','TensorFlow','Flask','NLTK'], 60, true),
  ('Task Management App', 'Collaborative kanban-style project manager', 'Web Development', 'beginner', ARRAY['React','Firebase','Bootstrap'], 40, false),
  ('Portfolio Website', 'Professional portfolio with animations', 'Frontend', 'beginner', ARRAY['HTML','CSS','JavaScript'], 20, false),
  ('Student Result System', 'College result management with analytics', 'Backend', 'intermediate', ARRAY['Django','PostgreSQL','Chart.js'], 50, true),
  ('Job Portal', 'Job listing and application tracker', 'Full Stack', 'advanced', ARRAY['React','Node.js','PostgreSQL','Redis'], 100, true)
ON CONFLICT DO NOTHING;
