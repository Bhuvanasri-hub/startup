import { useState, useEffect } from 'react'
import { FaBook, FaStar, FaClock, FaUser, FaCheckCircle, FaPlay, FaSearch, FaFilter } from 'react-icons/fa'
import { Card, Button, Badge, Spinner, ProgressBar, EmptyState } from '../../components/common/UI.jsx'
import { getCourses, getEnrollments, enrollCourse } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import toast from 'react-hot-toast'

export default function CoursesPage() {
  const { user } = useAuth()
  const [courses, setCourses] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    Promise.all([
      getCourses().catch(() => []),
      user ? getEnrollments(user.id).catch(() => []) : Promise.resolve([]),
    ]).then(([c, e]) => { setCourses(c); setEnrollments(e); setLoading(false) })
  }, [user])

  const categories = ['All', ...new Set(courses.map((c) => c.category).filter(Boolean))]

  const filtered = courses.filter((c) => {
    const matchSearch = c.title?.toLowerCase().includes(search.toLowerCase()) || c.description?.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'All' || c.category === category
    return matchSearch && matchCat
  })

  const isEnrolled = (courseId) => enrollments.some((e) => e.course_id === courseId)

  const handleEnroll = async (courseId) => {
    if (!user) return
    try {
      await enrollCourse(user.id, courseId)
      const e = await getEnrollments(user.id)
      setEnrollments(e)
      toast.success('Enrolled successfully!')
    } catch {
      toast.error('Failed to enroll')
    }
  }

  if (loading) return <Spinner size="lg" label="Loading courses..." />

  return (
    <div>
      <div className="mb-4">
        <div className="d-flex align-items-center gap-3 mb-2">
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--gradient-accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
            <FaBook />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Courses</h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Curated learning resources to advance your career</p>
          </div>
        </div>
      </div>

      {/* My Enrollments */}
      {enrollments.length > 0 && (
        <Card className="mb-4">
          <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem' }}>My Enrolled Courses ({enrollments.length})</h4>
          <div className="row g-3">
            {enrollments.map((en) => (
              <div className="col-md-6" key={en.id}>
                <div style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>{en.courses?.title}</div>
                  <ProgressBar value={en.progress || 0} color="var(--color-secondary)" height="6px" showLabel />
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <Badge variant={en.status === 'completed' ? 'success' : 'primary'}>{en.status}</Badge>
                    {en.course_url && <Button href={en.courses?.course_url} variant="outline" size="sm"><FaPlay /> Continue</Button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Search & Filter */}
      <div className="d-flex flex-column flex-md-row gap-3 mb-4">
        <div className="d-flex align-items-center gap-2" style={{ flex: 1, background: 'var(--color-surface)', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-lg)', padding: '0.5rem 1rem' }}>
          <FaSearch style={{ color: 'var(--gray-400)' }} />
          <input type="text" placeholder="Search courses..." className="w-100" style={{ border: 'none', outline: 'none', background: 'none', fontSize: '0.9rem' }} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="forge-input" style={{ width: 'auto', minWidth: 180 }} value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Courses Grid */}
      {filtered.length === 0 ? (
        <Card className="text-center" style={{ padding: '3rem' }}>
          <EmptyState icon={<FaBook />} title="No courses found" message="Try adjusting your search or filters." />
        </Card>
      ) : (
        <div className="row g-4">
          {filtered.map((course) => (
            <div className="col-md-6 col-lg-4" key={course.id}>
              <Card className="h-100" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ height: 8, background: course.is_free ? 'var(--gradient-secondary)' : 'var(--gradient-accent)' }} />
                <div style={{ padding: '1.5rem' }}>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <Badge variant="primary">{course.category}</Badge>
                    <Badge variant={course.is_free ? 'success' : 'warning'}>{course.is_free ? 'Free' : 'Paid'}</Badge>
                  </div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.5rem', lineHeight: 1.4 }}>{course.title}</h4>
                  <p style={{ color: 'var(--gray-600)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1rem' }}>{course.description}</p>

                  <div className="d-flex flex-wrap gap-3 mb-3" style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>
                    <span className="d-flex align-items-center gap-1"><FaStar style={{ color: 'var(--color-accent)' }} /> {course.rating}</span>
                    <span className="d-flex align-items-center gap-1"><FaClock /> {course.duration_hours}h</span>
                    <span className="d-flex align-items-center gap-1"><FaUser /> {course.instructor}</span>
                  </div>

                  <div className="d-flex align-items-center justify-content-between">
                    <Badge variant="secondary">{course.level}</Badge>
                    {isEnrolled(course.id) ? (
                      <Button variant="outline" size="sm" disabled><FaCheckCircle /> Enrolled</Button>
                    ) : (
                      <Button variant="primary" size="sm" onClick={() => handleEnroll(course.id)}>Enroll</Button>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
