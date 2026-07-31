import PageHero from '../../components/common/PageHero.jsx'

const sections = [
  {
    title: '1. Information We Collect',
    content: [
      'Account Information: When you create an account, we collect your name, email address, and password (encrypted).',
      'Profile Data: Information you add to your profile including education, skills, career goals, resume, GitHub/LinkedIn links, and certifications.',
      'Usage Data: We collect information about how you use CareerForge AI, including features used, pages visited, and time spent on the platform.',
      'Device Data: We automatically collect device information including browser type, operating system, and IP address for security and analytics purposes.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    content: [
      'To provide and improve our AI-powered career guidance, recommendations, and personalized roadmaps.',
      'To analyze resume content and provide feedback and scoring.',
      'To send you notifications about your progress, upcoming deadlines, and new features.',
      'To connect you with potential employers through our recruiter portal (only with your explicit consent).',
      'To improve our services, develop new features, and ensure platform security.',
    ],
  },
  {
    title: '3. Data Storage and Security',
    content: [
      'Your data is stored securely using Supabase with row-level security (RLS) policies that ensure you can only access your own data.',
      'All data transmission is encrypted using TLS/SSL protocols.',
      'We use industry-standard security measures including encryption, secure access controls, and regular security audits.',
      'Your resume and personal documents are stored in secure, access-controlled storage buckets.',
    ],
  },
  {
    title: '4. Data Sharing',
    content: [
      'We do not sell your personal data to any third party.',
      'We share minimal profile information with recruiters only when you explicitly apply for a position through our recruiter portal.',
      'We may share data with service providers (like our hosting and AI infrastructure providers) who help us operate the platform, under strict confidentiality agreements.',
      'We may disclose information when required by law or to protect our rights and users.',
    ],
  },
  {
    title: '5. Your Rights',
    content: [
      'Access: You can view all your personal data in your profile and dashboard at any time.',
      'Update: You can update your profile information, skills, and career goals at any time.',
      'Deletion: You can delete your account and all associated data permanently from your settings page.',
      'Export: You can request a data export of all your information by contacting our support team.',
      'Opt-out: You can opt out of marketing communications and non-essential notifications in your settings.',
    ],
  },
  {
    title: '6. Cookies',
    content: [
      'We use essential cookies to maintain your session and ensure platform functionality.',
      'We use analytics cookies to understand how users interact with our platform and improve our services.',
      'You can control cookie preferences through your browser settings, though disabling essential cookies may affect platform functionality.',
    ],
  },
  {
    title: '7. Children Privacy',
    content: [
      'CareerForge AI is designed for engineering students who are typically 18 years or older.',
      'We do not knowingly collect data from individuals under 18. If you believe we have collected data from a minor, please contact us immediately.',
    ],
  },
  {
    title: '8. Changes to This Policy',
    content: [
      'We may update this privacy policy from time to time to reflect changes in our practices or legal requirements.',
      'We will notify you of significant changes via email or in-app notification at least 30 days before they take effect.',
      'Continued use of CareerForge AI after changes take effect constitutes acceptance of the updated policy.',
    ],
  },
]

export default function Privacy() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Your privacy is fundamental to us. This policy explains what data we collect, how we use it, and the control you have over it."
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
                If you have questions about this privacy policy or your data, email us at <a href="mailto:privacy@careerforge.ai">privacy@careerforge.ai</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
