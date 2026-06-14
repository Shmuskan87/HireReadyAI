import React from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { GlassCard } from '../../components/ui.jsx';
import { weeklyProgress } from '../../data/platformData.js';

function Reports() {
  return (
    <div className="app-page">
      <div className="page-intro">
        <span>Progress reports</span>
        <h2>Track readiness, resume optimization, and interview improvement.</h2>
      </div>
      <div className="two-panel">
        <GlassCard className="chart-card">
          <h3>Weekly progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dbe4f0" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Area dataKey="resume" stroke="#2563eb" fill="#dbeafe" strokeWidth={3} />
              <Area dataKey="interview" stroke="#10b981" fill="#d1fae5" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>
        <GlassCard className="chart-card">
          <h3>Readiness analytics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dbe4f0" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="readiness" fill="#7c3aed" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  );
}

export default Reports;
