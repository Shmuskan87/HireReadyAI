import React, { useState } from 'react';
import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { api } from '../../lib/api.js';
import { GlassCard, ScoreRing, SkeletonBlock } from '../../components/ui.jsx';

function AtsMatch() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const run = async () => {
    setLoading(true);
    setResult(await api.matchAts());
    setLoading(false);
  };

  return (
    <div className="app-page two-panel">
      <GlassCard>
        <h2>Match a target job description</h2>
        <select defaultValue="Frontend Developer Intern">
          <option>Frontend Developer Intern</option>
          <option>Java Backend Intern</option>
          <option>Data Analyst Intern</option>
        </select>
        <textarea defaultValue="Frontend intern required with React, JavaScript, REST API integration, responsive design, testing basics and strong project communication." />
        <button className="btn btn-primary" onClick={run} type="button">Run ATS Match</button>
      </GlassCard>
      <GlassCard>
        {loading && <SkeletonBlock lines={5} />}
        {result && !loading && (
          <>
            <ScoreRing value={result.score} label="ATS Match" tone="emerald" />
            <div className="chart-mini">
              <ResponsiveContainer width="100%" height={210}>
                <PieChart>
                  <Pie data={result.breakdown} dataKey="value" innerRadius={54} outerRadius={82}>
                    {['#2563eb', '#10b981', '#7c3aed'].map((color) => <Cell key={color} fill={color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="tag-cloud">{result.missing.map((item) => <span key={item}>{item}</span>)}</div>
          </>
        )}
        {!result && !loading && <p className="muted">Paste a JD and run analysis to see missing keywords.</p>}
      </GlassCard>
    </div>
  );
}

export default AtsMatch;
