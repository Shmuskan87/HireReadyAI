import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { api } from '../../lib/api.js';
import { GlassCard, ScoreRing, SkeletonBlock } from '../../components/ui.jsx';

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.getDashboardSummary().then(setData);
  }, []);

  if (!data) {
    return <SkeletonBlock lines={6} />;
  }

  return (
    <div className="app-page">
      <div className="page-intro">
        <span>AI analytics</span>
        <h2>Your hiring readiness is trending upward.</h2>
        <p>{data.insight}</p>
      </div>
      <div className="metric-grid">
        {data.metrics.map((metric) => (
          <GlassCard key={metric.label}>
            <ScoreRing value={metric.value} label={metric.label} tone={metric.tone} />
            <span className="trend">{metric.trend}</span>
          </GlassCard>
        ))}
      </div>
      <GlassCard className="chart-card">
        <h3>Readiness trajectory</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data.weeklyProgress}>
            <defs>
              <linearGradient id="readiness" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.32} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#dbe4f0" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="readiness" stroke="#2563eb" fill="url(#readiness)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>
      <div className="two-panel">
        <GlassCard>
          <span className="hero-badge">AI suggestions</span>
          <h3>Next best actions</h3>
          {[
            'Add TypeScript and testing keywords to the resume skills section.',
            'Rewrite the dashboard project bullet with one measurable performance result.',
            'Practice a 90-second explanation of the AI resume analyzer workflow.',
          ].map((item) => (
            <p className="check-line" key={item}><CheckCircle2 size={16} /> {item}</p>
          ))}
        </GlassCard>
        <GlassCard>
          <span className="hero-badge">Recent activity</span>
          <h3>Placement prep timeline</h3>
          {['Resume analyzed for frontend intern role', 'ATS match improved from 64% to 78%', 'Mock interview feedback generated', 'Weekly readiness report updated'].map((item) => (
            <p className="activity-line" key={item}>{item}</p>
          ))}
        </GlassCard>
      </div>
    </div>
  );
}

export default Dashboard;
