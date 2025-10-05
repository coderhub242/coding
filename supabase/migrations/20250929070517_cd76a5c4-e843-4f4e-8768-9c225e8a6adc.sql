-- Create bulk-uploads storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('bulk-uploads', 'bulk-uploads', false);

-- Create RLS policies for bulk-uploads bucket
CREATE POLICY "Admin can upload files" 
ON storage.objects 
FOR INSERT 
WITH CHECK (
  bucket_id = 'bulk-uploads' 
  AND EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = auth.uid() 
    AND profiles.target_exam = 'admin'
  )
);

CREATE POLICY "Admin can view uploaded files" 
ON storage.objects 
FOR SELECT 
USING (
  bucket_id = 'bulk-uploads' 
  AND EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = auth.uid() 
    AND profiles.target_exam = 'admin'
  )
);

CREATE POLICY "Admin can delete uploaded files" 
ON storage.objects 
FOR DELETE 
USING (
  bucket_id = 'bulk-uploads' 
  AND EXISTS (
    SELECT 1 FROM profiles 
    WHERE profiles.id = auth.uid() 
    AND profiles.target_exam = 'admin'
  )
);