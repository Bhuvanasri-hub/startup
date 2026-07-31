/**
 * AI Services — Modular architecture for LLM integration.
 * Each function is API-ready: swap the simulation for a real LLM call
 * (edge function / external API) without changing the UI contracts.
 */

function uid() {
  return Math.random().toString(36).slice(2, 10)
}

function scoreText(text) {
  if (!text) return 0
  let score = 50
  if (text.length > 200) score += 15
  if (text.length > 500) score += 10
  if (/\b(react|node|python|java|sql|aws|docker)\b/i.test(text)) score += 15
  if (/\b(experience|built|developed|led|achieved)\b/i.test(text)) score += 10
  return Math.min(score, 95)
}

/** AI Career Mentor — conversational guidance */
export async function askCareerMentor(question, context = {}) {
  await new Promise((r) => setTimeout(r, 900))
  const q = (question || '').toLowerCase()
  const responses = {
    default: `Based on your profile, I recommend focusing on building a strong foundation in data structures and algorithms while working on 2-3 real-world projects. Your career goal of "${context.careerGoal || 'software engineering'}" is achievable with consistent effort. Start with the roadmap I've generated for you and track your progress weekly.`,
    resume: 'Your resume needs quantified achievements. Instead of "worked on a project", write "Built a React app serving 500+ users with 40% performance improvement". Add a skills section with proficiency levels. Keep it to one page and use ATS-friendly formatting.',
    interview: 'For technical interviews, practice 3-5 DSA problems daily for 8 weeks. Focus on arrays, linked lists, trees, and dynamic programming. For HR rounds, prepare STAR-format stories about your projects. Mock interviews will build your confidence.',
    skill: 'Your strongest area is frontend development. To reach senior level, add system design, testing, and CI/CD to your skill set. I recommend the "System Design for Interviews" course and building a full-stack project with deployment.',
  }
  let key = 'default'
  if (/resume/.test(q)) key = 'resume'
  else if (/interview/.test(q)) key = 'interview'
  else if (/skill|learn/.test(q)) key = 'skill'
  return { id: uid(), response: responses[key], timestamp: new Date().toISOString() }
}

/** AI Resume Analyzer — scores resume and returns suggestions */
export async function analyzeResume(resumeText, fileName = 'resume.pdf') {
  await new Promise((r) => setTimeout(r, 1500))
  const score = scoreText(resumeText)
  const atsScore = Math.max(score - 10, 0)
  const suggestions = []
  if (score < 80) suggestions.push('Add measurable achievements with quantifiable metrics')
  if (score < 70) suggestions.push('Include a targeted skills section with proficiency levels')
  if (score < 60) suggestions.push('Use action verbs: Built, Developed, Led, Optimized, Architected')
  suggestions.push('Tailor keywords to each job description for better ATS matching')
  suggestions.push('Add GitHub and LinkedIn profile links in the header')
  const keywords = ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'AWS', 'Git', 'REST API', 'Agile']
  return {
    score,
    ats_score: atsScore,
    feedback: {
      structure: score > 70 ? 'Good structure with clear sections' : 'Needs clearer section organization',
      content: score > 60 ? 'Decent content but needs quantification' : 'Content needs significant improvement',
      formatting: 'ATS-friendly format detected',
    },
    suggestions,
    keywords,
    file_name: fileName,
  }
}

/** AI Interview Coach — generates questions for practice */
export async function generateInterviewQuestions(role = 'Software Engineer', type = 'technical', count = 5) {
  await new Promise((r) => setTimeout(r, 800))
  const technical = [
    { id: uid(), question: 'Explain the difference between arrays and linked lists, and when you would use each.', difficulty: 'easy', topic: 'Data Structures' },
    { id: uid(), question: 'How does garbage collection work in JavaScript?', difficulty: 'medium', topic: 'JavaScript' },
    { id: uid(), question: 'Design a URL shortener like bit.ly. Walk through your architecture.', difficulty: 'hard', topic: 'System Design' },
    { id: uid(), question: 'What happens when you type a URL into the browser and press enter?', difficulty: 'medium', topic: 'Networking' },
    { id: uid(), question: 'Implement a function to detect a cycle in a linked list.', difficulty: 'medium', topic: 'Algorithms' },
    { id: uid(), question: 'Explain event delegation in JavaScript and why it is useful.', difficulty: 'easy', topic: 'JavaScript' },
    { id: uid(), question: 'What is the CAP theorem and how does it apply to distributed systems?', difficulty: 'hard', topic: 'System Design' },
  ]
  const behavioral = [
    { id: uid(), question: 'Tell me about a time you faced a difficult technical challenge and how you solved it.', difficulty: 'medium', topic: 'Behavioral' },
    { id: uid(), question: 'Describe a situation where you disagreed with a teammate. How did you resolve it?', difficulty: 'medium', topic: 'Behavioral' },
    { id: uid(), question: 'Tell me about a project you are proud of and your role in it.', difficulty: 'easy', topic: 'Behavioral' },
    { id: uid(), question: 'How do you handle tight deadlines and pressure?', difficulty: 'easy', topic: 'Behavioral' },
    { id: uid(), question: 'Describe a time you failed and what you learned from it.', difficulty: 'medium', topic: 'Behavioral' },
  ]
  const pool = type === 'behavioral' ? behavioral : technical
  return pool.slice(0, count)
}

/** AI Skill Gap Analysis — compares user skills to target role */
export async function analyzeSkillGap(userSkills = [], targetRole = 'Software Engineer') {
  await new Promise((r) => setTimeout(r, 1200))
  const roleSkills = {
    'Software Engineer': ['JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'Docker', 'AWS', 'System Design', 'DSA'],
    'Data Scientist': ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Pandas', 'TensorFlow', 'Data Visualization'],
    'DevOps Engineer': ['Linux', 'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Terraform', 'Bash', 'Monitoring'],
    'Full Stack Developer': ['JavaScript', 'React', 'Node.js', 'SQL', 'MongoDB', 'REST API', 'Git', 'AWS'],
  }
  const required = roleSkills[targetRole] || roleSkills['Software Engineer']
  const userSkillNames = userSkills.map((s) => s.skill_name?.toLowerCase())
  const missing = required.filter((s) => !userSkillNames.includes(s.toLowerCase()))
  const matched = required.filter((s) => userSkillNames.includes(s.toLowerCase()))
  return {
    target_role: targetRole,
    required_skills: required,
    matched_skills: matched,
    missing_skills: missing,
    gap_percentage: Math.round((missing.length / required.length) * 100),
    match_percentage: Math.round((matched.length / required.length) * 100),
    recommendations: missing.map((s) => `Focus on learning ${s} — it is essential for ${targetRole} roles`),
  }
}

/** AI Project Generator — suggests projects based on skills and interests */
export async function generateProjectIdeas(skills = [], interests = [], level = 'intermediate') {
  await new Promise((r) => setTimeout(r, 1000))
  const ideas = [
    { id: uid(), title: 'AI-Powered Study Planner', description: 'Build a web app that uses AI to create personalized study schedules based on deadlines and learning pace.', tech_stack: ['React', 'Node.js', 'OpenAI API', 'PostgreSQL'], difficulty: level, estimated_hours: 60 },
    { id: uid(), title: 'Real-Time Code Collaborator', description: 'A collaborative code editor with live cursors, chat, and syntax highlighting using WebSockets.', tech_stack: ['React', 'Socket.io', 'Node.js', 'Monaco Editor'], difficulty: 'advanced', estimated_hours: 80 },
    { id: uid(), title: 'Student Marketplace', description: 'A campus marketplace where students buy and sell textbooks, electronics, and notes securely.', tech_stack: ['React', 'Express', 'MongoDB', 'Stripe'], difficulty: 'intermediate', estimated_hours: 50 },
    { id: uid(), title: 'Health Tracker Dashboard', description: 'A personal health tracking app with charts, goal setting, and reminder notifications.', tech_stack: ['React', 'Chart.js', 'Firebase', 'PWA'], difficulty: 'beginner', estimated_hours: 30 },
    { id: uid(), title: 'DevLink — Developer Networking', description: 'A LinkedIn-style app for developers to showcase projects, connect, and find mentors.', tech_stack: ['Next.js', 'Prisma', 'PostgreSQL', 'TailwindCSS'], difficulty: 'advanced', estimated_hours: 90 },
  ]
  return ideas.slice(0, 3)
}

/** AI Career Roadmap Generator — creates a step-by-step roadmap */
export async function generateCareerRoadmap(careerGoal = 'Software Engineer', currentLevel = 'beginner', timeline = '6 months') {
  await new Promise((r) => setTimeout(r, 1300))
  const phases = [
    { phase: 1, title: 'Foundation Building', duration: 'Month 1-2', tasks: ['Master one programming language deeply', 'Learn core data structures (arrays, linked lists, stacks, queues)', 'Build 2 small projects to apply basics', 'Set up GitHub and commit daily'], completed: false },
    { phase: 2, title: 'Core Skills Development', duration: 'Month 2-3', tasks: ['Learn a web framework (React or Node.js)', 'Study algorithms: sorting, searching, recursion', 'Build a full-stack CRUD application', 'Learn Git branching and collaboration'], completed: false },
    { phase: 3, title: 'Advanced Topics', duration: 'Month 3-4', tasks: ['Study system design fundamentals', 'Learn databases deeply (SQL + NoSQL)', 'Build a project with authentication and deployment', 'Start solving medium-level DSA problems'], completed: false },
    { phase: 4, title: 'Interview Preparation', duration: 'Month 4-5', tasks: ['Solve 100+ DSA problems across topics', 'Practice system design interviews', 'Prepare behavioral stories in STAR format', 'Do mock interviews weekly'], completed: false },
    { phase: 5, title: 'Job Application & Polish', duration: 'Month 5-6', tasks: ['Polish resume and LinkedIn profile', 'Apply to 50+ relevant positions', 'Network on LinkedIn and attend meetups', 'Prepare for offer negotiation'], completed: false },
  ]
  return {
    title: `Roadmap to ${careerGoal}`,
    career_path: careerGoal,
    description: `A personalized ${timeline} roadmap to become a ${careerGoal}. Starting from ${currentLevel} level.`,
    steps: phases,
    is_ai_generated: true,
  }
}

/** AI Learning Recommendations — suggests courses based on gaps */
export async function getLearningRecommendations(userSkills = [], careerGoal = 'Software Engineer') {
  await new Promise((r) => setTimeout(r, 800))
  const recommendations = [
    { id: uid(), title: 'Full Stack Web Development', reason: 'Aligns with your goal of becoming a full-stack developer', priority: 'high', category: 'Web Development', estimated_weeks: 8 },
    { id: uid(), title: 'Data Structures & Algorithms', reason: 'Essential for cracking coding interviews at top companies', priority: 'high', category: 'Computer Science', estimated_weeks: 12 },
    { id: uid(), title: 'System Design for Interviews', reason: 'Required for senior roles and product-based companies', priority: 'medium', category: 'Architecture', estimated_weeks: 4 },
    { id: uid(), title: 'Cloud Computing with AWS', reason: 'Cloud skills increase your market value by 30%', priority: 'medium', category: 'Cloud', estimated_weeks: 6 },
  ]
  return recommendations
}
