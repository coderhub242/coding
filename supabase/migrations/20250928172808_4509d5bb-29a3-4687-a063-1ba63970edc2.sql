-- Create enum types for better data consistency
CREATE TYPE test_type AS ENUM ('weekly', 'scholarship', 'ai_quiz');
CREATE TYPE test_status AS ENUM ('draft', 'scheduled', 'active', 'completed', 'cancelled');
CREATE TYPE question_difficulty AS ENUM ('easy', 'medium', 'hard');
CREATE TYPE exam_stream AS ENUM ('jee', 'neet', 'foundation');
CREATE TYPE batch_status AS ENUM ('upcoming', 'ongoing', 'completed');

-- Tests table with comprehensive metadata
CREATE TABLE public.tests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR NOT NULL,
  description TEXT,
  type test_type NOT NULL,
  status test_status NOT NULL DEFAULT 'draft',
  stream exam_stream NOT NULL,
  duration_minutes INTEGER NOT NULL,
  total_questions INTEGER NOT NULL DEFAULT 0,
  total_marks INTEGER NOT NULL DEFAULT 0,
  negative_marking BOOLEAN DEFAULT false,
  negative_marks_per_question DECIMAL(3,2) DEFAULT 0.25,
  scheduled_at TIMESTAMP WITH TIME ZONE,
  start_time TIMESTAMP WITH TIME ZONE,
  end_time TIMESTAMP WITH TIME ZONE,
  instructions TEXT,
  syllabus TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Questions table with rich content support
CREATE TABLE public.questions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  test_id UUID REFERENCES public.tests(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_image_url TEXT,
  options JSONB NOT NULL, -- Array of option objects with text and optional image
  correct_answer VARCHAR NOT NULL, -- Option identifier (A, B, C, D)
  explanation TEXT,
  difficulty question_difficulty NOT NULL DEFAULT 'medium',
  subject VARCHAR NOT NULL,
  topic VARCHAR,
  marks INTEGER NOT NULL DEFAULT 1,
  negative_marks DECIMAL(3,2) DEFAULT 0.25,
  question_order INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Test participants (many-to-many relationship)
CREATE TABLE public.test_participants (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  test_id UUID REFERENCES public.tests(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  registered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  started_at TIMESTAMP WITH TIME ZONE,
  submitted_at TIMESTAMP WITH TIME ZONE,
  status VARCHAR DEFAULT 'registered', -- registered, started, submitted, expired
  UNIQUE(test_id, user_id)
);

-- Test results with comprehensive performance metrics
CREATE TABLE public.test_results (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  test_id UUID REFERENCES public.tests(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  participant_id UUID REFERENCES public.test_participants(id) ON DELETE CASCADE,
  total_score INTEGER NOT NULL DEFAULT 0,
  total_marks INTEGER NOT NULL,
  percentage DECIMAL(5,2) NOT NULL DEFAULT 0,
  correct_answers INTEGER NOT NULL DEFAULT 0,
  incorrect_answers INTEGER NOT NULL DEFAULT 0,
  unanswered INTEGER NOT NULL DEFAULT 0,
  time_taken_minutes INTEGER,
  rank_overall INTEGER,
  rank_stream INTEGER,
  percentile DECIMAL(5,2),
  subject_wise_scores JSONB, -- Subject-wise breakdown
  answers JSONB, -- User's answers with question_id mapping
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(test_id, user_id)
);

-- Batches table for course information
CREATE TABLE public.batches (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  stream exam_stream NOT NULL,
  class_standard INTEGER,
  faculty_name VARCHAR,
  faculty_image_url TEXT,
  batch_image_url TEXT,
  start_date DATE,
  end_date DATE,
  status batch_status NOT NULL DEFAULT 'upcoming',
  duration_months INTEGER,
  total_seats INTEGER,
  available_seats INTEGER,
  fees DECIMAL(10,2),
  features JSONB, -- Array of batch features
  schedule JSONB, -- Class schedule information
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Batch enrollments for lead generation
CREATE TABLE public.batch_enrollments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  batch_id UUID REFERENCES public.batches(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  student_name VARCHAR NOT NULL,
  parent_name VARCHAR,
  contact_number VARCHAR NOT NULL,
  email VARCHAR,
  current_class INTEGER,
  school_name VARCHAR,
  inquiry_message TEXT,
  status VARCHAR DEFAULT 'pending', -- pending, contacted, enrolled, declined
  enrolled_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Test series courses (Rs. 5000 packages)
CREATE TABLE public.courses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR NOT NULL,
  description TEXT,
  stream exam_stream NOT NULL,
  class_standard INTEGER,
  price DECIMAL(10,2) NOT NULL DEFAULT 5000.00,
  duration_months INTEGER NOT NULL,
  total_tests INTEGER NOT NULL,
  features JSONB, -- Array of course features
  syllabus JSONB, -- Detailed syllabus information
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Course purchases
CREATE TABLE public.course_purchases (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  amount_paid DECIMAL(10,2) NOT NULL,
  payment_id VARCHAR, -- Payment gateway transaction ID
  payment_status VARCHAR DEFAULT 'pending', -- pending, completed, failed, refunded
  purchased_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(course_id, user_id)
);

-- AI Quiz sessions for tracking and lead generation
CREATE TABLE public.ai_quiz_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  stream exam_stream NOT NULL,
  difficulty question_difficulty NOT NULL,
  topic VARCHAR,
  questions_data JSONB NOT NULL, -- Generated questions and answers
  user_answers JSONB, -- User's responses
  score INTEGER DEFAULT 0,
  total_questions INTEGER NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE,
  time_taken_minutes INTEGER,
  lead_status VARCHAR DEFAULT 'new', -- new, contacted, converted, declined
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security on all tables
ALTER TABLE public.tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.batch_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_quiz_sessions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for tests (admin can manage, students can view published)
CREATE POLICY "Admin can manage all tests" ON public.tests
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND target_exam = 'admin'
  )
);

CREATE POLICY "Students can view published tests" ON public.tests
FOR SELECT USING (status IN ('scheduled', 'active', 'completed'));

-- RLS Policies for questions (admin can manage, students can view during tests)
CREATE POLICY "Admin can manage all questions" ON public.questions
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND target_exam = 'admin'
  )
);

CREATE POLICY "Students can view questions during active tests" ON public.questions
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.test_participants tp
    JOIN public.tests t ON t.id = tp.test_id
    WHERE tp.user_id = auth.uid() 
    AND tp.test_id = questions.test_id
    AND t.status = 'active'
    AND tp.status IN ('started', 'submitted')
  )
);

-- RLS Policies for test participants
CREATE POLICY "Users can view their own participation" ON public.test_participants
FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can register for tests" ON public.test_participants
FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update their participation status" ON public.test_participants
FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Admin can manage all participants" ON public.test_participants
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND target_exam = 'admin'
  )
);

-- RLS Policies for test results
CREATE POLICY "Users can view their own results" ON public.test_results
FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admin can manage all results" ON public.test_results
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND target_exam = 'admin'
  )
);

-- RLS Policies for batches (public read, admin write)
CREATE POLICY "Anyone can view active batches" ON public.batches
FOR SELECT USING (status IN ('upcoming', 'ongoing'));

CREATE POLICY "Admin can manage all batches" ON public.batches
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND target_exam = 'admin'
  )
);

-- RLS Policies for batch enrollments
CREATE POLICY "Users can view their own enrollments" ON public.batch_enrollments
FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can create their own enrollments" ON public.batch_enrollments
FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admin can manage all enrollments" ON public.batch_enrollments
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND target_exam = 'admin'
  )
);

-- RLS Policies for courses (public read, admin write)
CREATE POLICY "Anyone can view active courses" ON public.courses
FOR SELECT USING (is_active = true);

CREATE POLICY "Admin can manage all courses" ON public.courses
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND target_exam = 'admin'
  )
);

-- RLS Policies for course purchases
CREATE POLICY "Users can view their own purchases" ON public.course_purchases
FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can create their own purchases" ON public.course_purchases
FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admin can manage all purchases" ON public.course_purchases
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND target_exam = 'admin'
  )
);

-- RLS Policies for AI quiz sessions
CREATE POLICY "Users can manage their own quiz sessions" ON public.ai_quiz_sessions
FOR ALL USING (user_id = auth.uid());

CREATE POLICY "Admin can view all quiz sessions" ON public.ai_quiz_sessions
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() AND target_exam = 'admin'
  )
);

-- Add triggers for updated_at columns
CREATE TRIGGER update_tests_updated_at
BEFORE UPDATE ON public.tests
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_questions_updated_at
BEFORE UPDATE ON public.questions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_test_results_updated_at
BEFORE UPDATE ON public.test_results
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_batches_updated_at
BEFORE UPDATE ON public.batches
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_batch_enrollments_updated_at
BEFORE UPDATE ON public.batch_enrollments
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_courses_updated_at
BEFORE UPDATE ON public.courses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_course_purchases_updated_at
BEFORE UPDATE ON public.course_purchases
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_ai_quiz_sessions_updated_at
BEFORE UPDATE ON public.ai_quiz_sessions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_tests_type_status ON public.tests(type, status);
CREATE INDEX idx_tests_stream_scheduled ON public.tests(stream, scheduled_at);
CREATE INDEX idx_questions_test_id ON public.questions(test_id);
CREATE INDEX idx_questions_subject_difficulty ON public.questions(subject, difficulty);
CREATE INDEX idx_test_participants_user_test ON public.test_participants(user_id, test_id);
CREATE INDEX idx_test_results_user_test ON public.test_results(user_id, test_id);
CREATE INDEX idx_test_results_rank ON public.test_results(test_id, rank_overall);
CREATE INDEX idx_batches_stream_status ON public.batches(stream, status);
CREATE INDEX idx_batch_enrollments_user ON public.batch_enrollments(user_id);
CREATE INDEX idx_course_purchases_user ON public.course_purchases(user_id);
CREATE INDEX idx_ai_quiz_sessions_user ON public.ai_quiz_sessions(user_id);

-- Enable realtime for key tables
ALTER TABLE public.tests REPLICA IDENTITY FULL;
ALTER TABLE public.test_participants REPLICA IDENTITY FULL;
ALTER TABLE public.test_results REPLICA IDENTITY FULL;
ALTER TABLE public.ai_quiz_sessions REPLICA IDENTITY FULL;

-- Add tables to realtime publication
ALTER PUBLICATION supabase_realtime ADD TABLE public.tests;
ALTER PUBLICATION supabase_realtime ADD TABLE public.test_participants;
ALTER PUBLICATION supabase_realtime ADD TABLE public.test_results;
ALTER PUBLICATION supabase_realtime ADD TABLE public.ai_quiz_sessions;