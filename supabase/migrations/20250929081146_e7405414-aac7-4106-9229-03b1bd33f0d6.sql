-- Update RLS policies to allow both teachers and admins access to admin features

-- 1. Update tests table policies
DROP POLICY IF EXISTS "Admin can manage all tests" ON public.tests;

CREATE POLICY "Teachers and admins can manage all tests" 
ON public.tests 
FOR ALL 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 2. Update questions table policies  
DROP POLICY IF EXISTS "Admin can manage all questions" ON public.questions;

CREATE POLICY "Teachers and admins can manage all questions" 
ON public.questions 
FOR ALL 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 3. Update test_results table policies
DROP POLICY IF EXISTS "Admin can manage all results" ON public.test_results;

CREATE POLICY "Teachers and admins can manage all results" 
ON public.test_results 
FOR ALL 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 4. Update test_participants table policies
DROP POLICY IF EXISTS "Admin can manage all participants" ON public.test_participants;

CREATE POLICY "Teachers and admins can manage all participants" 
ON public.test_participants 
FOR ALL 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 5. Update courses table policies
DROP POLICY IF EXISTS "Admin can manage all courses" ON public.courses;

CREATE POLICY "Teachers and admins can manage all courses" 
ON public.courses 
FOR ALL 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 6. Update batches table policies
DROP POLICY IF EXISTS "Admin can manage all batches" ON public.batches;

CREATE POLICY "Teachers and admins can manage all batches" 
ON public.batches 
FOR ALL 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 7. Update course_purchases table policies
DROP POLICY IF EXISTS "Admin can manage all purchases" ON public.course_purchases;

CREATE POLICY "Teachers and admins can manage all purchases" 
ON public.course_purchases 
FOR ALL 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 8. Update ai_quiz_sessions admin policy
DROP POLICY IF EXISTS "Admin can view all quiz sessions" ON public.ai_quiz_sessions;

CREATE POLICY "Teachers and admins can view all quiz sessions" 
ON public.ai_quiz_sessions 
FOR SELECT 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 9. Update manthan_registrations table policies
DROP POLICY IF EXISTS "Admin can manage all registrations" ON public.manthan_registrations;

CREATE POLICY "Teachers and admins can manage all registrations" 
ON public.manthan_registrations 
FOR ALL 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 10. Update batch_enrollments policies to allow teachers to manage enrollments
DROP POLICY IF EXISTS "Verified admins can manage all batch enrollments" ON public.batch_enrollments;
DROP POLICY IF EXISTS "Teachers can view enrollment statistics only" ON public.batch_enrollments;
DROP POLICY IF EXISTS "Admins can manage all batch enrollments" ON public.batch_enrollments;

CREATE POLICY "Teachers and admins can manage all batch enrollments" 
ON public.batch_enrollments 
FOR ALL 
USING (
  has_role(auth.uid(), 'admin'::app_role) OR 
  has_role(auth.uid(), 'teacher'::app_role)
);

-- 11. Update user_roles policies to allow teachers to view roles  
CREATE POLICY "Teachers can view user roles" 
ON public.user_roles 
FOR SELECT 
USING (
  has_role(auth.uid(), 'teacher'::app_role) OR 
  has_role(auth.uid(), 'admin'::app_role)
);