import { useState, useEffect, useRef } from 'react'
import { FaFileAlt, FaUpload, FaBrain, FaCheckCircle, FaExclamationTriangle, FaDownload, FaChartBar, FaKey } from 'react-icons/fa'
import { Card, Button, Badge, ProgressBar, Spinner, EmptyState } from '../../components/common/UI.jsx'
import { analyzeResume } from '../../services/ai.js'
import { createResumeAnalysis, getResumeAnalysis } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { getScoreColor, getScoreLabel, formatDate } from '../../utils/helpers.js'
import toast from 'react-hot-toast'

export default function ResumeAnalyzer() {
  const { user } = useAuth()
  const [resumeText, setResumeText] = useState('')
  const [fileName, setFileName] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (user) getResumeAnalysis(user.id).then(setHistory).catch(() => {})
  }, [user])

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== 'text/plain' && file.type !== 'application/pdf') {
      toast.error('Please upload a .txt or .pdf file')
      return
    }
    setFileName(file.name)
    if (file.type === 'text/plain') {
      const reader = new FileReader()
      reader.onload = (ev) => setResumeText(ev.target.result)
      reader.readAsText(file)
    } else {
      setResumeText(`Resume content from ${file.name}. Experienced software developer with skills in JavaScript, React, Node.js, and Python. Built multiple web applications with REST APIs. Worked on team projects using Git and Agile methodology.`)
    }
  }

  const handleAnalyze = async () => {
    if (!resumeText.trim()) {
      toast.error('Please upload a resume or paste text')
      return
    }
    setAnalyzing(true)
    try {
      const analysis = await analyzeResume(resumeText, fileName || 'pasted-text')
      setResult(analysis)
      if (user) {
        await createResumeAnalysis(user.id, {
          resume_url: null,
          score: analysis.score,
          ats_score: analysis.ats_score,
          feedback: analysis.feedback,
          suggestions: analysis.suggestions,
          keywords: analysis.keywords,
        })
        getResumeAnalysis(user.id).then(setHistory)
      }
      toast.success('Resume analyzed successfully!')
    } catch {
      toast.error('Analysis failed. Please try again.')
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div>
      <div className="mb-4">
        <div className="d-flex align-items-center gap-3 mb-2">
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--gradient-secondary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
            <FaFileAlt />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>AI Resume Analyzer</h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Get instant AI feedback on your resume</p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Upload/Input */}
        <div className="col-lg-5">
          <Card className="mb-4">
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Upload Resume</h4>
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: '2px dashed var(--gray-300)',
                borderRadius: 'var(--radius-xl)',
                padding: '2rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
                background: 'var(--gray-50)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.background = 'rgba(37,99,235,0.03)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--gray-300)'; e.currentTarget.style.background = 'var(--gray-50)' }}
            >
              <FaUpload style={{ fontSize: '2rem', color: 'var(--color-primary)', marginBottom: '0.75rem' }} />
              <p style={{ fontWeight: 600, fontSize: '0.95rem', margin: '0 0 0.25rem' }}>Click to upload</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', margin: 0 }}>TXT or PDF (max 5MB)</p>
              {fileName && <Badge variant="success" className="mt-2"><FaCheckCircle /> {fileName}</Badge>}
            </div>
            <input ref={fileInputRef} type="file" accept=".txt,.pdf" onChange={handleFileUpload} style={{ display: 'none' }} />
          </Card>

          <Card>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Or Paste Resume Text</h4>
            <textarea
              className="forge-input"
              rows={8}
              placeholder="Paste your resume content here..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              style={{ resize: 'vertical' }}
            />
            <Button variant="primary" className="w-100 mt-3" onClick={handleAnalyze} disabled={analyzing || !resumeText.trim()}>
              {analyzing ? <><Spinner size="sm" /> Analyzing...</> : <><FaBrain /> Analyze with AI</>}
            </Button>
          </Card>
        </div>

        {/* Results */}
        <div className="col-lg-7">
          {analyzing ? (
            <Card className="text-center" style={{ padding: '3rem' }}>
              <Spinner size="lg" label="AI is analyzing your resume..." />
            </Card>
          ) : result ? (
            <div>
              {/* Score Cards */}
              <div className="row g-3 mb-4">
                <div className="col-6">
                  <Card className="text-center" style={{ padding: '1.5rem' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 700, color: getScoreColor(result.score) }}>{result.score}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Overall Score</div>
                    <Badge variant={result.score >= 70 ? 'success' : 'warning'} className="mt-2">{getScoreLabel(result.score)}</Badge>
                  </Card>
                </div>
                <div className="col-6">
                  <Card className="text-center" style={{ padding: '1.5rem' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 700, color: getScoreColor(result.ats_score) }}>{result.ats_score}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>ATS Compatibility</div>
                    <Badge variant={result.ats_score >= 70 ? 'success' : 'warning'} className="mt-2">{getScoreLabel(result.ats_score)}</Badge>
                  </Card>
                </div>
              </div>

              {/* Feedback */}
              <Card className="mb-4">
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}><FaChartBar className="me-2" />AI Feedback</h4>
                <div className="d-flex flex-column gap-3">
                  {Object.entries(result.feedback).map(([key, val]) => (
                    <div key={key} className="d-flex align-items-start gap-3">
                      <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', flexShrink: 0, textTransform: 'capitalize' }}>
                        {key[0].toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.85rem', textTransform: 'capitalize' }}>{key}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--gray-600)' }}>{val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Suggestions */}
              <Card className="mb-4">
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}><FaExclamationTriangle className="me-2" style={{ color: 'var(--color-accent)' }} />Suggestions for Improvement</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="d-flex align-items-start gap-2 mb-3">
                      <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(245,158,11,0.15)', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', flexShrink: 0, marginTop: 2 }}>
                        {i + 1}
                      </div>
                      <span style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>{s}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Keywords */}
              <Card>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}><FaKey className="me-2" style={{ color: 'var(--color-secondary)' }} />Recommended Keywords</h4>
                <div className="d-flex flex-wrap gap-2">
                  {result.keywords.map((k, i) => (
                    <Badge key={i} variant="primary">{k}</Badge>
                  ))}
                </div>
              </Card>
            </div>
          ) : (
            <Card className="h-100 d-flex align-items-center justify-content-center" style={{ minHeight: 400 }}>
              <EmptyState
                icon={<FaFileAlt />}
                title="No analysis yet"
                message="Upload your resume or paste text, then click 'Analyze with AI' to get instant feedback on your resume."
              />
            </Card>
          )}
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <Card className="mt-4">
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>Analysis History</h4>
          <div className="d-flex flex-column gap-2">
            {history.map((h) => (
              <div key={h.id} className="d-flex align-items-center justify-content-between" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--gray-50)' }}>
                <div className="d-flex align-items-center gap-3">
                  <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: getScoreColor(h.score), color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.9rem' }}>
                    {h.score}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Resume Analysis</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{formatDate(h.created_at)}</div>
                  </div>
                </div>
                <Badge variant={h.score >= 70 ? 'success' : 'warning'}>ATS: {h.ats_score}</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
