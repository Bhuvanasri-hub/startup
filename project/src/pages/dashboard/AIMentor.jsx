import { useState, useRef, useEffect } from 'react'
import { FaBrain, FaPaperPlane, FaUser, FaTrash, FaLightbulb } from 'react-icons/fa'
import { Card, Button, Spinner } from '../../components/common/UI.jsx'
import { askCareerMentor } from '../../services/ai.js'
import { useAuth } from '../../context/AuthContext.jsx'

const suggestedQuestions = [
  'How can I improve my resume?',
  'What should I learn for software engineering interviews?',
  'How do I prepare for a technical interview in 4 weeks?',
  'What projects should I build to stand out?',
]

export default function AIMentor() {
  const { profile } = useAuth()
  const [messages, setMessages] = useState([
    { role: 'ai', text: `Hello ${profile?.full_name?.split(' ')[0] || 'there'}! I am your AI Career Mentor. Ask me anything about your career, skills, interviews, or job search. How can I help you today?`, timestamp: new Date().toISOString() },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (text) => {
    const question = text || input
    if (!question.trim() || loading) return
    setInput('')
    setMessages((m) => [...m, { role: 'user', text: question, timestamp: new Date().toISOString() }])
    setLoading(true)
    try {
      const res = await askCareerMentor(question, { careerGoal: profile?.career_goal })
      setMessages((m) => [...m, { role: 'ai', text: res.response, timestamp: res.timestamp }])
    } catch {
      setMessages((m) => [...m, { role: 'ai', text: 'Sorry, I could not process your request. Please try again.', timestamp: new Date().toISOString() }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-4">
        <div className="d-flex align-items-center gap-3 mb-2">
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--gradient-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
            <FaBrain />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>AI Career Mentor</h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Your personal AI guide for career advice, 24/7</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <Card style={{ padding: 0, height: 'calc(100vh - 280px)', display: 'flex', flexDirection: 'column' }}>
            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
              {messages.map((msg, i) => (
                <div key={i} className={`d-flex gap-3 mb-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: msg.role === 'ai' ? 'var(--gradient-primary)' : 'var(--gray-200)',
                      color: msg.role === 'ai' ? 'white' : 'var(--gray-600)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.9rem',
                      flexShrink: 0,
                    }}
                  >
                    {msg.role === 'ai' ? <FaBrain /> : <FaUser />}
                  </div>
                  <div
                    style={{
                      maxWidth: '75%',
                      padding: '0.85rem 1.1rem',
                      borderRadius: msg.role === 'ai' ? 'var(--radius-xl) var(--radius-xl) var(--radius-xl) var(--radius-sm)' : 'var(--radius-xl) var(--radius-xl) var(--radius-sm) var(--radius-xl)',
                      background: msg.role === 'ai' ? 'var(--color-surface)' : 'var(--gradient-primary)',
                      color: msg.role === 'ai' ? 'var(--color-dark)' : 'white',
                      fontSize: '0.9rem',
                      lineHeight: 1.6,
                      border: msg.role === 'ai' ? '1px solid var(--gray-200)' : 'none',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="d-flex gap-3 mb-3">
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--gradient-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', flexShrink: 0 }}>
                    <FaBrain />
                  </div>
                  <div style={{ padding: '0.85rem 1.1rem', background: 'var(--color-surface)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)' }}>
                    <div className="d-flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--gray-400)', animation: `pulseGlow 1s ${i * 0.2}s infinite` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--gray-200)' }}>
              <div className="d-flex gap-2">
                <input
                  type="text"
                  className="forge-input"
                  placeholder="Ask me anything about your career..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  style={{ flex: 1 }}
                  disabled={loading}
                />
                <Button variant="primary" onClick={() => handleSend()} disabled={loading || !input.trim()}>
                  <FaPaperPlane />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Suggested Questions */}
        <div className="col-lg-4">
          <Card className="mb-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <FaLightbulb style={{ color: 'var(--color-accent)' }} />
              <h4 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>Suggested Questions</h4>
            </div>
            <div className="d-flex flex-column gap-2">
              {suggestedQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  className="btn-forge btn-forge-sm text-start"
                  style={{ background: 'var(--gray-50)', color: 'var(--gray-700)', border: '1px solid var(--gray-200)', justifyContent: 'flex-start', fontSize: '0.85rem' }}
                >
                  {q}
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Capabilities</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem', color: 'var(--gray-600)' }}>
              {['Career path guidance', 'Interview preparation tips', 'Resume improvement advice', 'Skill development strategy', 'Project recommendations', 'Job search strategies'].map((cap, i) => (
                <li key={i} style={{ padding: '0.4rem 0' }}>
                  <FaLightbulb style={{ color: 'var(--color-accent)', fontSize: '0.7rem', marginRight: '0.5rem' }} /> {cap}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
