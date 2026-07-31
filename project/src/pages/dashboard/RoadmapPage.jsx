import { useState, useEffect } from 'react'
import { FaRoad, FaBrain, FaPlus, FaCheckCircle, FaCircle, FaRocket, FaCalendarAlt } from 'react-icons/fa'
import { Card, Button, Badge, Spinner, EmptyState, ProgressBar } from '../../components/common/UI.jsx'
import { generateCareerRoadmap } from '../../services/ai.js'
import { getRoadmaps, createRoadmap } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import toast from 'react-hot-toast'

const goals = ['Software Engineer', 'Data Scientist', 'DevOps Engineer', 'Full Stack Developer', 'Frontend Developer', 'Backend Developer']
const levels = ['beginner', 'intermediate', 'advanced']
const timelines = ['3 months', '6 months', '12 months']

export default function RoadmapPage() {
  const { user, profile } = useAuth()
  const [roadmaps, setRoadmaps] = useState([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [goal, setGoal] = useState(profile?.career_goal || 'Software Engineer')
  const [level, setLevel] = useState(profile?.experience_level || 'beginner')
  const [timeline, setTimeline] = useState('6 months')
  const [activeRoadmap, setActiveRoadmap] = useState(null)

  useEffect(() => {
    if (user) {
      getRoadmaps(user.id).then((r) => { setRoadmaps(r); setActiveRoadmap(r[0] || null); setLoading(false) }).catch(() => setLoading(false))
    }
  }, [user])

  const handleGenerate = async () => {
    setGenerating(true)
    try {
      const roadmap = await generateCareerRoadmap(goal, level, timeline)
      if (user) {
        const saved = await createRoadmap(user.id, roadmap)
        setRoadmaps((r) => [saved, ...r])
        setActiveRoadmap(saved)
      }
      setShowForm(false)
      toast.success('AI roadmap generated!')
    } catch {
      toast.error('Failed to generate roadmap')
    } finally {
      setGenerating(false)
    }
  }

  if (loading) return <Spinner size="lg" label="Loading roadmaps..." />

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--gradient-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
            <FaRoad />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Career Roadmap</h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>AI-powered path to your dream career</p>
          </div>
        </div>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          <FaPlus /> New Roadmap
        </Button>
      </div>

      {showForm && (
        <Card className="mb-4 animate-fade-in-up">
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Generate AI Roadmap</h4>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="forge-label">Career Goal</label>
              <select className="forge-input" value={goal} onChange={(e) => setGoal(e.target.value)}>
                {goals.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <label className="forge-label">Current Level</label>
              <select className="forge-input" value={level} onChange={(e) => setLevel(e.target.value)}>
                {levels.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="col-md-4">
              <label className="forge-label">Timeline</label>
              <select className="forge-input" value={timeline} onChange={(e) => setTimeline(e.target.value)}>
                {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <Button variant="primary" className="mt-3" onClick={handleGenerate} disabled={generating}>
            {generating ? <><Spinner size="sm" /> Generating...</> : <><FaBrain /> Generate with AI</>}
          </Button>
        </Card>
      )}

      {activeRoadmap ? (
        <div>
          {/* Roadmap header */}
          <Card className="mb-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0 }}>{activeRoadmap.title}</h3>
                  {activeRoadmap.is_ai_generated && <Badge variant="primary"><FaBrain /> AI</Badge>}
                </div>
                <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', margin: 0 }}>{activeRoadmap.description}</p>
              </div>
              <div style={{ minWidth: 200 }}>
                <div className="d-flex justify-content-between mb-1">
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Overall Progress</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 700 }}>{activeRoadmap.progress || 0}%</span>
                </div>
                <ProgressBar value={activeRoadmap.progress || 0} color="var(--color-primary)" height="8px" />
              </div>
            </div>
          </Card>

          {/* Roadmap steps */}
          <div className="d-flex flex-column gap-3">
            {activeRoadmap.steps?.map((step, i) => (
              <Card key={i} style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem' }}>
                  <div className="d-flex align-items-start gap-3">
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        background: step.completed ? 'var(--gradient-secondary)' : 'var(--gray-100)',
                        color: step.completed ? 'white' : 'var(--gray-500)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        flexShrink: 0,
                      }}
                    >
                      {step.completed ? <FaCheckCircle /> : <FaCircle />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>Phase {step.phase}: {step.title}</h4>
                      </div>
                      <Badge variant="accent" className="mb-3"><FaCalendarAlt style={{ fontSize: '0.65rem', marginRight: '0.25rem' }} /> {step.duration}</Badge>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {step.tasks.map((task, j) => (
                          <li key={j} className="d-flex align-items-start gap-2 mb-2">
                            <div style={{ width: 20, height: 20, borderRadius: '50%', border: step.completed ? 'none' : '2px solid var(--gray-300)', background: step.completed ? 'var(--color-secondary)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                              {step.completed && <FaCheckCircle style={{ color: 'white', fontSize: '0.6rem' }} />}
                            </div>
                            <span style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Other roadmaps */}
          {roadmaps.length > 1 && (
            <Card className="mt-4">
              <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Your Other Roadmaps</h4>
              <div className="d-flex flex-column gap-2">
                {roadmaps.slice(1).map((r) => (
                  <button key={r.id} onClick={() => setActiveRoadmap(r)} className="d-flex align-items-center justify-content-between" style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', background: 'var(--gray-50)', border: 'none', cursor: 'pointer' }}>
                    <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{r.title}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 600 }}>{r.progress || 0}%</span>
                  </button>
                ))}
              </div>
            </Card>
          )}
        </div>
      ) : (
        <Card className="text-center" style={{ padding: '3rem' }}>
          <EmptyState
            icon={<FaRoad />}
            title="No roadmap yet"
            message="Generate your first AI-powered career roadmap. Tell us your goal and we'll create a step-by-step plan to get you there."
            action={<Button variant="primary" onClick={() => setShowForm(true)}><FaBrain /> Generate Roadmap</Button>}
          />
        </Card>
      )}
    </div>
  )
}
