import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ErrorBoundary } from './components/common/ErrorBoundary.jsx'
import { Spinner } from './components/common/UI.jsx'
import { useAuth } from './context/AuthContext.jsx'
import PublicLayout from './layouts/PublicLayout.jsx'
import AuthLayout from './layouts/AuthLayout.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'

const Home = lazy(() => import('./pages/public/Home.jsx'))
const About = lazy(() => import('./pages/public/About.jsx'))
const Features = lazy(() => import('./pages/public/Features.jsx'))
const Pricing = lazy(() => import('./pages/public/Pricing.jsx'))
const Contact = lazy(() => import('./pages/public/Contact.jsx'))
const Blog = lazy(() => import('./pages/public/Blog.jsx'))
const Careers = lazy(() => import('./pages/public/Careers.jsx'))
const Privacy = lazy(() => import('./pages/public/Privacy.jsx'))
const Terms = lazy(() => import('./pages/public/Terms.jsx'))
const FAQ = lazy(() => import('./pages/public/FAQ.jsx'))

const Login = lazy(() => import('./pages/auth/Login.jsx'))
const Register = lazy(() => import('./pages/auth/Register.jsx'))
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword.jsx'))
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword.jsx'))

const Dashboard = lazy(() => import('./pages/dashboard/Dashboard.jsx'))
const Profile = lazy(() => import('./pages/dashboard/Profile.jsx'))
const Settings = lazy(() => import('./pages/dashboard/Settings.jsx'))
const AIMentor = lazy(() => import('./pages/dashboard/AIMentor.jsx'))
const ResumeAnalyzer = lazy(() => import('./pages/dashboard/ResumeAnalyzer.jsx'))
const InterviewCoach = lazy(() => import('./pages/dashboard/InterviewCoach.jsx'))
const SkillGap = lazy(() => import('./pages/dashboard/SkillGap.jsx'))
const RoadmapPage = lazy(() => import('./pages/dashboard/RoadmapPage.jsx'))
const CoursesPage = lazy(() => import('./pages/dashboard/CoursesPage.jsx'))
const ProjectsPage = lazy(() => import('./pages/dashboard/ProjectsPage.jsx'))
const CertificatesPage = lazy(() => import('./pages/dashboard/CertificatesPage.jsx'))
const NotificationsPage = lazy(() => import('./pages/dashboard/NotificationsPage.jsx'))

const Loading = () => <Spinner size="lg" label="Loading..." />

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <Loading />
  if (!user) return <Navigate to="/login" replace />
  return children
}

function PublicOnlyRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <Loading />
  if (user) return <Navigate to="/dashboard" replace />
  return children
}

export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/faq" element={<FAQ />} />
          </Route>

          <Route element={<AuthLayout />}>
            <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
            <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
            <Route path="/forgot-password" element={<PublicOnlyRoute><ForgotPassword /></PublicOnlyRoute>} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Route>

          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="ai-mentor" element={<AIMentor />} />
            <Route path="resume-analyzer" element={<ResumeAnalyzer />} />
            <Route path="interview-coach" element={<InterviewCoach />} />
            <Route path="skill-gap" element={<SkillGap />} />
            <Route path="roadmap" element={<RoadmapPage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="certificates" element={<CertificatesPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
