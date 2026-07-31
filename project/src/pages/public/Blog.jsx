import { FaCalendarAlt, FaClock, FaArrowRight, FaUser } from 'react-icons/fa'
import PageHero from '../../components/common/PageHero.jsx'
import { Card, Button, Badge } from '../../components/common/UI.jsx'

const featuredPost = {
  title: 'How AI is Transforming Career Guidance for Engineering Students',
  excerpt: 'AI-powered career platforms are replacing fragmented tools with personalized, adaptive guidance. Here is how it works and why it matters for your placement.',
  category: 'AI & Career',
  author: 'CareerForge Team',
  date: 'Jan 15, 2026',
  readTime: '8 min',
  image: 'https://images.pexels.com/photos/3862153/pexels-photo-3862153.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
}

const posts = [
  {
    title: '5 Resume Mistakes That Get You Rejected by ATS',
    excerpt: 'Applicant Tracking Systems filter out 75% of resumes before a human sees them. Learn the top mistakes and how to fix them.',
    category: 'Resume Tips',
    author: 'Priya Sharma',
    date: 'Jan 12, 2026',
    readTime: '6 min',
    image: 'https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'How to Prepare for Technical Interviews in 8 Weeks',
    excerpt: 'A structured, week-by-week plan to go from zero to interview-ready. Covers DSA, system design, and behavioral prep.',
    category: 'Interview Prep',
    author: 'Rahul Verma',
    date: 'Jan 10, 2026',
    readTime: '10 min',
    image: 'https://images.pexels.com/photos/6209565/pexels-photo-6209565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Top 10 In-Demand Skills for 2026 Engineering Graduates',
    excerpt: 'Based on data from 300+ hiring partners, these are the skills that will get you hired in 2026.',
    category: 'Career Trends',
    author: 'Ananya Gupta',
    date: 'Jan 8, 2026',
    readTime: '7 min',
    image: 'https://images.pexels.com/photos/7212946/pexels-photo-7212946.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Building a Portfolio That Stands Out to Recruiters',
    excerpt: 'Your portfolio is your proof of skill. Learn what recruiters actually look for and how to showcase your projects effectively.',
    category: 'Career Tips',
    author: 'Karan Mehta',
    date: 'Jan 5, 2026',
    readTime: '5 min',
    image: 'https://images.pexels.com/photos/23496662/pexels-photo-23496662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'System Design Interviews: A Beginner Guide',
    excerpt: 'System design can feel intimidating. We break it down into a simple framework you can apply to any problem.',
    category: 'Interview Prep',
    author: 'Arjun Nair',
    date: 'Jan 3, 2026',
    readTime: '12 min',
    image: 'https://images.pexels.com/photos/3865639/pexels-photo-3865639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'How to Network on LinkedIn as a Student',
    excerpt: 'LinkedIn is the most powerful tool for students seeking jobs. Here is how to use it effectively without feeling awkward.',
    category: 'Career Tips',
    author: 'Sneha Reddy',
    date: 'Jan 1, 2026',
    readTime: '6 min',
    image: 'https://images.pexels.com/photos/7870292/pexels-photo-7870292.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
]

const categories = ['All', 'AI & Career', 'Resume Tips', 'Interview Prep', 'Career Trends', 'Career Tips']

export default function Blog() {
  return (
    <div>
      <PageHero
        eyebrow="Blog"
        title="Insights for your career journey"
        subtitle="Expert advice, AI-powered insights, and real success stories to help you forge your future."
      />

      {/* Featured Post */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <Card className="overflow-hidden" style={{ padding: 0 }}>
            <div className="row g-0">
              <div className="col-lg-6">
                <img src={featuredPost.image} alt={featuredPost.title} style={{ width: '100%', height: '100%', minHeight: 300, objectFit: 'cover' }} loading="lazy" />
              </div>
              <div className="col-lg-6 d-flex align-items-center">
                <div style={{ padding: '2.5rem' }}>
                  <Badge variant="primary" className="mb-3">Featured · {featuredPost.category}</Badge>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem', lineHeight: 1.3 }}>{featuredPost.title}</h2>
                  <p style={{ color: 'var(--gray-600)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>{featuredPost.excerpt}</p>
                  <div className="d-flex align-items-center gap-4 mb-3" style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
                    <span className="d-flex align-items-center gap-1"><FaUser /> {featuredPost.author}</span>
                    <span className="d-flex align-items-center gap-1"><FaCalendarAlt /> {featuredPost.date}</span>
                    <span className="d-flex align-items-center gap-1"><FaClock /> {featuredPost.readTime}</span>
                  </div>
                  <Button variant="primary">Read More <FaArrowRight /></Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Categories */}
      <div className="container">
        <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
          {categories.map((cat, i) => (
            <button
              key={i}
              className="btn-forge btn-forge-sm"
              style={{
                background: i === 0 ? 'var(--gradient-primary)' : 'var(--color-surface)',
                color: i === 0 ? 'white' : 'var(--gray-600)',
                border: i === 0 ? 'none' : '1px solid var(--gray-200)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      <section style={{ padding: '2rem 0 5rem' }}>
        <div className="container">
          <div className="row g-4">
            {posts.map((post, i) => (
              <div className="col-md-6 col-lg-4" key={i}>
                <Card className="h-100" style={{ padding: 0, overflow: 'hidden' }}>
                  <div style={{ position: 'relative', overflow: 'hidden', height: 200 }}>
                    <img
                      src={post.image}
                      alt={post.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                      loading="lazy"
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                    />
                    <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                      <Badge variant="primary">{post.category}</Badge>
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.75rem', lineHeight: 1.4 }}>{post.title}</h4>
                    <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>{post.excerpt}</p>
                    <div className="d-flex align-items-center justify-content-between" style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>
                      <span className="d-flex align-items-center gap-1"><FaUser /> {post.author}</span>
                      <span className="d-flex align-items-center gap-1"><FaClock /> {post.readTime}</span>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: '3rem 0', background: 'var(--gradient-hero-soft)' }}>
        <div className="container text-center">
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Subscribe to our newsletter</h3>
          <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>Get the latest career tips and AI insights delivered weekly.</p>
          <form onSubmit={(e) => e.preventDefault()} className="d-flex gap-2 justify-content-center" style={{ maxWidth: 500, margin: '0 auto' }}>
            <input type="email" className="forge-input" placeholder="Enter your email" style={{ flex: 1 }} />
            <button className="btn-forge btn-forge-primary" type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  )
}
