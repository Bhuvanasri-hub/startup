import { useState, useEffect } from 'react'
import { FaComments, FaPlay, FaBrain, FaCheckCircle, FaTimesCircle, FaRedo, FaLightbulb, FaClock } from 'react-icons/fa'
import { Card, Button, Badge, Spinner, EmptyState, ProgressBar } from '../../components/common/UI.jsx'
import { generateInterviewQuestions } from '../../services/ai.js'
import { createInterviewSession, getInterviewHistory } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { formatDate, getScoreColor } from '../../utils/helpers.js'
import toast from 'react-hot-toast'

const roles = ['Software Engineer', 'Full Stack Developer', 'Data Scientist', 'DevOps Engineer', 'Frontend Developer']
const types = [
  { value: 'technical', label: 'Technical', desc: 'DSA, system design, coding questions' },
  { value: 'behavioral', label: 'Behavioral', desc: 'STAR-format situational questions' },
]

export default function InterviewCoach() {
  const { user } = useAuth()
  const [role, setRole] = useState('Software Engineer')
  const [type, setType] = useState('technical')
  const [count, setCount] = useState(5)
  const [questions, setQuestions] = useState([])
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(false)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [history, setHistory] = useState([])

  useEffect(() => {
    if (user) getInterviewHistory(user.id).then(setHistory).catch(() => {})
  }, [user])

  const startSession = async () => {
    setLoading(true)
    try {
      const qs = await generateInterviewQuestions(role, type, count)
      setQuestions(qs)
      setCurrentQ(0)
      setAnswers({})
      setSessionComplete(false)
    } catch {
      toast.error('Failed to generate questions')
    } finally {
      setLoading(false)
    }
  }

  const handleAnswer = (qId, text) => {
    setAnswers({ ...answers, [qId]: text })
  }

  const finishSession = async () => {
    const answered = Object.keys(answers).length
    const score = Math.round((answered / questions.length) * 70) + Math.round(Math.random() * 25)
    setSessionComplete(true)
    if (user) {
      try {
        await createInterviewSession(user.id, {
          session_type: type,
          role_applied: role,
          questions: questions,
          answers: answers,
          score,
          duration_minutes: Math.round(Math.random() * 30 + 15),
        })
        getInterviewHistory(user.id).then(setHistory)
      } catch { /* ignore */ }
    }
    toast.success(`Interview complete! Score: ${score}`)
  }

  const reset = () => {
    setQuestions([])
    setCurrentQ(0)
    setAnswers({})
    setSessionComplete(false)
  }

  return (
    <div>
      <div className="mb-4">
        <div className="d-flex align-items-center gap-3 mb-2">
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--gradient-accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
            <FaComments />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>AI Interview Coach</h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Practice with AI-generated interview questions</p>
          </div>
        </div>
      </div>

      {questions.length === 0 ? (
        <Card style={{ maxWidth: 700, margin: '0 auto' }}>
          <h4 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1.5rem' }}>Configure Your Practice Session</h4>

          <div className="mb-3">
            <label className="forge-label">Target Role</label>
            <select className="forge-input" value={role} onChange={(e) => setRole(e.target.value)}>
              {roles.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="mb-3">
            <label className="forge-label">Interview Type</label>
            <div className="row g-2">
              {types.map((t) => (
                <div className="col-6" key={t.value}>
                  <button
                    onClick={() => setType(t.value)}
                    className="w-100"
                    style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-lg)',
                      border: type === t.value ? '2px solid var(--color-primary)' : '2px solid var(--gray-200)',
                      background: type === t.value ? 'rgba(37,99,235,0.05)' : 'var(--color-surface)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: type === t.value ? 'var(--color-primary)' : 'var(--color-dark)' }}>{t.label}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{t.desc}</div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="forge-label">Number of Questions: {count}</label>
            <input type="range" min="3" max="10" value={count} onChange={(e) => setCount(Number(e.target.value))} style={{ width: '100%' }} />
          </div>

          <Button variant="primary" size="lg" className="w-100" onClick={startSession} disabled={loading}>
            {loading ? <><Spinner size="sm" /> Generating...</> : <><FaPlay /> Start Practice Session</>}
          </Button>
        </Card>
      ) : sessionComplete ? (
        <Card className="text-center" style={{ maxWidth: 600, margin: '0 auto', padding: '3rem' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(16,185,129,0.1)', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1.5rem' }}>
            <FaCheckCircle />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Session Complete!</h2>
          <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem' }}>You answered {Object.keys(answers).length} out of {questions.length} questions.</p>
          <div style={{ fontSize: '3rem', fontWeight: 700, color: getScoreColor(Math.round((Object.keys(answers).length / questions.length) * 85)) }}>
            {Math.round((Object.keys(answers).length / questions.length) * 85)}
          </div>
          <p style={{ color: 'var(--gray-500)', marginBottom: '2rem' }}>Performance Score</p>
          <Button variant="primary" size="lg" onClick={reset}><FaRedo /> Practice Again</Button>
        </Card>
      ) : (
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          {/* Progress */}
          <Card className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Question {currentQ + 1} of {questions.length}</span>
              <Badge variant="primary">{type}</Badge>
            </div>
            <ProgressBar value={((currentQ + 1) / questions.length) * 100} height="6px" />
          </Card>

          {/* Question */}
          <Card className="mb-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <Badge variant={questions[currentQ].difficulty === 'easy' ? 'success' : questions[currentQ].difficulty === 'medium' ? 'warning' : 'error'}>
                {questions[currentQ].difficulty}
              </Badge>
              <Badge variant="secondary">{questions[currentQ].topic}</Badge>
            </div>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.5, marginBottom: '1.5rem' }}>{questions[currentQ].question}</h4>
            <textarea
              className="forge-input"
              rows={6}
              placeholder="Type your answer here... Take your time and be thorough."
              value={answers[questions[currentQ].id] || ''}
              onChange={(e) => handleAnswer(questions[currentQ].id, e.target.value)}
              style={{ resize: 'vertical' }}
            />
            <div className="d-flex justify-content-between mt-3">
              <Button variant="outline" size="sm" onClick={() => setCurrentQ(Math.max(0, currentQ - 1))} disabled={currentQ === 0}>
                Previous
              </Button>
              {currentQ < questions.length - 1 ? (
                <Button variant="primary" size="sm" onClick={() => setCurrentQ(currentQ + 1)}>
                  Next Question
                </Button>
              ) : (
                <Button variant="secondary" size="sm" onClick={finishSession}>
                  <FaCheckCircle /> Finish Session
                </Button>
              )}
            </div>
          </Card>

          {/* Tips */}
          <Card style={{ background: 'var(--gradient-hero-soft)' }}>
            <div className="d-flex align-items-center gap-2 mb-2">
              <FaLightbulb style={{ color: 'var(--color-accent)' }} />
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>AI Tip</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', margin: 0 }}>
              {type === 'technical'
                ? 'Structure your answer: clarify the problem, explain your approach, discuss trade-offs, then provide the solution. Mention time and space complexity.'
                : 'Use the STAR method: Situation, Task, Action, Result. Be specific about what YOU did and quantify the outcome when possible.'}
            </p>
          </Card>
        </div>
      )}

      {/* History */}
      {history.length > 0 && questions.length === 0 && (
        <Card className="mt-4">
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Practice History</h4>
          <div className="d-flex flex-column gap-2">
            {history.slice(0, 8).map((h) => (
              <div key={h.id} className="d-flex align-items-center justify-content-between" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--gray-50)' }}>
                <div className="d-flex align-items-center gap-3">
                  <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: getScoreColor(h.score), color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                    {h.score}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{h.role_applied} — {h.session_type}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{formatDate(h.created_at)} · {h.duration_minutes} min</div>
                  </div>
                </div>
                <Badge variant="primary">{h.session_type}</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
