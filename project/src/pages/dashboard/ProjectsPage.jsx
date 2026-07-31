import { useState, useEffect } from 'react'
import { FaCode, FaStar, FaGithub, FaExternalLinkAlt, FaLightbulb, FaBrain, FaPlus } from 'react-icons/fa'
import { Card, Button, Badge, Spinner, EmptyState } from '../../components/common/UI.jsx'
import { getProjects, getUserProjects } from '../../services/api.js'
import { generateProjectIdeas } from '../../services/ai.js'
import { useAuth } from '../../context/AuthContext.jsx'
import toast from 'react-hot-toast'

export default function ProjectsPage() {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [myProjects, setMyProjects] = useState([])
  const [aiIdeas, setAiIdeas] = useState([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    Promise.all([
      getProjects().catch(() => []),
      user ? getUserProjects(user.id).catch(() => []) : Promise.resolve([]),
    ]).then(([p, mp]) => { setProjects(p); setMyProjects(mp); setLoading(false) })
  }, [user])

  const handleGenerateIdeas = async () => {
    setGenerating(true)
    try {
      const ideas = await generateProjectIdeas()
      setAiIdeas(ideas)
      toast.success('AI project ideas generated!')
    } catch {
      toast.error('Failed to generate ideas')
    } finally {
      setGenerating(false)
    }
  }

  if (loading) return <Spinner size="lg" label="Loading projects..." />

  return (
    <div>
      <div className="mb-4">
        <div className="d-flex align-items-center gap-3 mb-2">
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--gradient-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
            <FaCode />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Projects</h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Build real-world projects to strengthen your portfolio</p>
          </div>
        </div>
      </div>

      {/* AI Project Generator */}
      <Card className="mb-4" style={{ background: 'var(--gradient-hero)' , color: 'white' }}>
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <FaBrain style={{ color: 'var(--color-accent-light)' }} />
              <h4 style={{ fontSize: '1.15rem', fontWeight: 600, margin: 0, color: 'white' }}>AI Project Generator</h4>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', margin: 0 }}>Get personalized project ideas based on your skills and interests</p>
          </div>
          <Button variant="white" onClick={handleGenerateIdeas} disabled={generating}>
            {generating ? <><Spinner size="sm" /> Generating...</> : <><FaLightbulb /> Generate Ideas</>}
          </Button>
        </div>
      </Card>

      {/* AI Ideas */}
      {aiIdeas.length > 0 && (
        <div className="mb-4">
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}><FaBrain className="me-2" style={{ color: 'var(--color-primary)' }} />AI-Generated Project Ideas</h4>
          <div className="row g-3">
            {aiIdeas.map((idea) => (
              <div className="col-md-6 col-lg-4" key={idea.id}>
                <Card className="h-100" style={{ border: '2px solid rgba(37,99,235,0.2)' }}>
                  <Badge variant="primary" className="mb-2">AI Suggested</Badge>
                  <h5 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem' }}>{idea.title}</h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', marginBottom: '0.75rem', lineHeight: 1.6 }}>{idea.description}</p>
                  <div className="d-flex flex-wrap gap-1 mb-2">
                    {idea.tech_stack?.map((t, i) => <Badge key={i} variant="secondary">{t}</Badge>)}
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <Badge variant={idea.difficulty === 'beginner' ? 'success' : idea.difficulty === 'intermediate' ? 'warning' : 'error'}>{idea.difficulty}</Badge>
                    <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>~{idea.estimated_hours}h</span>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Projects */}
      {myProjects.length > 0 && (
        <Card className="mb-4">
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>My Projects ({myProjects.length})</h4>
          <div className="row g-3">
            {myProjects.map((p) => (
              <div className="col-md-6" key={p.id}>
                <div style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 style={{ fontSize: '0.95rem', fontWeight: 600, margin: 0 }}>{p.title}</h5>
                    <Badge variant={p.status === 'completed' ? 'success' : 'primary'}>{p.status}</Badge>
                  </div>
                  {p.description && <p style={{ fontSize: '0.8rem', color: 'var(--gray-600)', marginBottom: '0.5rem' }}>{p.description}</p>}
                  <div className="d-flex gap-2">
                    {p.github_url && <Button href={p.github_url} variant="outline" size="sm"><FaGithub /> Code</Button>}
                    {p.demo_url && <Button href={p.demo_url} variant="outline" size="sm"><FaExternalLinkAlt /> Demo</Button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recommended Projects */}
      <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Recommended Projects</h4>
      {projects.length === 0 ? (
        <Card className="text-center" style={{ padding: '3rem' }}>
          <EmptyState icon={<FaCode />} title="No projects available" message="Check back soon for new project recommendations." />
        </Card>
      ) : (
        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.id}>
              <Card className="h-100" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ height: 8, background: project.is_featured ? 'var(--gradient-accent)' : 'var(--gradient-primary)' }} />
                <div style={{ padding: '1.5rem' }}>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Badge variant="primary">{project.category}</Badge>
                    {project.is_featured && <Badge variant="accent"><FaStar /> Featured</Badge>}
                  </div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.5rem' }}>{project.title}</h4>
                  <p style={{ color: 'var(--gray-600)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '0.75rem' }}>{project.description}</p>

                  <div className="d-flex flex-wrap gap-1 mb-3">
                    {project.tech_stack?.map((t, i) => <Badge key={i} variant="secondary">{t}</Badge>)}
                  </div>

                  <div className="d-flex justify-content-between align-items-center">
                    <Badge variant={project.difficulty === 'beginner' ? 'success' : project.difficulty === 'intermediate' ? 'warning' : 'error'}>{project.difficulty}</Badge>
                    <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>~{project.estimated_hours}h</span>
                  </div>

                  <div className="d-flex gap-2 mt-3">
                    {project.github_url && <Button href={project.github_url} variant="outline" size="sm"><FaGithub /> View</Button>}
                    {project.demo_url && <Button href={project.demo_url} variant="outline" size="sm"><FaExternalLinkAlt /> Demo</Button>}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
