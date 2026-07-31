import { useState, useEffect } from 'react'
import { FaUser, FaGraduationCap, FaGithub, FaLinkedin, FaGlobe, FaUpload, FaSave, FaPlus, FaTrash, FaCode, FaAward } from 'react-icons/fa'
import { Card, Button, Badge, Spinner, ProgressBar, Avatar } from '../../components/common/UI.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { updateProfile, getUserSkills, addUserSkill, deleteUserSkill, uploadFile, getCertificates } from '../../services/api.js'
import { getScoreColor } from '../../utils/helpers.js'
import toast from 'react-hot-toast'

const tabs = [
  { id: 'personal', label: 'Personal', icon: <FaUser /> },
  { id: 'education', label: 'Education', icon: <FaGraduationCap /> },
  { id: 'skills', label: 'Skills', icon: <FaCode /> },
  { id: 'links', label: 'Links', icon: <FaGlobe /> },
  { id: 'certifications', label: 'Certifications', icon: <FaAward /> },
]

export default function Profile() {
  const { user, profile, refreshProfile } = useAuth()
  const [activeTab, setActiveTab] = useState('personal')
  const [saving, setSaving] = useState(false)
  const [skills, setSkills] = useState([])
  const [certs, setCerts] = useState([])
  const [newSkill, setNewSkill] = useState({ skill_name: '', proficiency: 50, category: 'Programming' })
  const [form, setForm] = useState({})

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name || '',
        bio: profile.bio || '',
        phone: profile.phone || '',
        location: profile.location || '',
        college: profile.college || '',
        degree: profile.degree || '',
        branch: profile.branch || '',
        graduation_year: profile.graduation_year || '',
        cgpa: profile.cgpa || '',
        github_url: profile.github_url || '',
        linkedin_url: profile.linkedin_url || '',
        portfolio_url: profile.portfolio_url || '',
        career_goal: profile.career_goal || '',
        experience_level: profile.experience_level || 'fresher',
      })
    }
    if (user) {
      getUserSkills(user.id).then(setSkills).catch(() => {})
      getCertificates(user.id).then(setCerts).catch(() => {})
    }
  }, [profile, user])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateProfile(user.id, form)
      await refreshProfile()
      toast.success('Profile updated successfully!')
    } catch {
      toast.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const url = await uploadFile('avatars', `${user.id}/avatar`, file)
      await updateProfile(user.id, { avatar_url: url })
      await refreshProfile()
      toast.success('Profile picture updated!')
    } catch {
      toast.error('Failed to upload image')
    }
  }

  const handleAddSkill = async () => {
    if (!newSkill.skill_name.trim()) {
      toast.error('Enter a skill name')
      return
    }
    try {
      const skill = await addUserSkill(user.id, newSkill)
      setSkills((s) => [skill, ...s])
      setNewSkill({ skill_name: '', proficiency: 50, category: 'Programming' })
      toast.success('Skill added!')
    } catch {
      toast.error('Failed to add skill')
    }
  }

  const handleDeleteSkill = async (id) => {
    try {
      await deleteUserSkill(id)
      setSkills((s) => s.filter((sk) => sk.id !== id))
      toast.success('Skill removed')
    } catch {
      toast.error('Failed to remove skill')
    }
  }

  if (!profile) return <Spinner size="lg" label="Loading profile..." />

  const completion = [
    profile.full_name, profile.college, profile.degree, profile.branch,
    profile.github_url, profile.linkedin_url, profile.career_goal, skills.length > 0,
  ].filter(Boolean).length
  const completionPct = Math.round((completion / 8) * 100)

  return (
    <div>
      <div className="mb-4">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>My Profile</h1>
        <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Manage your personal information and career details</p>
      </div>

      {/* Profile Header */}
      <Card className="mb-4">
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-4">
          <div style={{ position: 'relative' }}>
            <Avatar src={profile.avatar_url} name={profile.full_name} size={88} />
            <label style={{ position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: '50%', background: 'var(--color-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '2px solid white', fontSize: '0.7rem' }}>
              <FaUpload />
              <input type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
            </label>
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 0.25rem' }}>{profile.full_name || 'Your Name'}</h3>
            <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', margin: '0 0 0.75rem' }}>{user?.email}</p>
            <div className="d-flex flex-wrap gap-2 mb-2">
              {profile.career_goal && <Badge variant="primary">{profile.career_goal}</Badge>}
              {profile.experience_level && <Badge variant="secondary">{profile.experience_level}</Badge>}
              {profile.college && <Badge variant="accent">{profile.college}</Badge>}
            </div>
            <div style={{ maxWidth: 300 }}>
              <div className="d-flex justify-content-between mb-1">
                <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Profile Completion</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 700 }}>{completionPct}%</span>
              </div>
              <ProgressBar value={completionPct} color="var(--color-primary)" height="6px" />
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="d-flex gap-2 mb-4 overflow-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="btn-forge btn-forge-sm"
            style={{
              background: activeTab === tab.id ? 'var(--gradient-primary)' : 'var(--color-surface)',
              color: activeTab === tab.id ? 'white' : 'var(--gray-600)',
              border: activeTab === tab.id ? 'none' : '1px solid var(--gray-200)',
              whiteSpace: 'nowrap',
            }}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <Card>
        {activeTab === 'personal' && (
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Personal Details</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="forge-label">Full Name</label>
                <input className="forge-input" value={form.full_name || ''} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
              </div>
              <div className="col-md-6">
                <label className="forge-label">Phone</label>
                <input className="forge-input" value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="col-md-6">
                <label className="forge-label">Location</label>
                <input className="forge-input" value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div className="col-md-6">
                <label className="forge-label">Experience Level</label>
                <select className="forge-input" value={form.experience_level || 'fresher'} onChange={(e) => setForm({ ...form, experience_level: e.target.value })}>
                  <option value="fresher">Fresher</option>
                  <option value="intern">Intern</option>
                  <option value="1-2 years">1-2 Years</option>
                  <option value="3-5 years">3-5 Years</option>
                </select>
              </div>
              <div className="col-12">
                <label className="forge-label">Bio</label>
                <textarea className="forge-input" rows={3} value={form.bio || ''} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Tell us about yourself..." style={{ resize: 'vertical' }} />
              </div>
              <div className="col-12">
                <label className="forge-label">Career Goal</label>
                <input className="forge-input" value={form.career_goal || ''} onChange={(e) => setForm({ ...form, career_goal: e.target.value })} placeholder="e.g., Software Engineer at a product company" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'education' && (
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Education Details</h4>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="forge-label">College / University</label>
                <input className="forge-input" value={form.college || ''} onChange={(e) => setForm({ ...form, college: e.target.value })} />
              </div>
              <div className="col-md-6">
                <label className="forge-label">Degree</label>
                <input className="forge-input" value={form.degree || ''} onChange={(e) => setForm({ ...form, degree: e.target.value })} placeholder="B.Tech" />
              </div>
              <div className="col-md-6">
                <label className="forge-label">Branch / Specialization</label>
                <input className="forge-input" value={form.branch || ''} onChange={(e) => setForm({ ...form, branch: e.target.value })} placeholder="Computer Science" />
              </div>
              <div className="col-md-3">
                <label className="forge-label">Graduation Year</label>
                <input type="number" className="forge-input" value={form.graduation_year || ''} onChange={(e) => setForm({ ...form, graduation_year: Number(e.target.value) })} placeholder="2026" />
              </div>
              <div className="col-md-3">
                <label className="forge-label">CGPA</label>
                <input type="number" step="0.01" className="forge-input" value={form.cgpa || ''} onChange={(e) => setForm({ ...form, cgpa: Number(e.target.value) })} placeholder="8.5" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Skills</h4>
            <div className="d-flex flex-wrap gap-2 mb-4">
              {skills.length === 0 ? (
                <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem' }}>No skills added yet. Add your first skill below.</p>
              ) : (
                skills.map((skill) => (
                  <div key={skill.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0.4rem 0.4rem 0.75rem', background: 'var(--gray-100)', borderRadius: 'var(--radius-full)' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{skill.skill_name}</span>
                    <span style={{ fontSize: '0.75rem', color: getScoreColor(skill.proficiency), fontWeight: 600 }}>{skill.proficiency}%</span>
                    <button onClick={() => handleDeleteSkill(skill.id)} style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--gray-200)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--gray-500)', fontSize: '0.65rem' }}>
                      <FaTrash />
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="row g-2 align-items-end">
              <div className="col-md-5">
                <label className="forge-label">Skill Name</label>
                <input className="forge-input" value={newSkill.skill_name} onChange={(e) => setNewSkill({ ...newSkill, skill_name: e.target.value })} placeholder="e.g., JavaScript" />
              </div>
              <div className="col-md-3">
                <label className="forge-label">Category</label>
                <select className="forge-input" value={newSkill.category} onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}>
                  {['Programming', 'Frontend', 'Backend', 'Database', 'DevOps', 'Cloud', 'AI/ML', 'Tools', 'Soft Skills'].map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="col-md-3">
                <label className="forge-label">Proficiency: {newSkill.proficiency}%</label>
                <input type="range" min="0" max="100" value={newSkill.proficiency} onChange={(e) => setNewSkill({ ...newSkill, proficiency: Number(e.target.value) })} style={{ width: '100%' }} />
              </div>
              <div className="col-md-1">
                <Button variant="primary" onClick={handleAddSkill}><FaPlus /></Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'links' && (
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Profile Links</h4>
            <div className="d-flex flex-column gap-3">
              <div>
                <label className="forge-label"><FaGithub className="me-2" />GitHub URL</label>
                <input className="forge-input" value={form.github_url || ''} onChange={(e) => setForm({ ...form, github_url: e.target.value })} placeholder="https://github.com/username" />
              </div>
              <div>
                <label className="forge-label"><FaLinkedin className="me-2" />LinkedIn URL</label>
                <input className="forge-input" value={form.linkedin_url || ''} onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })} placeholder="https://linkedin.com/in/username" />
              </div>
              <div>
                <label className="forge-label"><FaGlobe className="me-2" />Portfolio URL</label>
                <input className="forge-input" value={form.portfolio_url || ''} onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })} placeholder="https://yourportfolio.com" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'certifications' && (
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Certifications</h4>
            {certs.length === 0 ? (
              <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem' }}>No certifications added yet. Add them from the Certificates page.</p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {certs.map((cert) => (
                  <div key={cert.id} className="d-flex align-items-center justify-content-between" style={{ padding: '0.75rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                    <div className="d-flex align-items-center gap-3">
                      <FaAward style={{ color: 'var(--color-accent)' }} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{cert.title}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{cert.issuer}</div>
                      </div>
                    </div>
                    {cert.credential_url && <Button href={cert.credential_url} variant="outline" size="sm">View</Button>}
                  </div>
                ))}
              </div>
            )}
            <Button to="/dashboard/certificates" variant="primary" size="sm" className="mt-3"><FaPlus /> Add Certificate</Button>
          </div>
        )}

        {activeTab !== 'certifications' && (
          <div className="mt-4 pt-3" style={{ borderTop: '1px solid var(--gray-100)' }}>
            <Button variant="primary" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : <><FaSave /> Save Changes</>}
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}
