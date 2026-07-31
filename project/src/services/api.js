import { supabase } from '../supabase/client.js'

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle()
  if (error) throw error
  return data
}

export async function updateProfile(userId, updates) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('user_id', userId)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getUserSkills(userId) {
  const { data, error } = await supabase
    .from('user_skills')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function addUserSkill(userId, skill) {
  const { data, error } = await supabase
    .from('user_skills')
    .insert({ user_id: userId, skill_name: skill.skill_name, proficiency: skill.proficiency, category: skill.category })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateUserSkill(skillId, updates) {
  const { data, error } = await supabase
    .from('user_skills')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', skillId)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteUserSkill(skillId) {
  const { error } = await supabase.from('user_skills').delete().eq('id', skillId)
  if (error) throw error
}

export async function getRoadmaps(userId) {
  const { data, error } = await supabase
    .from('roadmaps')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function createRoadmap(userId, roadmap) {
  const { data, error } = await supabase
    .from('roadmaps')
    .insert({ user_id: userId, ...roadmap })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getNotifications(userId) {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(20)
  if (error) throw error
  return data || []
}

export async function markNotificationRead(id) {
  const { error } = await supabase.from('notifications').update({ is_read: true }).eq('id', id)
  if (error) throw error
}

export async function getCourses() {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('rating', { ascending: false })
  if (error) throw error
  return data || []
}

export async function getEnrollments(userId) {
  const { data, error } = await supabase
    .from('enrollments')
    .select('*, courses(*)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function enrollCourse(userId, courseId) {
  const { data, error } = await supabase
    .from('enrollments')
    .insert({ user_id: userId, course_id: courseId })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('is_featured', { ascending: false })
  if (error) throw error
  return data || []
}

export async function getUserProjects(userId) {
  const { data, error } = await supabase
    .from('user_projects')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function getInterviewHistory(userId) {
  const { data, error } = await supabase
    .from('interview_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function createInterviewSession(userId, session) {
  const { data, error } = await supabase
    .from('interview_history')
    .insert({ user_id: userId, ...session })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getResumeAnalysis(userId) {
  const { data, error } = await supabase
    .from('resume_analysis')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function createResumeAnalysis(userId, analysis) {
  const { data, error } = await supabase
    .from('resume_analysis')
    .insert({ user_id: userId, ...analysis })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function getCertificates(userId) {
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('user_id', userId)
    .order('issue_date', { ascending: false })
  if (error) throw error
  return data || []
}

export async function addCertificate(userId, cert) {
  const { data, error } = await supabase
    .from('certificates')
    .insert({ user_id: userId, ...cert })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function submitContact(name, email, subject, message) {
  const { data, error } = await supabase
    .from('contact_messages')
    .insert({ name, email, subject, message })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function uploadFile(bucket, path, file) {
  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: true,
  })
  if (error) throw error
  const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(data.path)
  return urlData.publicUrl
}
