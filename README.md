# HireReady AI

HireReady AI is a premium React SaaS demo for an AI Resume + Interview Coach. It includes public marketing pages, auth screens, a routed AI dashboard, resume analysis, ATS matching, mock interviews, feedback analytics, progress reports, charts, and a cinematic 3D hero.

## Run Locally

```bash
npm install
npm run build
npm run serve
```

Open `http://127.0.0.1:4173`.

`npm run dev` is also available for normal Vite development, but the included `serve` command is the most reliable preview command for this Windows/OneDrive workspace.

## Routes

- `/`
- `/features`
- `/pricing`
- `/contact`
- `/login`
- `/signup`
- `/dashboard`
- `/resume-analysis`
- `/ats-match`
- `/interview-prep`
- `/feedback`
- `/reports`
- `/settings`

## Firebase Auth Setup

Create a `.env` file from `.env.example`, then add your Firebase web app config values. Enable Email/Password and Google providers in Firebase Authentication. Signup creates a Firebase user and a Firestore document at `users/{uid}`.

## Real Resume Analysis Backend

This project now includes a Firebase Functions backend for Gemini-powered resume analysis.

Backend files:

- `firebase.json`
- `firestore.rules`
- `functions/src/index.js`
- `functions/package.json`

API:

- `GET /api/health`
- `POST /api/resume/analyze`

`POST /api/resume/analyze` expects `multipart/form-data`:

- `file`: PDF, DOCX, DOC, or TXT resume
- `targetRole`: selected role
- `jobDescription`: optional job description

The frontend sends the Firebase ID token as `Authorization: Bearer <token>`. The function verifies the token, extracts resume text in memory, sends the text to Gemini, stores only the analysis summary under `users/{uid}/resumeAnalyses/{analysisId}`, and does not persist the uploaded resume file or raw resume text.

## Firebase Functions Setup

Install function dependencies:

```bash
npm install --prefix functions
```

Set the Gemini secret:

```bash
firebase functions:secrets:set GEMINI_API_KEY
```

Run local emulators:

```bash
npm run emulators
```

For frontend-only demos, set `VITE_USE_MOCK_API=true` in `.env` to force mock analysis responses.
