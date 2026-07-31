/*
# Storage Policies for CareerForge AI

## Overview
Sets up public read and authenticated write policies for the three storage buckets:
- avatars — user profile pictures
- resumes — uploaded resume files
- certificates — uploaded certificate files

## Security
- Public read for all buckets (avatars, resumes, certificates are meant to be viewable)
- Authenticated users can upload/update/delete only their own files (path starts with their user ID)
*/

-- Avatars bucket policies
DROP POLICY IF EXISTS "avatar_public_read" ON storage.objects;
CREATE POLICY "avatar_public_read" ON storage.objects FOR SELECT
  TO anon, authenticated USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "avatar_owner_write" ON storage.objects;
CREATE POLICY "avatar_owner_write" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "avatar_owner_update" ON storage.objects;
CREATE POLICY "avatar_owner_update" ON storage.objects FOR UPDATE
  TO authenticated USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text)
  WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "avatar_owner_delete" ON storage.objects;
CREATE POLICY "avatar_owner_delete" ON storage.objects FOR DELETE
  TO authenticated USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Resumes bucket policies
DROP POLICY IF EXISTS "resume_public_read" ON storage.objects;
CREATE POLICY "resume_public_read" ON storage.objects FOR SELECT
  TO anon, authenticated USING (bucket_id = 'resumes');

DROP POLICY IF EXISTS "resume_owner_write" ON storage.objects;
CREATE POLICY "resume_owner_write" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'resumes' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "resume_owner_update" ON storage.objects;
CREATE POLICY "resume_owner_update" ON storage.objects FOR UPDATE
  TO authenticated USING (bucket_id = 'resumes' AND (storage.foldername(name))[1] = auth.uid()::text)
  WITH CHECK (bucket_id = 'resumes' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "resume_owner_delete" ON storage.objects;
CREATE POLICY "resume_owner_delete" ON storage.objects FOR DELETE
  TO authenticated USING (bucket_id = 'resumes' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Certificates bucket policies
DROP POLICY IF EXISTS "cert_public_read" ON storage.objects;
CREATE POLICY "cert_public_read" ON storage.objects FOR SELECT
  TO anon, authenticated USING (bucket_id = 'certificates');

DROP POLICY IF EXISTS "cert_owner_write" ON storage.objects;
CREATE POLICY "cert_owner_write" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'certificates' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "cert_owner_update" ON storage.objects;
CREATE POLICY "cert_owner_update" ON storage.objects FOR UPDATE
  TO authenticated USING (bucket_id = 'certificates' AND (storage.foldername(name))[1] = auth.uid()::text)
  WITH CHECK (bucket_id = 'certificates' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "cert_owner_delete" ON storage.objects;
CREATE POLICY "cert_owner_delete" ON storage.objects FOR DELETE
  TO authenticated USING (bucket_id = 'certificates' AND (storage.foldername(name))[1] = auth.uid()::text);
