import express from 'express';
import cors from 'cors';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import admin from 'firebase-admin';
import { onRequest } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import { GoogleGenerativeAI } from '@google/generative-ai';

admin.initializeApp();

const geminiApiKey = defineSecret('GEMINI_API_KEY');
const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
});

app.use(cors({ origin: true }));

const allowedMimeTypes = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'text/plain',
]);

function normalizeAnalysis(raw) {
  return {
    score: Number(raw.score) || 0,
    atsScore: Number(raw.atsScore) || 0,
    summary: String(raw.summary || 'Resume analysis completed.'),
    missingSkills: Array.isArray(raw.missingSkills) ? raw.missingSkills : [],
    strengths: Array.isArray(raw.strengths) ? raw.strengths : [],
    weaknesses: Array.isArray(raw.weaknesses) ? raw.weaknesses : [],
    improvements: Array.isArray(raw.improvements) ? raw.improvements : [],
    weakSections: Array.isArray(raw.weakSections) ? raw.weakSections : [],
    formattingFeedback: String(raw.formattingFeedback || raw.formatting || ''),
    nextActions: Array.isArray(raw.nextActions) ? raw.nextActions : [],
  };
}

function extractJson(text) {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error('Gemini did not return JSON.');
  }
  return JSON.parse(match[0]);
}

async function requireUser(req) {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    const error = new Error('Missing Firebase ID token.');
    error.status = 401;
    throw error;
  }
  return admin.auth().verifyIdToken(token);
}

async function extractResumeText(file) {
  if (!file) {
    const error = new Error('Resume file is required.');
    error.status = 400;
    throw error;
  }

  if (!allowedMimeTypes.has(file.mimetype)) {
    const error = new Error('Unsupported file type. Upload PDF, DOCX, DOC, or TXT.');
    error.status = 400;
    throw error;
  }

  if (file.mimetype === 'application/pdf') {
    const parsed = await pdfParse(file.buffer);
    return parsed.text;
  }

  if (
    file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    file.mimetype === 'application/msword'
  ) {
    const parsed = await mammoth.extractRawText({ buffer: file.buffer });
    return parsed.value;
  }

  return file.buffer.toString('utf8');
}

async function analyzeWithGemini({ resumeText, targetRole, jobDescription }) {
  const client = new GoogleGenerativeAI(geminiApiKey.value());
  const model = client.getGenerativeModel({
    model: process.env.GEMINI_MODEL || 'gemini-1.5-flash',
    generationConfig: {
      temperature: 0.35,
      responseMimeType: 'application/json',
    },
  });

  const prompt = `
You are HireReady AI, an expert placement resume coach.
Analyze this resume for the target role and return only valid JSON matching:
{
  "score": number,
  "atsScore": number,
  "summary": string,
  "missingSkills": string[],
  "strengths": string[],
  "weaknesses": string[],
  "improvements": string[],
  "weakSections": [{"title": string, "text": string}],
  "formattingFeedback": string,
  "nextActions": string[]
}

Target role: ${targetRole || 'Frontend Developer Intern'}
Job description: ${jobDescription || 'Not provided'}
Resume text:
${resumeText.slice(0, 16000)}
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  return normalizeAnalysis(extractJson(text));
}

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'hireready-ai-functions' });
});

app.post('/resume/analyze', upload.single('file'), async (req, res) => {
  try {
    const decodedUser = await requireUser(req);
    const resumeText = await extractResumeText(req.file);
    if (resumeText.trim().length < 80) {
      return res.status(400).json({ error: 'Could not extract enough resume text to analyze.' });
    }

    const analysis = await analyzeWithGemini({
      resumeText,
      targetRole: req.body.targetRole,
      jobDescription: req.body.jobDescription,
    });

    const docRef = await admin
      .firestore()
      .collection('users')
      .doc(decodedUser.uid)
      .collection('resumeAnalyses')
      .add({
        ...analysis,
        fileName: req.file.originalname,
        targetRole: req.body.targetRole || 'Frontend Developer Intern',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

    res.json({ analysisId: docRef.id, ...analysis });
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({
      error: error.message || 'Resume analysis failed.',
    });
  }
});

export const api = onRequest({ secrets: [geminiApiKey], timeoutSeconds: 120, memory: '1GiB' }, app);
