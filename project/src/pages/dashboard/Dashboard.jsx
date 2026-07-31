import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaRocket, FaBrain, FaFileAlt, FaComments, FaChartLine, FaRoad, FaBook, FaCode, FaAward, FaArrowRight, FaTrophy, FaFire, FaBullseye, FaCalendarAlt, FaCheckCircle, FaPlus } from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext.jsx'
import { Card, ProgressBar, Button, Badge, Spinner, EmptyState } from '../../components/common/UI.jsx'
import { getUserSkills, getRoadmaps, getEnrollments, getNotifications, getInterviewHistory, getResumeAnalysis } from '../../services/api.js'
import { getLearningRecommendations } from '../../services/ai.js'
import { formatRelativeTime, getScoreColor, getScoreLabel } from '../../utils/helpers.js'

const quickActions = [
  { icon: <FaBrain />, label: 'Ask AI Mentor', path: '/dashboard/ai-mentor', color: 'var(--color-primary)' },
  { icon: <FaFileAlt />, label: 'Analyze Resume', path: '/dashboard/resume-analyzer', color: 'var(--color-secondary)' },
  { icon: <FaComments />, label: 'Mock Interview', path: '/dashboard/interview-coach', color: 'var(--color-accent)' },
  { icon: <FaRoad />, label: 'View Roadmap', path: '/dashboard/roadmap', color: 'var(--color-primary)' },
]

export default function Dashboard() {
  const { user, profile } = useAuth()
  const [loading, setLoading] = useState(true)
  const [skills, setSkills] = useState([])
  const [roadmaps, setRoadmaps] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const [notifications, setNotifications] = useState([])
  const [interviews, setInterviews] = useState([])
  const [resumeAnalysis, setResumeAnalysis] = useState([])
  const [recommendations, setRecommendations] = useState([])

  useEffect(() => {
    if (!user) return
    Promise.all([
      getUserSkills(user.id).catch(() => []),
      getRoadmaps(user.id).catch(() => []),
      getEnrollments(user.id).catch(() => []),
      getNotifications(user.id).catch(() => []),
      getInterviewHistory(user.id).catch(() => []),
      getResumeAnalysis(user.id).catch(() => []),
      getLearningRecommendations().catch(() => []),
    ]).then(([sk, rm, en, no, iv, ra, rec]) => {
      setSkills(sk)
      setRoadmaps(rm)
      setEnrollments(en)
      setNotifications(no)
      setInterviews(iv)
      setResumeAnalysis(ra)
      setRecommendations(rec)
      setLoading(false)
    })
  }, [user])

  if (loading) return <Spinner size="lg" label="Loading your dashboard..." />

  const firstName = profile?.full_name?.split(' ')[0] || 'there'
  const avgSkill = skills.length > 0 ? Math.round(skills.reduce((a, s) => a + (s.proficiency || 0), 0) / skills.length) : 0
  const latestResume = resumeAnalysis[0]
  const activeRoadmap = roadmaps[0]
  const unreadNotifs = notifications.filter((n) => !n.is_read).length
  const completedCourses = enrollments.filter((e) => e.status === 'completed').length
  const avgInterviewScore = interviews.length > 0 ? Math.round(interviews.reduce((a, i) => a + (i.score || 0), 0) / interviews.length) : 0

  return (
    <div>
      {/* Welcome Section */}
      <div className="animate-fade-in-up mb-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              Welcome back, {firstName}! 👋
            </h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.95rem' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} — Let's keep forging your future.
            </p>
          </div>
          <Button to="/dashboard/ai-mentor" variant="primary">
            <FaBrain /> Ask AI Mentor
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3">
          <Card style={{ padding: '1.25rem' }}>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                <FaChartLine />
              </div>
              <Badge variant="primary">{skills.length} skills</Badge>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{avgSkill}%</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '0.25rem' }}>Avg Skill Level</div>
          </Card>
        </div>
        <div className="col-6 col-lg-3">
          <Card style={{ padding: '1.25rem' }}>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(16,185,129,0.1)', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                <FaFileAlt />
              </div>
              <Badge variant={latestResume?.score >= 70 ? 'success' : 'warning'}>{getScoreLabel(latestResume?.score || 0)}</Badge>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1, color: getScoreColor(latestResume?.score || 0) }}>{latestResume?.score || 0}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '0.25rem' }}>Resume Score</div>
          </Card>
        </div>
        <div className="col-6 col-lg-3">
          <Card style={{ padding: '1.25rem' }}>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(245,158,11,0.1)', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                <FaBook />
              </div>
              <Badge variant="accent">{completedCourses} done</Badge>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{enrollments.length}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '0.25rem' }}>Courses Enrolled</div>
          </Card>
        </div>
        <div className="col-6 col-lg-3">
          <Card style={{ padding: '1.25rem' }}>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                <FaComments />
              </div>
              <Badge variant="primary">{interviews.length} sessions</Badge>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1, color: getScoreColor(avgInterviewScore) }}>{avgInterviewScore}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '0.25rem' }}>Avg Interview Score</div>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row g-3 mb-4">
        {quickActions.map((action, i) => (
          <div className="col-6 col-lg-3" key={i}>
            <Link to={action.path} style={{ textDecoration: 'none' }}>
              <Card className="d-flex align-items-center gap-3" style={{ padding: '1.25rem' }}>
                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: `${action.color}15`, color: action.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', flexShrink: 0 }}>
                  {action.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-darker)' }}>{action.label}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>Click to start</div>
                </div>
              </Card>
            </Link>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Left Column */}
        <div className="col-lg-8">
          {/* Skill Progress */}
          <Card className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 style={{ fontSize: '1.15rem', fontWeight: 600, margin: 0 }}>Skill Progress</h4>
              <Link to="/dashboard/skill-gap" style={{ fontSize: '0.85rem', fontWeight: 600 }}>View All <FaArrowRight style={{ fontSize: '0.7rem' }} /></Link>
            </div>
            {skills.length === 0 ? (
              <EmptyState icon={<FaChartLine />} title="No skills added yet" message="Add your skills to track progress and get AI recommendations." action={<Button to="/dashboard/profile" variant="primary" size="sm"><FaPlus /> Add Skills</Button>} />
            ) : (
              <div className="d-flex flex-column gap-3">
                {skills.slice(0, 5).map((skill) => (
                  <div key={skill.id}>
                    <div className="d-flex justify-content-between mb-1">
                      <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{skill.skill_name}</span>
                      <span style={{ fontSize: '0.85rem', color: getScoreColor(skill.proficiency), fontWeight: 600 }}>{skill.proficiency}%</span>
                    </div>
                    <ProgressBar value={skill.proficiency} color={getScoreColor(skill.proficiency)} height="6px" />
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Learning Roadmap */}
          <Card className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 style={{ fontSize: '1.15rem', fontWeight: 600, margin: 0 }}>Career Roadmap</h4>
              <Link to="/dashboard/roadmap" style={{ fontSize: '0.85rem', fontWeight: 600 }}>View All <FaArrowRight style={{ fontSize: '0.7rem' }} /></Link>
            </div>
            {activeRoadmap ? (
              <div>
                <div className="d-flex align-items-center gap-2 mb-3">
                  <FaRoad style={{ color: 'var(--color-primary)' }} />
                  <span style={{ fontWeight: 600, fontSize: '1rem' }}>{activeRoadmap.title}</span>
                  {activeRoadmap.is_ai_generated && <Badge variant="primary"><FaBrain /> AI Generated</Badge>}
                </div>
                <ProgressBar value={activeRoadmap.progress || 0} color="var(--color-primary)" height="8px" showLabel />
                <div className="mt-3" style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
                  {activeRoadmap.description}
                </div>
              </div>
            ) : (
              <EmptyState icon={<FaRoad />} title="No roadmap yet" message="Generate an AI-powered career roadmap tailored to your goals." action={<Button to="/dashboard/roadmap" variant="primary" size="sm"><FaBrain /> Generate Roadmap</Button>} />
            )}
          </Card>

          {/* AI Recommendations */}
          <Card>
            <div className="d-flex align-items-center gap-2 mb-3">
              <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>
                <FaBrain />
              </div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: 600, margin: 0 }}>AI Recommendations</h4>
            </div>
            <div className="d-flex flex-column gap-3">
              {recommendations.slice(0, 4).map((rec, i) => (
                <div key={rec.id || i} className="d-flex align-items-start gap-3" style={{ padding: '0.75rem', background: 'var(--gradient-hero-soft)', borderRadius: 'var(--radius-lg)' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: rec.priority === 'high' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)', color: rec.priority === 'high' ? 'var(--error)' : 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0 }}>
                    <FaBullseye />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{rec.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-600)' }}>{rec.reason}</div>
                    <div className="d-flex gap-2 mt-1">
                      <Badge variant={rec.priority === 'high' ? 'error' : 'warning'}>{rec.priority} priority</Badge>
                      <Badge variant="primary">{rec.estimated_weeks} weeks</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="col-lg-4">
          {/* Recent Activities */}
          <Card className="mb-4">
            <h4 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1rem' }}>Recent Activities</h4>
            <div className="d-flex flex-column gap-3">
              {interviews.slice(0, 2).map((iv) => (
                <div key={iv.id} className="d-flex align-items-start gap-3">
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0 }}>
                    <FaComments />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>Mock interview: {iv.session_type}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{formatRelativeTime(iv.created_at)}</div>
                  </div>
                </div>
              ))}
              {resumeAnalysis.slice(0, 2).map((ra) => (
                <div key={ra.id} className="d-flex align-items-start gap-3">
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(16,185,129,0.1)', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0 }}>
                    <FaFileAlt />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>Resume analyzed — Score: {ra.score}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{formatRelativeTime(ra.created_at)}</div>
                  </div>
                </div>
              ))}
              {enrollments.slice(0, 2).map((en) => (
                <div key={en.id} className="d-flex align-items-start gap-3">
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(245,158,11,0.1)', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0 }}>
                    <FaBook />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>Enrolled: {en.courses?.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{formatRelativeTime(en.created_at)}</div>
                  </div>
                </div>
              ))}
              {interviews.length === 0 && resumeAnalysis.length === 0 && enrollments.length === 0 && (
                <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem', textAlign: 'center', padding: '1rem 0' }}>No recent activity yet</p>
              )}
            </div>
          </Card>

          {/* Upcoming Tasks */}
          <Card className="mb-4">
            <h4 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1rem' }}>Upcoming Tasks</h4>
            <div className="d-flex flex-column gap-2">
              {[
                { task: 'Complete React module', deadline: '2 days', priority: 'high' },
                { task: 'Mock interview practice', deadline: '3 days', priority: 'medium' },
                { task: 'Update resume with new project', deadline: '5 days', priority: 'low' },
                { task: 'Apply to 5 companies', deadline: '1 week', priority: 'high' },
              ].map((task, i) => (
                <div key={i} className="d-flex align-items-center gap-3" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--gray-50)' }}>
                  <FaCheckCircle style={{ color: task.priority === 'high' ? 'var(--error)' : 'var(--color-accent)', fontSize: '0.9rem', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>{task.task}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}><FaCalendarAlt style={{ fontSize: '0.65rem', marginRight: '0.25rem' }} />{task.deadline} left</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Saved Courses */}
          <Card>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 style={{ fontSize: '1.15rem', fontWeight: 600, margin: 0 }}>Saved Courses</h4>
              <Link to="/dashboard/courses" style={{ fontSize: '0.85rem', fontWeight: 600 }}>View All</Link>
            </div>
            {enrollments.length === 0 ? (
              <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem', textAlign: 'center', padding: '1rem 0' }}>No saved courses yet</p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {enrollments.slice(0, 3).map((en) => (
                  <div key={en.id}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.25rem' }}>{en.courses?.title}</div>
                    <ProgressBar value={en.progress || 0} color="var(--color-secondary)" height="5px" showLabel />
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
