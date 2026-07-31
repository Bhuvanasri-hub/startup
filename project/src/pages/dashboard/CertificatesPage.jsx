import { useState, useEffect } from 'react'
import { FaAward, FaPlus, FaExternalLinkAlt, FaCalendarAlt, FaBuilding } from 'react-icons/fa'
import { Card, Button, Badge, Spinner, EmptyState } from '../../components/common/UI.jsx'
import { getCertificates, addCertificate } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { formatDate } from '../../utils/helpers.js'
import toast from 'react-hot-toast'

export default function CertificatesPage() {
  const { user } = useAuth()
  const [certs, setCerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', issuer: '', issue_date: '', credential_url: '', skills: '' })

  useEffect(() => {
    if (user) {
      getCertificates(user.id).then((c) => setCerts(c)).catch(() => {}).finally(() => setLoading(false))
    }
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.issuer) {
      toast.error('Title and issuer are required')
      return
    }
    try {
      const cert = await addCertificate(user.id, {
        title: form.title,
        issuer: form.issuer,
        issue_date: form.issue_date || null,
        credential_url: form.credential_url || null,
        skills: form.skills ? form.skills.split(',').map((s) => s.trim()) : [],
      })
      setCerts((c) => [cert, ...c])
      setForm({ title: '', issuer: '', issue_date: '', credential_url: '', skills: '' })
      setShowForm(false)
      toast.success('Certificate added!')
    } catch {
      toast.error('Failed to add certificate')
    }
  }

  if (loading) return <Spinner size="lg" label="Loading certificates..." />

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--gradient-accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
            <FaAward />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Certificates</h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Showcase your achievements and certifications</p>
          </div>
        </div>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          <FaPlus /> Add Certificate
        </Button>
      </div>

      {showForm && (
        <Card className="mb-4 animate-fade-in-up">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="forge-label">Certificate Title</label>
                <input className="forge-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="AWS Certified Developer" required />
              </div>
              <div className="col-md-6">
                <label className="forge-label">Issued By</label>
                <input className="forge-input" value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} placeholder="Amazon Web Services" required />
              </div>
              <div className="col-md-6">
                <label className="forge-label">Issue Date</label>
                <input type="date" className="forge-input" value={form.issue_date} onChange={(e) => setForm({ ...form, issue_date: e.target.value })} />
              </div>
              <div className="col-md-6">
                <label className="forge-label">Credential URL</label>
                <input className="forge-input" value={form.credential_url} onChange={(e) => setForm({ ...form, credential_url: e.target.value })} placeholder="https://..." />
              </div>
              <div className="col-12">
                <label className="forge-label">Skills (comma-separated)</label>
                <input className="forge-input" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="AWS, Cloud, DevOps" />
              </div>
            </div>
            <div className="d-flex gap-2 mt-3">
              <Button type="submit" variant="primary">Save Certificate</Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </form>
        </Card>
      )}

      {certs.length === 0 ? (
        <Card className="text-center" style={{ padding: '3rem' }}>
          <EmptyState
            icon={<FaAward />}
            title="No certificates yet"
            message="Add your certifications and achievements to showcase them on your profile."
            action={<Button variant="primary" onClick={() => setShowForm(true)}><FaPlus /> Add Your First Certificate</Button>}
          />
        </Card>
      ) : (
        <div className="row g-4">
          {certs.map((cert) => (
            <div className="col-md-6 col-lg-4" key={cert.id}>
              <Card className="h-100 text-center" style={{ padding: '2rem' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--gradient-accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', margin: '0 auto 1rem' }}>
                  <FaAward />
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.5rem' }}>{cert.title}</h4>
                <p style={{ color: 'var(--gray-600)', fontSize: '0.85rem', marginBottom: '0.5rem' }}><FaBuilding style={{ marginRight: '0.4rem' }} />{cert.issuer}</p>
                {cert.issue_date && <p style={{ color: 'var(--gray-400)', fontSize: '0.8rem', marginBottom: '0.75rem' }}><FaCalendarAlt style={{ marginRight: '0.4rem' }} />{formatDate(cert.issue_date)}</p>}
                {cert.skills?.length > 0 && (
                  <div className="d-flex flex-wrap justify-content-center gap-1 mb-3">
                    {cert.skills.map((s, i) => <Badge key={i} variant="primary">{s}</Badge>)}
                  </div>
                )}
                {cert.credential_url && <Button href={cert.credential_url} variant="outline" size="sm"><FaExternalLinkAlt /> View Credential</Button>}
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
