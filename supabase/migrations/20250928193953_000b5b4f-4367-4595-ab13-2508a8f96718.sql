-- Drop existing table
DROP TABLE IF EXISTS public.manthan_registrations CASCADE;

-- Create MIITJEE Manthan registrations table
CREATE TABLE public.manthan_registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  student_name VARCHAR NOT NULL,
  phone VARCHAR NOT NULL,
  email VARCHAR,
  class_standard INTEGER NOT NULL,
  school_name VARCHAR,
  stream VARCHAR NOT NULL CHECK (stream IN ('jee', 'neet', 'foundation')),
  parent_name VARCHAR,
  address TEXT,
  exam_date DATE NOT NULL DEFAULT '2024-10-12',
  registration_status VARCHAR DEFAULT 'registered',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.manthan_registrations ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can create their own registration" 
ON public.manthan_registrations 
FOR INSERT 
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can view their own registration" 
ON public.manthan_registrations 
FOR SELECT 
USING (user_id = auth.uid());

CREATE POLICY "Admin can manage all registrations" 
ON public.manthan_registrations 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_manthan_registrations_updated_at
BEFORE UPDATE ON public.manthan_registrations
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();