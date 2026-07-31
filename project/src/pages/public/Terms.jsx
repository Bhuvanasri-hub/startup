import PageHero from '../../components/common/PageHero.jsx'

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: [
      'By creating an account or using CareerForge AI, you agree to be bound by these Terms of Service. If you do not agree, please do not use the platform.',
      'These terms apply to all users including students, colleges, recruiters, and training institutes.',
    ],
  },
  {
    title: '2. Description of Service',
    content: [
      'CareerForge AI provides AI-powered career development tools including career mentorship, resume analysis, mock interviews, skill gap analysis, roadmaps, project recommendations, and placement tracking.',
      'We offer Free, Premium, and College plans with varying levels of access to features.',
      'We reserve the right to modify, suspend, or discontinue any feature at any time with reasonable notice.',
    ],
  },
  {
    title: '3. User Accounts',
    content: [
      'You must provide accurate and complete information when creating an account.',
      'You are responsible for maintaining the security of your account and password.',
      'You must be at least 18 years old to create an account.',
      'One person or entity may not create multiple accounts to abuse free tier limits.',
      'You are responsible for all activity that occurs under your account.',
    ],
  },
  {
    title: '4. Acceptable Use',
    content: [
      'You agree not to use CareerForge AI for any unlawful purpose or in violation of these terms.',
      'You will not attempt to reverse engineer, decompile, or disassemble any part of the platform.',
      'You will not use automated tools (bots, scrapers) to extract data from the platform without written permission.',
      'You will not upload malicious content, viruses, or code designed to disrupt platform functionality.',
      'You will not harass, abuse, or impersonate other users.',
    ],
  },
  {
    title: '5. AI-Generated Content',
    content: [
      'CareerForge AI uses artificial intelligence to generate career guidance, resume feedback, interview questions, roadmaps, and recommendations.',
      'AI-generated content is for guidance purposes only and should not be considered professional career counseling or legal advice.',
      'We do not guarantee the accuracy, completeness, or applicability of AI-generated content to your specific situation.',
      'You are responsible for evaluating and acting on AI recommendations at your own discretion.',
    ],
  },
  {
    title: '6. Subscriptions and Payments',
    content: [
      'Premium and College plans are paid subscriptions billed monthly or annually in advance.',
      'All payments are processed securely through our payment partners. We do not store your card details.',
      'Subscriptions auto-renew unless cancelled before the renewal date.',
      'We offer a 7-day money-back guarantee on first-time Premium subscriptions.',
      'Prices are subject to change with at least 30 days notice to existing subscribers.',
    ],
  },
  {
    title: '7. Intellectual Property',
    content: [
      'CareerForge AI, including its design, features, and content, is owned by CareerForge AI and protected by intellectual property laws.',
      'User-generated content (profiles, projects, resumes) remains the property of the user.',
      'By uploading content, you grant us a license to process it through our AI systems to provide you with analysis and recommendations.',
      'You may not copy, modify, or distribute our content without written permission.',
    ],
  },
  {
    title: '8. Termination',
    content: [
      'You can delete your account at any time from your settings page.',
      'We may suspend or terminate accounts that violate these terms or engage in abusive behavior.',
      'Upon termination, your data will be permanently deleted within 30 days.',
      'Subscriptions are non-refundable upon termination for cause (violation of terms).',
    ],
  },
  {
    title: '9. Disclaimer of Warranties',
    content: [
      'CareerForge AI is provided "as is" without warranties of any kind, express or implied.',
      'We do not guarantee that the platform will be uninterrupted, error-free, or secure.',
      'We do not guarantee job placement, interview success, or specific career outcomes.',
      'Your success depends on your own effort, skills, and market conditions.',
    ],
  },
  {
    title: '10. Limitation of Liability',
    content: [
      'CareerForge AI shall not be liable for any indirect, incidental, or consequential damages.',
      'Our total liability shall not exceed the amount you have paid us in the 12 months preceding the claim.',
      'We are not liable for any loss of data resulting from platform issues — we recommend exporting important data regularly.',
    ],
  },
]

export default function Terms() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        subtitle="These terms govern your use of CareerForge AI. Please read them carefully before using the platform."
      />
      <section style={{ padding: '3rem 0 5rem' }}>
        <div className="container">
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <p style={{ color: 'var(--gray-600)', marginBottom: '2rem', fontSize: '0.9rem' }}>Last updated: January 2026</p>
            {sections.map((section, i) => (
              <div key={i} className="mb-5">
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{section.title}</h3>
                <ul style={{ paddingLeft: '1.5rem', color: 'var(--gray-700)', lineHeight: 1.8 }}>
                  {section.content.map((item, j) => (
                    <li key={j} style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="forge-card" style={{ background: 'var(--gradient-hero-soft)' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.5rem' }}>Contact Us</h3>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem', margin: 0 }}>
                If you have questions about these terms, email us at <a href="mailto:legal@careerforge.ai">legal@careerforge.ai</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
