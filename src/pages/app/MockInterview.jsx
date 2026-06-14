import React, { useState } from 'react';
import { Mic, Timer } from 'lucide-react';
import { api } from '../../lib/api.js';
import { GlassCard, SkeletonBlock } from '../../components/ui.jsx';

function MockInterview() {
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([]);

  const generate = async () => {
    setLoading(true);
    const response = await api.getInterviewQuestions();
    setQuestions(response.questions);
    setLoading(false);
  };

  return (
    <div className="app-page">
      <div className="page-intro">
        <span>Interview studio</span>
        <h2>Practice role-specific answers with AI-generated prompts.</h2>
      </div>
      <div className="two-panel">
        <GlassCard>
          <select defaultValue="Frontend Developer Intern"><option>Frontend Developer Intern</option><option>Data Analyst Intern</option></select>
          <select defaultValue="Medium"><option>Easy</option><option>Medium</option><option>Hard</option></select>
          <button className="btn btn-primary" onClick={generate} type="button">Generate Questions</button>
        </GlassCard>
        <GlassCard>
          <div className="timer-ui"><Timer /> 12:00 practice timer</div>
          <div className="voice-placeholder"><Mic /> Voice recording placeholder</div>
        </GlassCard>
      </div>
      {loading && <SkeletonBlock lines={4} />}
      <div className="question-stack">
        {questions.map((question, index) => (
          <GlassCard key={question}>
            <span>Question {index + 1}</span>
            <h3>{question}</h3>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

export default MockInterview;
