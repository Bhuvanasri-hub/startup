import { FaCheck, FaRocket, FaStar, FaCrown, FaBuilding } from 'react-icons/fa'
import { useState } from 'react'
import PageHero from '../../components/common/PageHero.jsx'
import { Button, Card, Badge } from '../../components/common/UI.jsx'
import toast from 'react-hot-toast'

const plans = [
  {
    name: 'Free',
    icon: <FaRocket />,
    price: { monthly: 0, yearly: 0 },
    description: 'Perfect for getting started with AI-powered career guidance.',
    features: [
      'AI Career Mentor (5 queries/month)',
      'Basic resume analysis (1/month)',
      'Skill tracking & profile',
      'Career roadmap (1 roadmap)',
      'Community access',
      'Basic notifications',
    ],
    cta: 'Start Free',
    highlighted: false,
    color: 'var(--color-primary)',
  },
  {
    name: 'Premium',
    icon: <FaStar />,
    price: { monthly: 499, yearly: 4999 },
    description: 'Everything you need to land your dream job with AI.',
    features: [
      'Unlimited AI Career Mentor',
      'Unlimited resume analysis',
      'Unlimited AI mock interviews',
      'AI Skill Gap Analysis',
      'Unlimited career roadmaps',
      'AI Project Generator',
      'Priority support',
      'Advanced analytics',
      'Certificate verification',
    ],
    cta: 'Go Premium',
    highlighted: true,
    color: 'var(--color-secondary)',
  },
  {
    name: 'College',
    icon: <FaBuilding />,
    price: { monthly: 199, yearly: 1999 },
    description: 'For colleges and universities placing students at scale.',
    features: [
      'Everything in Premium',
      'Bulk student onboarding',
      'Placement officer dashboard',
      'Recruiter portal access',
      'Custom branding',
      'Analytics & reports',
      'Dedicated account manager',
      'Training institute tools',
    ],
    cta: 'Contact Sales',
    highlighted: false,
    color: 'var(--color-accent)',
  },
]

const comparison = [
  { feature: 'AI Career Mentor', free: '5/month', premium: 'Unlimited', college: 'Unlimited' },
  { feature: 'Resume Analysis', free: '1/month', premium: 'Unlimited', college: 'Unlimited' },
  { feature: 'Mock Interviews', free: '—', premium: 'Unlimited', college: 'Unlimited' },
  { feature: 'Skill Gap Analysis', free: '—', premium: 'Included', college: 'Included' },
  { feature: 'Career Roadmaps', free: '1', premium: 'Unlimited', college: 'Unlimited' },
  { feature: 'Project Generator', free: '—', premium: 'Included', college: 'Included' },
  { feature: 'Placement Tracking', free: 'Basic', premium: 'Advanced', college: 'Advanced' },
  { feature: 'Recruiter Portal', free: '—', premium: '—', college: 'Included' },
  { feature: 'Analytics', free: 'Basic', premium: 'Advanced', college: 'Custom' },
  { feature: 'Support', free: 'Community', premium: 'Priority', college: 'Dedicated' },
]

export default function Pricing() {
  const [billing, setBilling] = useState('monthly')

  const handleCta = (plan) => {
    if (plan.name === 'Free') {
      window.location.href = '/register'
    } else if (plan.name === 'College') {
      window.location.href = '/contact'
    } else {
      toast.success('Payment integration coming soon! You will be redirected to checkout.')
    }
  }

  return (
    <div>
      <PageHero
        eyebrow="Pricing"
        title="Simple, transparent pricing"
        subtitle="Start free, upgrade when you are ready. No hidden fees, cancel anytime."
      />

      {/* Billing Toggle */}
      <div className="text-center mb-5">
        <div className="d-inline-flex align-items-center gap-3" style={{ background: 'var(--color-surface)', padding: '0.5rem', borderRadius: 'var(--radius-full)', boxShadow: 'var(--shadow-sm)' }}>
          <button
            onClick={() => setBilling('monthly')}
            style={{
              padding: '0.5rem 1.5rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              fontWeight: 600,
              fontSize: '0.9rem',
              background: billing === 'monthly' ? 'var(--gradient-primary)' : 'transparent',
              color: billing === 'monthly' ? 'white' : 'var(--gray-600)',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling('yearly')}
            style={{
              padding: '0.5rem 1.5rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              fontWeight: 600,
              fontSize: '0.9rem',
              background: billing === 'yearly' ? 'var(--gradient-primary)' : 'transparent',
              color: billing === 'yearly' ? 'white' : 'var(--gray-600)',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}
          >
            Yearly <Badge variant="success" className="ms-1">Save 17%</Badge>
          </button>
        </div>
      </div>

      {/* Plans */}
      <section style={{ padding: '0 0 4rem' }}>
        <div className="container">
          <div className="row g-4 justify-content-center">
            {plans.map((plan) => (
              <div className="col-md-6 col-lg-4" key={plan.name}>
                <div
                  className={`forge-card h-100 ${plan.highlighted ? 'animate-pulse-glow' : ''}`}
                  style={{
                    border: plan.highlighted ? `2px solid ${plan.color}` : '1px solid var(--gray-100)',
                    position: 'relative',
                    transform: plan.highlighted ? 'scale(1.02)' : 'none',
                  }}
                >
                  {plan.highlighted && (
                    <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)' }}>
                      <Badge variant="secondary" style={{ padding: '0.4rem 1rem', fontWeight: 600 }}>Most Popular</Badge>
                    </div>
                  )}
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: `${plan.color}15`, color: plan.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                      {plan.icon}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>{plan.name}</h4>
                    </div>
                  </div>
                  <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.5rem', minHeight: 50 }}>{plan.description}</p>

                  <div className="mb-4">
                    <div className="d-flex align-items-baseline gap-1">
                      <span style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-darker)' }}>
                        ₹{billing === 'monthly' ? plan.price.monthly : plan.price.yearly}
                      </span>
                      <span style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>
                        {plan.price.monthly === 0 ? 'forever' : billing === 'monthly' ? '/month' : '/year'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCta(plan)}
                    className="btn-forge w-100 mb-4"
                    style={{
                      background: plan.highlighted ? 'var(--gradient-primary)' : 'transparent',
                      color: plan.highlighted ? 'white' : plan.color,
                      border: plan.highlighted ? 'none' : `2px solid ${plan.color}`,
                      boxShadow: plan.highlighted ? 'var(--shadow-primary)' : 'none',
                    }}
                  >
                    {plan.cta}
                  </button>

                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {plan.features.map((f, i) => (
                      <li key={i} className="d-flex align-items-start gap-2 mb-3">
                        <div style={{ width: 20, height: 20, borderRadius: '50%', background: `${plan.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                          <FaCheck style={{ color: plan.color, fontSize: '0.65rem' }} />
                        </div>
                        <span style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section style={{ padding: '3rem 0 5rem', background: 'var(--gradient-hero-soft)' }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', fontWeight: 700, textAlign: 'center', marginBottom: '2rem' }}>Compare all features</h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="table" style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <thead>
                <tr style={{ background: 'var(--color-darker)', color: 'white' }}>
                  <th style={{ padding: '1rem 1.5rem', color: 'white' }}>Feature</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'white', textAlign: 'center' }}>Free</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'white', textAlign: 'center' }}>Premium</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'white', textAlign: 'center' }}>College</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--gray-100)' }}>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 500, fontSize: '0.9rem' }}>{row.feature}</td>
                    <td style={{ padding: '1rem 1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--gray-600)' }}>{row.free}</td>
                    <td style={{ padding: '1rem 1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--gray-600)', background: 'rgba(16,185,129,0.03)' }}>{row.premium}</td>
                    <td style={{ padding: '1rem 1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--gray-600)' }}>{row.college}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}
