import { FaBrain, FaFileAlt, FaComments, FaChartLine, FaRocket, FaLightbulb, FaCode, FaGraduationCap, FaBriefcase, FaBell, FaCheck } from 'react-icons/fa'
import PageHero from '../../components/common/PageHero.jsx'
import { SectionHeading, Card, Button, Badge } from '../../components/common/UI.jsx'

const aiFeatures = [
  { icon: <FaBrain />, title: 'AI Career Mentor', description: '24/7 personalized career guidance. Ask about career paths, skill priorities, or interview strategies. The AI mentor adapts to your profile and goals.', benefits: ['Personalized advice based on your profile', 'Answers career questions in real-time', 'Suggests next steps and learning paths'], color: 'var(--color-primary)' },
  { icon: <FaFileAlt />, title: 'AI Resume Analyzer', description: 'Upload your resume and get instant AI analysis. ATS score, keyword suggestions, content feedback, and actionable improvements.', benefits: ['ATS compatibility scoring', 'Keyword optimization suggestions', 'Content and structure feedback'], color: 'var(--color-secondary)' },
  { icon: <FaComments />, title: 'AI Interview Coach', description: 'Practice with realistic mock interviews. Technical, behavioral, and system design questions with instant AI feedback on your answers.', benefits: ['Technical and behavioral questions', 'Real-time feedback on answers', 'Performance tracking over time'], color: 'var(--color-accent)' },
  { icon: <FaChartLine />, title: 'AI Skill Gap Analysis', description: 'AI compares your current skills to your dream role and creates a targeted plan to close the gaps. Know exactly what to learn next.', benefits: ['Role-based skill comparison', 'Prioritized learning recommendations', 'Progress visualization'], color: 'var(--color-primary)' },
  { icon: <FaRocket />, title: 'AI Career Roadmap', description: 'Get a personalized step-by-step roadmap from your current level to your dream job. Phased plans with milestones and timelines.', benefits: ['Custom timeline based on your goals', 'Milestone-based progress tracking', 'Adaptive — updates as you grow'], color: 'var(--color-secondary)' },
  { icon: <FaLightbulb />, title: 'AI Project Generator', description: 'AI suggests real-world projects matched to your skills, interests, and career goals. Build a portfolio that stands out.', benefits: ['Projects matched to your skill level', 'Tech stack recommendations', 'Portfolio-building guidance'], color: 'var(--color-accent)' },
]

const platformFeatures = [
  { icon: <FaGraduationCap />, title: 'Learning Dashboard', description: 'Track courses, progress, and learning milestones in one visual dashboard.' },
  { icon: <FaCode />, title: 'Coding Practice', description: 'Curated coding problems with difficulty levels aligned to your interview prep.' },
  { icon: <FaBriefcase />, title: 'Placement Tracking', description: 'Track applications, interviews, and offers. Never miss a deadline.' },
  { icon: <FaBell />, title: 'Smart Notifications', description: 'Get reminded about deadlines, recommended courses, and upcoming interviews.' },
]

export default function Features() {
  return (
    <div>
      <PageHero
        eyebrow="Features"
        title="AI-powered features that actually help"
        subtitle="Six AI modules plus a complete career development toolkit. Everything works together as one connected ecosystem."
      >
        <Button to="/register" variant="primary" size="lg">Try All Features Free</Button>
      </PageHero>

      {/* AI Features */}
      <section className="forge-section">
        <div className="container">
          <SectionHeading eyebrow="AI Modules" title="Six AI tools, one platform" subtitle="Each AI module is designed to solve a specific career challenge. Together, they form a complete career development engine." />
          <div className="row g-4 mt-2">
            {aiFeatures.map((feat, i) => (
              <div className="col-lg-6" key={i}>
                <Card className="h-100">
                  <div className="d-flex align-items-start gap-4">
                    <div style={{ width: 64, height: 64, borderRadius: 'var(--radius-xl)', background: `${feat.color}15`, color: feat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', flexShrink: 0 }}>
                      {feat.icon}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{feat.title}</h4>
                      <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1rem' }}>{feat.description}</p>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {feat.benefits.map((b, j) => (
                          <li key={j} className="d-flex align-items-start gap-2 mb-2">
                            <FaCheck style={{ color: feat.color, fontSize: '0.8rem', marginTop: 4, flexShrink: 0 }} />
                            <span style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section style={{ padding: '4rem 0', background: 'var(--gradient-hero-soft)' }}>
        <div className="container">
          <SectionHeading eyebrow="Platform Tools" title="More than just AI" subtitle="Comprehensive tools that support every aspect of your career development journey." />
          <div className="row g-4 mt-2">
            {platformFeatures.map((feat, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <Card glass className="h-100 text-center">
                  <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', margin: '0 auto 1rem' }}>
                    {feat.icon}
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>{feat.title}</h4>
                  <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>{feat.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container text-center">
          <Badge variant="primary" className="mb-3">Get Started</Badge>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 700, marginBottom: '1rem' }}>
            Experience all features free
          </h2>
          <p style={{ color: 'var(--gray-600)', fontSize: '1.05rem', marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem' }}>
            No credit card required. Start with our free plan and upgrade when you are ready for unlimited access.
          </p>
          <Button to="/register" variant="primary" size="lg">Create Free Account</Button>
        </div>
      </section>
    </div>
  )
}
