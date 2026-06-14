export const dashboardSummary = {
  student: 'Muskan Sharma',
  targetRole: 'Frontend Developer Intern',
  resumeScore: 78,
  atsMatch: 64,
  readiness: 72,
  completedInterviews: 4,
  nextAction: 'Improve project bullet points with measurable outcomes.',
};

export const scoreBreakdown = [
  { label: 'Skills Match', value: 82, tone: 'blue' },
  { label: 'Project Quality', value: 74, tone: 'green' },
  { label: 'ATS Friendliness', value: 68, tone: 'amber' },
  { label: 'Clarity', value: 81, tone: 'blue' },
  { label: 'Formatting', value: 86, tone: 'green' },
];

export const improvements = [
  {
    title: 'Make project impact visible',
    before: 'Made a website using React.',
    after: 'Built a responsive React dashboard with reusable components, API-ready data views, and role-based progress tracking.',
  },
  {
    title: 'Add missing technical keywords',
    before: 'Worked on frontend pages.',
    after: 'Developed accessible UI screens using React, component state, form validation, responsive CSS, and REST API integration patterns.',
  },
  {
    title: 'Strengthen placement pitch',
    before: 'Created AI resume project.',
    after: 'Created an AI-powered placement preparation platform that analyzes resumes, checks ATS relevance, and generates personalized interview practice.',
  },
];

export const atsKeywords = [
  { skill: 'React', status: 'matched' },
  { skill: 'JavaScript', status: 'matched' },
  { skill: 'REST API', status: 'missing' },
  { skill: 'Testing', status: 'missing' },
  { skill: 'Responsive Design', status: 'matched' },
  { skill: 'TypeScript', status: 'recommended' },
  { skill: 'Git', status: 'matched' },
  { skill: 'Accessibility', status: 'recommended' },
];

export const interviewQuestions = [
  {
    type: 'Project',
    question: 'Explain how HireReady AI analyzes a resume and turns it into interview feedback.',
    difficulty: 'Medium',
  },
  {
    type: 'Technical',
    question: 'How would you design the API flow for uploading and parsing a PDF resume?',
    difficulty: 'Medium',
  },
  {
    type: 'HR',
    question: 'Tell me about one weakness in your resume and how this project helped you identify it.',
    difficulty: 'Easy',
  },
  {
    type: 'System',
    question: 'How would you store interview sessions and track readiness over time?',
    difficulty: 'Hard',
  },
];

export const answerFeedback = {
  question: 'Why should we hire you for a frontend internship?',
  answer:
    'I can build clean React interfaces, understand product requirements, and connect frontend features to backend APIs. My HireReady AI project shows resume parsing flows, dashboards, and AI-based feedback design.',
  scores: [
    { label: 'Clarity', value: 84 },
    { label: 'Structure', value: 76 },
    { label: 'Technical Depth', value: 71 },
    { label: 'Confidence', value: 80 },
  ],
  suggestions: [
    'Start with a sharper one-line summary of your strongest skill.',
    'Mention one measurable result from a project.',
    'Close with why you are a good fit for the company role.',
  ],
};

export const progressTimeline = [
  { week: 'Week 1', goal: 'Resume upload UI, dashboard, role selection', status: 'Ready' },
  { week: 'Week 2', goal: 'Resume scoring, ATS match, suggestions', status: 'Next' },
  { week: 'Week 3', goal: 'Mock interview flow and answer feedback', status: 'Planned' },
  { week: 'Week 4', goal: 'Backend APIs, auth, deployment polish', status: 'Planned' },
];

export const apiRoutes = [
  { method: 'POST', path: '/api/resume/upload', purpose: 'Upload PDF/DOCX and return extracted text metadata' },
  { method: 'POST', path: '/api/resume/analyze', purpose: 'Score resume and generate improvement suggestions' },
  { method: 'POST', path: '/api/ats/match', purpose: 'Compare resume with target role or pasted job description' },
  { method: 'POST', path: '/api/interview/questions', purpose: 'Generate personalized interview questions' },
  { method: 'POST', path: '/api/interview/feedback', purpose: 'Evaluate typed or transcribed interview answers' },
  { method: 'GET', path: '/api/dashboard/summary', purpose: 'Fetch readiness metrics and recent activity' },
];
