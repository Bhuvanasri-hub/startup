import { FaBullseye, FaEye, FaUsers, FaHeart, FaRocket, FaShieldAlt, FaLightbulb, FaHandshake } from 'react-icons/fa'
import PageHero from '../../components/common/PageHero.jsx'
import { SectionHeading, Card, Button } from '../../components/common/UI.jsx'

const values = [
  { icon: <FaHeart />, title: 'Student-First', description: 'Every decision we make starts with what is best for our students. Your success is our success.' },
  { icon: <FaLightbulb />, title: 'Innovation', description: 'We push the boundaries of AI to create tools that genuinely help students, not just impress.' },
  { icon: <FaShieldAlt />, title: 'Trust', description: 'We build transparent, honest AI guidance you can rely on. No false promises, just real results.' },
  { icon: <FaHandshake />, title: 'Accessibility', description: 'Quality career guidance should not be limited by geography or income. We make it accessible to all.' },
]

const milestones = [
  { year: '2024', title: 'The Idea', description: 'Founded by engineers who experienced the skills gap firsthand during their own placements.' },
  { year: '2025', title: 'Launch', description: 'CareerForge AI launched with 5 core features and 1,000 early adopters from 12 colleges.' },
  { year: '2025', title: 'Growth', description: 'Reached 50,000+ active students and partnered with 300+ companies for placements.' },
  { year: '2026', title: 'Today', description: 'The most trusted AI career companion for engineering students, expanding globally.' },
]

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="Building the future of career guidance"
        subtitle="CareerForge AI was born from a simple realization: engineering students deserve better than fragmented tools and generic advice. We are building the world's most trusted AI career companion."
      />

      {/* Mission & Vision */}
      <section className="forge-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <Card className="h-100">
                <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1.25rem' }}>
                  <FaBullseye />
                </div>
                <h3>Our Mission</h3>
                <p style={{ color: 'var(--gray-600)', fontSize: '1rem', lineHeight: 1.7, margin: 0 }}>
                  Empower engineering students with personalized AI-powered career guidance, industry-ready skill development, AI mentorship, and placement preparation. We exist to bridge the gap between academic knowledge and career success.
                </p>
              </Card>
            </div>
            <div className="col-lg-6">
              <Card className="h-100">
                <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: 'rgba(16,185,129,0.1)', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1.25rem' }}>
                  <FaEye />
                </div>
                <h3>Our Vision</h3>
                <p style={{ color: 'var(--gray-600)', fontSize: '1rem', lineHeight: 1.7, margin: 0 }}>
                  Become the world's most trusted AI career companion for engineering students. We envision a future where every student, regardless of background, has access to world-class career guidance that adapts to their unique journey.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section style={{ padding: '4rem 0', background: 'var(--gradient-hero-soft)' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="section-eyebrow">The Problem</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
                Engineering students graduate unprepared
              </h2>
              <p style={{ color: 'var(--gray-600)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Students have strong theoretical knowledge but lack practical skills, career clarity, resume quality, interview confidence, and personalized guidance. Existing platforms solve isolated problems instead of providing one integrated ecosystem.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {['No personalized career direction', 'Weak resumes that fail ATS screening', 'Zero interview practice or feedback', 'Fragmented tools that do not connect', 'No visibility into skill gaps'].map((item, i) => (
                  <li key={i} style={{ padding: '0.5rem 0', color: 'var(--gray-700)', fontSize: '0.95rem' }}>
                    <span style={{ color: 'var(--error)', marginRight: '0.5rem', fontWeight: 700 }}>✕</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-6">
              <span className="section-eyebrow" style={{ color: 'var(--color-secondary)' }}>Our Solution</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>
                One AI-powered platform for everything
              </h2>
              <p style={{ color: 'var(--gray-600)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                CareerForge AI guides students from first year through internships and full-time employment with a unified, AI-driven ecosystem.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {['AI-generated personalized career roadmaps', 'ATS-optimized resume builder with scoring', 'Realistic AI mock interviews with feedback', 'Skill gap analysis with targeted learning', 'Complete placement tracking and recruiter portal'].map((item, i) => (
                  <li key={i} style={{ padding: '0.5rem 0', color: 'var(--gray-700)', fontSize: '0.95rem' }}>
                    <span style={{ color: 'var(--color-secondary)', marginRight: '0.5rem', fontWeight: 700 }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="forge-section">
        <div className="container">
          <SectionHeading eyebrow="Our Values" title="What drives us forward" subtitle="The principles that guide every feature we build and every decision we make." />
          <div className="row g-4 mt-2">
            {values.map((v, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <Card className="h-100 text-center">
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(37,99,235,0.08)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', margin: '0 auto 1.25rem' }}>
                    {v.icon}
                  </div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.5rem' }}>{v.title}</h4>
                  <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{v.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '4rem 0', background: 'var(--color-surface)' }}>
        <div className="container">
          <SectionHeading eyebrow="Our Journey" title="From idea to impact" />
          <div className="row mt-4">
            {milestones.map((m, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <div style={{ position: 'relative', paddingBottom: '2rem' }}>
                  <div style={{ width: 3, height: '100%', background: 'var(--gray-200)', position: 'absolute', left: '1.5rem', top: 0, bottom: 0 }} />
                  <div style={{ position: 'relative', paddingLeft: '3.5rem' }}>
                    <div style={{ position: 'absolute', left: 0, top: 0, width: '3rem', height: '3rem', borderRadius: '50%', background: 'var(--gradient-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.75rem', boxShadow: 'var(--shadow-primary)' }}>
                      {m.year}
                    </div>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.5rem' }}>{m.title}</h4>
                    <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{m.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container text-center">
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Join our mission</h2>
          <p style={{ color: 'var(--gray-600)', fontSize: '1.05rem', marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem' }}>
            Be part of the movement that is transforming how engineering students build their careers.
          </p>
          <Button to="/register" variant="primary" size="lg">
            <FaRocket /> Get Started Free
          </Button>
        </div>
      </section>
    </div>
  )
}
