import {
  answerFeedback,
  apiRoutes,
  atsKeywords,
  dashboardSummary,
  improvements,
  interviewQuestions,
  progressTimeline,
  scoreBreakdown,
} from './mockData.js';

const wait = (payload) =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(payload), 220);
  });

export const apiClient = {
  getDashboardSummary: () =>
    wait({
      ...dashboardSummary,
      scoreBreakdown,
      progressTimeline,
      apiRoutes,
    }),
  analyzeResume: () =>
    wait({
      score: dashboardSummary.resumeScore,
      improvements,
      scoreBreakdown,
    }),
  matchAts: () =>
    wait({
      match: dashboardSummary.atsMatch,
      keywords: atsKeywords,
    }),
  generateInterviewQuestions: () => wait(interviewQuestions),
  reviewAnswer: () => wait(answerFeedback),
};
