-- Create storage buckets for file uploads
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('avatars', 'avatars', true),
  ('batch-images', 'batch-images', true),
  ('question-media', 'question-media', false);

-- Create storage policies for avatars (public access for viewing, user access for uploading)
CREATE POLICY "Avatar images are publicly accessible" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own avatar" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own avatar" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Create storage policies for batch images (public viewing, admin upload)
CREATE POLICY "Batch images are publicly accessible" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'batch-images');

CREATE POLICY "Admins can upload batch images" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'batch-images');

CREATE POLICY "Admins can update batch images" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'batch-images');

CREATE POLICY "Admins can delete batch images" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'batch-images');

-- Create storage policies for question media (authenticated access)
CREATE POLICY "Users can view question media" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'question-media' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admins can upload question media" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'question-media');

CREATE POLICY "Admins can update question media" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'question-media');

CREATE POLICY "Admins can delete question media" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'question-media');