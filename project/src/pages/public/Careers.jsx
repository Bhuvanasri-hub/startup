import { FaMapMarkerAlt, FaBriefcase, FaClock, FaArrowRight, FaRocket, FaHeart, FaLaptop, FaGraduationCap } from 'react-icons/fa'
import PageHero from '../../components/common/PageHero.jsx'
import { Card, Button, Badge } from '../../components/common/UI.jsx'

const perks = [
  { icon: <FaRocket />, title: 'Mission-Driven', description: 'Work on products that genuinely help students build their careers.' },
  { icon: <FaHeart />, title: 'Great Culture', description: 'A supportive, inclusive team that values your voice and growth.' },
  { icon: <FaLaptop />, title: 'Remote-First', description: 'Work from anywhere in India. We care about output, not hours.' },
  { icon: <FaGraduationCap />, title: 'Learning Budget', description: '₹50,000 annual learning budget for courses, books, and conferences.' },
]

const openings = [
  { title: 'Senior Frontend Engineer', department: 'Engineering', location: 'Remote (India)', type: 'Full-time', experience: '4+ years' },
  { title: 'AI/ML Engineer', department: 'Engineering', location: 'Bengaluru / Remote', type: 'Full-time', experience: '3+ years' },
  { title: 'Product Designer', department: 'Design', location: 'Bengaluru / Remote', type: 'Full-time', experience: '3+ years' },
  { title: 'Backend Engineer', department: 'Engineering', location: 'Remote (India)', type: 'Full-time', experience: '3+ years' },
  { title: 'Product Manager', department: 'Product', location: 'Bengaluru', type: 'Full-time', experience: '4+ years' },
  { title: 'Growth Marketing Lead', department: 'Marketing', location: 'Bengaluru / Remote', type: 'Full-time', experience: '5+ years' },
  { title: 'Student Success Manager', department: 'Operations', location: 'Bengaluru', type: 'Full-time', experience: '2+ years' },
  { title: 'Content Writer (Career)', department: 'Content', location: 'Remote (India)', type: 'Contract', experience: '2+ years' },
]

export default function Careers() {
  return (
    <div>
      <PageHero
        eyebrow="Careers"
        title="Join us in forging futures"
        subtitle="We are building the world's most trusted AI career companion. Come help millions of engineering students achieve their dreams."
      >
        <Button href="#openings" variant="primary" size="lg">View Open Positions</Button>
      </PageHero>

      {/* Perks */}
      <section className="forge-section">
        <div className="container">
          <div className="row g-4">
            {perks.map((perk, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <Card className="h-100 text-center">
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(37,99,235,0.08)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', margin: '0 auto 1.25rem' }}>
                    {perk.icon}
                  </div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.5rem' }}>{perk.title}</h4>
                  <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{perk.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section id="openings" style={{ padding: '3rem 0 5rem', background: 'var(--gradient-hero-soft)' }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', fontWeight: 700, textAlign: 'center', marginBottom: '0.5rem' }}>Open Positions</h2>
          <p style={{ color: 'var(--gray-600)', textAlign: 'center', marginBottom: '3rem' }}>Find your next role and help us build the future of career guidance.</p>
          <div className="d-flex flex-column gap-3" style={{ maxWidth: 900, margin: '0 auto' }}>
            {openings.map((job, i) => (
              <Card key={i} className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3" style={{ padding: '1.5rem' }}>
                <div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.5rem' }}>{job.title}</h4>
                  <div className="d-flex flex-wrap gap-3" style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
                    <span className="d-flex align-items-center gap-1"><FaBriefcase /> {job.department}</span>
                    <span className="d-flex align-items-center gap-1"><FaMapMarkerAlt /> {job.location}</span>
                    <span className="d-flex align-items-center gap-1"><FaClock /> {job.type}</span>
                    <Badge variant="accent">{job.experience}</Badge>
                  </div>
                </div>
                <Button variant="outline" size="sm">Apply <FaArrowRight /></Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container text-center">
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Don't see the right role?</h3>
          <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>Send us your resume and we will reach out when a matching role opens.</p>
          <Button to="/contact" variant="primary">Send Your Resume</Button>
        </div>
      </section>
    </div>
  )
}
