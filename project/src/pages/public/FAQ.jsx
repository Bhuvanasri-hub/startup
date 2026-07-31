import { useState } from 'react'
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa'
import PageHero from '../../components/common/PageHero.jsx'
import { Button } from '../../components/common/UI.jsx'

const faqCategories = [
  {
    category: 'General',
    questions: [
      { q: 'What is CareerForge AI?', a: 'CareerForge AI is an AI-powered career development platform designed specifically for engineering students. It provides personalized career roadmaps, AI mentorship, resume building, mock interviews, skill gap analysis, and placement tracking — all in one integrated platform.' },
      { q: 'Who is CareerForge AI for?', a: 'CareerForge AI is built for engineering students, fresh graduates, placement aspirants, and internship seekers. We also serve colleges, universities, placement officers, recruiters, and training institutes through our College plan.' },
      { q: 'Is CareerForge AI free?', a: 'Yes! Our Free plan includes AI career mentor (5 queries/month), basic resume analysis (1/month), skill tracking, and one career roadmap. Premium and College plans unlock unlimited access to all AI features.' },
      { q: 'Do I need to be an engineering student to use it?', a: 'CareerForge AI is optimized for engineering and tech career paths. While anyone can sign up, our AI models, courses, and roadmaps are tailored for engineering students pursuing software, data, cloud, and DevOps roles.' },
    ],
  },
  {
    category: 'AI Features',
    questions: [
      { q: 'How does the AI Career Mentor work?', a: 'The AI Career Mentor uses your profile, skills, career goals, and progress to provide personalized guidance. Ask it any career-related question and it will give you actionable advice tailored to your situation. The more you use it, the better it understands your journey.' },
      { q: 'Is the resume analysis accurate?', a: 'Our AI analyzes your resume for ATS compatibility, keyword optimization, content quality, and structure. It provides a score and specific, actionable suggestions. While no AI is perfect, our analysis is trained on thousands of successful resumes and current hiring trends.' },
      { q: 'What types of mock interviews are available?', a: 'We offer technical interviews (DSA, system design, language-specific), behavioral interviews (STAR-format questions), and role-specific interviews. The AI generates questions based on your target role and skill level, then provides feedback on your answers.' },
      { q: 'How does skill gap analysis work?', a: 'You add your current skills with proficiency levels. The AI compares them to the requirements of your target role and identifies gaps. It then recommends specific courses and projects to close those gaps, prioritized by importance.' },
    ],
  },
  {
    category: 'Account & Billing',
    questions: [
      { q: 'How do I upgrade to Premium?', a: 'Go to your dashboard settings and click "Upgrade to Premium." We support all major payment methods including UPI, credit/debit cards, and net banking. Premium activates instantly after payment.' },
      { q: 'Can I cancel my subscription?', a: 'Yes, you can cancel anytime from your settings page. You will continue to have Premium access until the end of your billing period, after which your account reverts to the Free plan. No cancellation fees.' },
      { q: 'Do you offer refunds?', a: 'We offer a 7-day money-back guarantee on Premium plans. If you are not satisfied within 7 days, contact our support team for a full refund.' },
      { q: 'Is my data secure?', a: 'Absolutely. We use Supabase with row-level security, encrypted connections, and strict access controls. Your data is never shared with third parties. You can delete your account and all associated data at any time.' },
    ],
  },
  {
    category: 'College Plans',
    questions: [
      { q: 'What is the College plan?', a: 'The College plan is designed for colleges, universities, and training institutes. It includes bulk student onboarding, a placement officer dashboard, recruiter portal access, custom branding, and advanced analytics. Contact our sales team for a custom quote.' },
      { q: 'Can placement officers track student progress?', a: 'Yes. Placement officers get a dashboard showing all students progress, skill levels, resume scores, and placement status. They can generate reports and identify students who need additional support.' },
      { q: 'How does the recruiter portal work?', a: 'Recruiters from partner companies can post jobs, search for candidates based on skills and scores, and view verified profiles. This creates a direct pipeline between your students and hiring companies.' },
    ],
  },
]

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState(0)
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="Find answers to common questions about CareerForge AI. Can't find what you are looking for? Contact our support team."
      />

      <section style={{ padding: '3rem 0 5rem' }}>
        <div className="container">
          <div className="row g-4">
            {/* Category Sidebar */}
            <div className="col-lg-3">
              <div className="d-flex flex-row flex-lg-column gap-2 overflow-auto">
                {faqCategories.map((cat, i) => (
                  <button
                    key={i}
                    onClick={() => { setActiveCategory(i); setOpenIndex(0) }}
                    className="btn-forge btn-forge-sm text-start"
                    style={{
                      background: activeCategory === i ? 'var(--gradient-primary)' : 'var(--color-surface)',
                      color: activeCategory === i ? 'white' : 'var(--gray-600)',
                      border: activeCategory === i ? 'none' : '1px solid var(--gray-200)',
                      whiteSpace: 'nowrap',
                      flex: '1 0 auto',
                    }}
                  >
                    <FaQuestionCircle style={{ marginRight: '0.5rem' }} /> {cat.category}
                  </button>
                ))}
              </div>
            </div>

            {/* Questions */}
            <div className="col-lg-9">
              <div className="d-flex flex-column gap-3">
                {faqCategories[activeCategory].questions.map((item, i) => (
                  <div key={i} className="forge-card" style={{ padding: 0, overflow: 'hidden' }}>
                    <button
                      onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                      style={{
                        width: '100%',
                        padding: '1.25rem 1.5rem',
                        background: 'transparent',
                        border: 'none',
                        textAlign: 'left',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontWeight: 600,
                        fontSize: '1rem',
                        color: 'var(--color-darker)',
                      }}
                    >
                      {item.q}
                      <FaChevronDown style={{ transition: 'transform 0.3s', transform: openIndex === i ? 'rotate(180deg)' : 'none', flexShrink: 0, marginLeft: '1rem' }} />
                    </button>
                    {openIndex === i && (
                      <div style={{ padding: '0 1.5rem 1.25rem', color: 'var(--gray-600)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '3rem 0', background: 'var(--gradient-hero-soft)' }}>
        <div className="container text-center">
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Still have questions?</h3>
          <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>Our support team is here to help you 24/7.</p>
          <Button to="/contact" variant="primary" size="lg">Contact Support</Button>
        </div>
      </section>
    </div>
  )
}
