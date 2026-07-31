import { useState, useEffect } from 'react'
import { FaChartLine, FaBrain, FaCheckCircle, FaTimesCircle, FaBullseye, FaArrowRight } from 'react-icons/fa'
import { Card, Button, Badge, Spinner, ProgressBar, EmptyState } from '../../components/common/UI.jsx'
import { analyzeSkillGap } from '../../services/ai.js'
import { getUserSkills } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const roles = ['Software Engineer', 'Data Scientist', 'DevOps Engineer', 'Full Stack Developer']

export default function SkillGap() {
  const { user, profile } = useAuth()
  const [skills, setSkills] = useState([])
  const [targetRole, setTargetRole] = useState(profile?.career_goal || 'Software Engineer')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loadingSkills, setLoadingSkills] = useState(true)

  useEffect(() => {
    if (user) {
      getUserSkills(user.id).then((s) => { setSkills(s); setLoadingSkills(false) }).catch(() => setLoadingSkills(false))
    }
  }, [user])

  const runAnalysis = async () => {
    setLoading(true)
    try {
      const result = await analyzeSkillGap(skills, targetRole)
      setAnalysis(result)
    } catch {
      toast.error('Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-4">
        <div className="d-flex align-items-center gap-3 mb-2">
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--gradient-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
            <FaChartLine />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>AI Skill Gap Analysis</h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Compare your skills to your dream role</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <Card className="mb-4">
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Configure Analysis</h4>
            <div className="mb-3">
              <label className="forge-label">Target Role</label>
              <select className="forge-input" value={targetRole} onChange={(e) => setTargetRole(e.target.value)}>
                {roles.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div className="mb-3">
              <label className="forge-label">Your Current Skills ({skills.length})</label>
              <div className="d-flex flex-wrap gap-2" style={{ minHeight: 40, padding: '0.75rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                {skills.length === 0 ? (
                  <span style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>No skills added yet</span>
                ) : (
                  skills.map((s) => <Badge key={s.id} variant="primary">{s.skill_name}</Badge>)
                )}
              </div>
              {skills.length === 0 && (
                <Link to="/dashboard/profile" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Add skills to your profile →</Link>
              )}
            </div>

            <Button variant="primary" className="w-100" onClick={runAnalysis} disabled={loading}>
              {loading ? <><Spinner size="sm" /> Analyzing...</> : <><FaBrain /> Run AI Analysis</>}
            </Button>
          </Card>

          <Card>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.75rem' }}>How It Works</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem', color: 'var(--gray-600)' }}>
              {['AI compares your skills to role requirements', 'Identifies gaps and strengths', 'Prioritizes what to learn next', 'Recommends targeted resources'].map((item, i) => (
                <li key={i} style={{ padding: '0.4rem 0' }}>
                  <FaCheckCircle style={{ color: 'var(--color-secondary)', fontSize: '0.75rem', marginRight: '0.5rem' }} /> {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="col-lg-8">
          {loading ? (
            <Card className="text-center" style={{ padding: '3rem' }}>
              <Spinner size="lg" label="AI is analyzing your skill gaps..." />
            </Card>
          ) : analysis ? (
            <div>
              {/* Summary */}
              <div className="row g-3 mb-4">
                <div className="col-4">
                  <Card className="text-center" style={{ padding: '1.25rem' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-secondary)' }}>{analysis.match_percentage}%</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Match</div>
                  </Card>
                </div>
                <div className="col-4">
                  <Card className="text-center" style={{ padding: '1.25rem' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--error)' }}>{analysis.gap_percentage}%</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Gap</div>
                  </Card>
                </div>
                <div className="col-4">
                  <Card className="text-center" style={{ padding: '1.25rem' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>{analysis.matched_skills.length}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Matched</div>
                  </Card>
                </div>
              </div>

              {/* Matched Skills */}
              <Card className="mb-4">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <FaCheckCircle style={{ color: 'var(--color-secondary)' }} />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>Skills You Have ({analysis.matched_skills.length})</h4>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {analysis.matched_skills.map((s, i) => (
                    <Badge key={i} variant="success"><FaCheckCircle /> {s}</Badge>
                  ))}
                  {analysis.matched_skills.length === 0 && <span style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>No matching skills yet — time to learn!</span>}
                </div>
              </Card>

              {/* Missing Skills */}
              <Card className="mb-4">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <FaTimesCircle style={{ color: 'var(--error)' }} />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>Skills to Learn ({analysis.missing_skills.length})</h4>
                </div>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {analysis.missing_skills.map((s, i) => (
                    <Badge key={i} variant="error"><FaTimesCircle /> {s}</Badge>
                  ))}
                </div>
                <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: '1rem' }}>
                  <h5 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.75rem' }}><FaBullseye className="me-2" style={{ color: 'var(--color-accent)' }} />AI Recommendations</h5>
                  <div className="d-flex flex-column gap-2">
                    {analysis.recommendations.map((r, i) => (
                      <div key={i} className="d-flex align-items-start gap-2" style={{ padding: '0.75rem', background: 'var(--gradient-hero-soft)', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(245,158,11,0.15)', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', flexShrink: 0, marginTop: 2 }}>
                          {i + 1}
                        </div>
                        <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* All Required */}
              <Card>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>All Required Skills for {analysis.target_role}</h4>
                <div className="d-flex flex-wrap gap-2">
                  {analysis.required_skills.map((s, i) => (
                    <Badge key={i} variant={analysis.matched_skills.includes(s) ? 'success' : 'error'}>{s}</Badge>
                  ))}
                </div>
              </Card>
            </div>
          ) : (
            <Card className="h-100 d-flex align-items-center justify-content-center" style={{ minHeight: 400 }}>
              <EmptyState
                icon={<FaChartLine />}
                title="Run your skill gap analysis"
                message="Select your target role and click 'Run AI Analysis' to see how your current skills compare to what employers expect."
                action={skills.length === 0 ? <Button to="/dashboard/profile" variant="primary" size="sm">Add Skills First</Button> : null}
              />
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
