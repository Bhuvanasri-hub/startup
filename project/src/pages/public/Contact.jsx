import { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaClock } from 'react-icons/fa'
import toast from 'react-hot-toast'
import PageHero from '../../components/common/PageHero.jsx'
import { Card } from '../../components/common/UI.jsx'
import { submitContact } from '../../services/api.js'
import { validateEmail } from '../../utils/helpers.js'

const contactInfo = [
  { icon: <FaEnvelope />, title: 'Email', value: 'hello@careerforge.ai', sub: 'We reply within 24 hours' },
  { icon: <FaPhone />, title: 'Phone', value: '+91 80 4567 8900', sub: 'Mon-Fri, 9am-6pm IST' },
  { icon: <FaMapMarkerAlt />, title: 'Office', value: 'Bengaluru, Karnataka, India', sub: 'Indiranagar, 560038' },
  { icon: <FaClock />, title: 'Support Hours', value: '24/7 AI Support', sub: 'Human support during business hours' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name || form.name.trim().length < 2) e.name = 'Enter your name'
    if (!validateEmail(form.email)) e.email = 'Enter a valid email'
    if (!form.message || form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await submitContact(form.name, form.email, form.subject, form.message)
      toast.success('Message sent! We will get back to you within 24 hours.')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with us"
        subtitle="Have a question, partnership idea, or need support? We are here to help. Reach out and we will respond within 24 hours."
      />

      <section style={{ padding: '3rem 0 5rem' }}>
        <div className="container">
          <div className="row g-5">
            {/* Contact Info */}
            <div className="col-lg-4">
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Contact Information</h3>
              <div className="d-flex flex-column gap-3">
                {contactInfo.map((info, i) => (
                  <Card key={i} className="d-flex align-items-start gap-3" style={{ padding: '1.25rem' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'rgba(37,99,235,0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', flexShrink: 0 }}>
                      {info.icon}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{info.title}</div>
                      <div style={{ color: 'var(--gray-700)', fontSize: '0.9rem' }}>{info.value}</div>
                      <div style={{ color: 'var(--gray-400)', fontSize: '0.8rem' }}>{info.sub}</div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-8">
              <Card style={{ padding: '2.5rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Send us a message</h3>
                <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>Fill out the form below and we will get back to you shortly.</p>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="forge-label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        className="forge-input"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                      />
                      {errors.name && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.name}</p>}
                    </div>
                    <div className="col-md-6">
                      <label className="forge-label">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        className="forge-input"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                      />
                      {errors.email && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.email}</p>}
                    </div>
                  </div>
                  <div className="mt-3">
                    <label className="forge-label">Subject (Optional)</label>
                    <input
                      type="text"
                      name="subject"
                      className="forge-input"
                      placeholder="How can we help?"
                      value={form.subject}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mt-3">
                    <label className="forge-label">Message</label>
                    <textarea
                      name="message"
                      className="forge-input"
                      rows={5}
                      placeholder="Tell us more about your inquiry..."
                      value={form.message}
                      onChange={handleChange}
                      style={{ resize: 'vertical' }}
                    />
                    {errors.message && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.message}</p>}
                  </div>
                  <button type="submit" className="btn-forge btn-forge-primary mt-4" disabled={loading}>
                    {loading ? 'Sending...' : <><FaPaperPlane /> Send Message</>}
                  </button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
