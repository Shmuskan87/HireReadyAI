<<<<<<< HEAD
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
=======
# HireReady AI 🚀

HireReady AI is a modern AI-powered career preparation platform designed to help students and job seekers improve their resumes, prepare for interviews, and increase their hiring readiness.

## ✨ Features

* 📄 Resume Analyzer
* 🎯 ATS Match Scoring
* 🎤 Mock Interview Practice
* 💡 AI Answer Feedback
* 📊 Progress Tracking Dashboard
* 🔐 Authentication System
* 📈 Career Readiness Reports

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* React Router
* Framer Motion
* Recharts

### Backend Ready

* Firebase
* Node.js / Express (Planned)
* OpenAI / Gemini API (Planned)

## 📂 Project Structure

```text
src/
├── components/
├── layouts/
├── pages/
├── context/
├── data/
├── lib/
└── styles/
```

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/your-username/HireReadyAI.git
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run serve
```

## 🎯 Vision

HireReady AI aims to become an all-in-one AI career coach that helps users:

* Optimize resumes
* Beat ATS filters
* Practice interviews
* Receive AI-powered feedback
* Track career readiness

## 📌 Status

Current Version: MVP Frontend Demo

Upcoming Features:

* Real AI Resume Analysis
* Live Interview Evaluation
* Job Recommendation Engine
* Resume PDF Parsing
* User Profiles & Analytics

## 👩‍💻 Author

Muskan Sharma

BCA Student | Future Web Developer | AI & Career-Tech Enthusiast

---

Built with ❤️ using React, Vite, and AI.
>>>>>>> 28836f568c89e761ac9ffed52ccbbbfb54c564fb
