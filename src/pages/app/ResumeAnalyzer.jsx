import React, { useState } from 'react';
import { CheckCircle2, FileText, Sparkles, UploadCloud } from 'lucide-react';
import { api } from '../../lib/api.js';
import { GlassCard, ScoreRing, SkeletonBlock } from '../../components/ui.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

function ResumeAnalyzer() {
  const { user } = useAuth();
  const [fileName, setFileName] = useState('Drop resume or choose a file');
  const [targetRole, setTargetRole] = useState('Frontend Developer Intern');
  const [jobDescription, setJobDescription] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [stage, setStage] = useState('');
  const [error, setError] = useState('');

  const analyze = async (file) => {
    setFileName(file?.name || 'muskan_resume.pdf');
    setLoading(true);
    setResult(null);
    setError('');
    setStage('Uploading resume securely');
    try {
      await api.uploadResume(file);
      setStage('Extracting resume text and sections');
      await new Promise((resolve) => window.setTimeout(resolve, 420));
      setStage(`Running AI analysis for ${targetRole}`);
      const response = await api.analyzeResume({ file, targetRole, jobDescription, user });
      setResult(response);
      if (response.fallbackReason) {
        setError(`Backend fallback used: ${response.fallbackReason}`);
      }
      setStage('Analysis complete');
    } catch (analysisError) {
      setError(analysisError.message);
    } finally {
      setLoading(false);
    }
  };

  const onDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    analyze(event.dataTransfer.files?.[0]);
  };

  return (
    <div className="app-page two-panel">
      <GlassCard
        className={`upload-card ${dragActive ? 'is-dragging' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={onDrop}
      >
        <UploadCloud size={34} />
        <h2>{fileName}</h2>
        <p>Upload a PDF/DOCX resume and run a backend-ready AI scoring flow for placement preparation.</p>
        <label>
          Target role
          <select value={targetRole} onChange={(event) => setTargetRole(event.target.value)}>
            <option>Frontend Developer Intern</option>
            <option>Data Analyst Intern</option>
            <option>Java Backend Developer</option>
            <option>Machine Learning Intern</option>
          </select>
        </label>
        <label>
          Job description
          <textarea
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            placeholder="Paste a target job description for stronger ATS matching..."
          />
        </label>
        <label className="btn btn-primary">
          Choose resume
          <input hidden type="file" accept=".pdf,.doc,.docx,.txt" onChange={(event) => analyze(event.target.files?.[0])} />
        </label>
        <div className="analysis-flow">
          {['Upload', 'Parse', 'Score', 'Improve'].map((item) => (
            <span key={item}>
              <CheckCircle2 size={15} /> {item}
            </span>
          ))}
        </div>
      </GlassCard>
      <GlassCard>
        {error && <div className="auth-alert">{error}</div>}
        {loading && (
          <>
            <div className="typing-line">
              <Sparkles size={16} /> {stage}
            </div>
            <SkeletonBlock lines={6} />
          </>
        )}
        {!loading && result && (
          <>
            <div className="analysis-head">
              <ScoreRing value={result.score} label="Resume Score" />
              <div>
                <span className="hero-badge"><FileText size={15} /> AI resume report</span>
                <h3>{result.summary}</h3>
                <p>{result.formatting || result.formattingFeedback}</p>
                {result.source && <span className="analysis-source">Source: {result.source}</span>}
              </div>
            </div>
            <div className="analysis-grid">
              <div>
                <strong>Missing ATS Keywords</strong>
                <div className="tag-cloud">{result.missingSkills.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
              <div>
                <strong>Recommended Additions</strong>
                {result.improvements.map((item) => <p className="check-line" key={item}><CheckCircle2 size={16} /> {item}</p>)}
              </div>
            </div>
            <div className="split-list">
              <div><strong>Strengths</strong>{result.strengths.map((item) => <p key={item}>{item}</p>)}</div>
              <div><strong>Weaknesses</strong>{result.weaknesses.map((item) => <p key={item}>{item}</p>)}</div>
            </div>
            <div className="weak-section-grid">
              {result.weakSections.map((item) => (
                <div key={item.title} className="mini-insight">
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            {result.nextActions?.length > 0 && (
              <div className="mini-insight">
                <strong>Next actions</strong>
                {result.nextActions.map((item) => (
                  <p className="check-line" key={item}><CheckCircle2 size={16} /> {item}</p>
                ))}
              </div>
            )}
          </>
        )}
        {!loading && !result && <p className="muted">Your AI report will appear here after analysis.</p>}
      </GlassCard>
    </div>
  );
}

export default ResumeAnalyzer;
