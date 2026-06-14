import {
  atsBreakdown,
  feedbackRadar,
  interviewQuestions,
  metrics,
  resumeSuggestions,
  weeklyProgress,
} from '../data/platformData.js';

const wait = (payload, delay = 650) =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(payload), delay);
  });

const apiBase = import.meta.env.VITE_API_BASE_URL || '/api';

const mockResumeAnalysis = {
  score: 86,
  atsScore: 82,
  summary: 'Resume is interview-ready for frontend internships with a few ATS keyword gaps.',
  formatting: 'Clean one-page structure. Add tighter spacing in project bullets and keep dates aligned.',
  formattingFeedback: 'Clean one-page structure. Add tighter spacing in project bullets and keep dates aligned.',
  missingSkills: ['TypeScript', 'Unit Testing', 'Performance Metrics', 'Accessibility'],
  improvements: [
    'Rewrite project bullets with action + technology + measurable result.',
    'Add one deployment link and one GitHub link for each major project.',
    'Mention API integration, responsive UI, and testing wherever they are true.',
  ],
  weakSections: [
    { title: 'Project impact', text: 'Good project names, but impact is not quantified yet.' },
    { title: 'ATS keywords', text: 'Frontend role keywords are present but testing and accessibility are missing.' },
    { title: 'Summary line', text: 'Add a two-line profile focused on placement role and strongest stack.' },
  ],
  nextActions: [
    'Add testing and accessibility keywords where they match your real project work.',
    'Quantify the dashboard project with performance, users, or feature-count impact.',
    'Prepare a 90-second interview explanation for your strongest project.',
  ],
  ...resumeSuggestions,
};

async function analyzeResumeWithBackend({ file, targetRole, jobDescription, user }) {
  if (!file || !user || import.meta.env.VITE_USE_MOCK_API === 'true') {
    return null;
  }

  const token = await user.getIdToken();
  const body = new FormData();
  body.append('file', file);
  body.append('targetRole', targetRole || 'Frontend Developer Intern');
  if (jobDescription) body.append('jobDescription', jobDescription);

  const response = await fetch(`${apiBase}/resume/analyze`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || 'Resume analysis API failed.');
  }

  return response.json();
}

export const api = {
  getDashboardSummary: () =>
    wait({
      metrics,
      insight:
        'Your strongest hiring signal is project execution. Add quantified impact and company keywords to improve shortlist probability.',
      weeklyProgress,
    }),
  uploadResume: (file) =>
    wait({
      fileName: file?.name || 'muskan_resume.pdf',
      status: 'uploaded',
    }),
  analyzeResume: async (options = {}) => {
    try {
      const backendResult = await analyzeResumeWithBackend(options);
      if (backendResult) {
        return {
          ...backendResult,
          formatting: backendResult.formattingFeedback,
          source: 'backend',
        };
      }
    } catch (error) {
      return wait({
        ...mockResumeAnalysis,
        source: 'mock-fallback',
        fallbackReason: error.message,
      }, 900);
    }

    return wait({ ...mockResumeAnalysis, source: 'mock' }, 1100);
  },
  matchAts: () =>
    wait({
      score: 78,
      missing: ['TypeScript', 'Unit Testing', 'Performance Optimization'],
      suggestions: ['Add REST API integration examples', 'Mention responsive accessibility decisions'],
      breakdown: atsBreakdown,
    }, 900),
  getInterviewQuestions: () => wait({ questions: interviewQuestions }, 850),
  getInterviewFeedback: () =>
    wait({
      confidence: 82,
      communication: 88,
      technical: 76,
      clarity: 84,
      feedback:
        'Strong answer structure. Add one metric, one tradeoff, and a clearer closing line connected to the target role.',
      radar: feedbackRadar,
    }, 900),
};
