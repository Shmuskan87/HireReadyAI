import React, { useEffect, useState } from 'react';
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from 'recharts';
import { api } from '../../lib/api.js';
import { GlassCard, ScoreRing, SkeletonBlock } from '../../components/ui.jsx';

function Feedback() {
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    api.getInterviewFeedback().then(setFeedback);
  }, []);

  if (!feedback) return <SkeletonBlock lines={6} />;

  return (
    <div className="app-page">
      <div className="metric-grid four">
        <GlassCard><ScoreRing value={feedback.confidence} label="Confidence" /></GlassCard>
        <GlassCard><ScoreRing value={feedback.communication} label="Communication" tone="emerald" /></GlassCard>
        <GlassCard><ScoreRing value={feedback.technical} label="Technical" tone="purple" /></GlassCard>
        <GlassCard><ScoreRing value={feedback.clarity} label="Clarity" /></GlassCard>
      </div>
      <div className="two-panel">
        <GlassCard className="chart-card">
          <h3>Answer radar</h3>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={feedback.radar}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <Radar dataKey="value" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.22} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>
        <GlassCard>
          <h2>AI feedback</h2>
          <p>{feedback.feedback}</p>
          <div className="typing-line">AI is preparing your next practice prompt...</div>
        </GlassCard>
      </div>
    </div>
  );
}

export default Feedback;
