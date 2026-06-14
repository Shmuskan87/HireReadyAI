import React from 'react';
import { GlassCard } from '../../components/ui.jsx';

function Settings() {
  return (
    <div className="app-page two-panel">
      <GlassCard>
        <h2>Profile</h2>
        <label>Name<input defaultValue="Muskan Sharma" /></label>
        <label>Target role<input defaultValue="Frontend Developer Intern" /></label>
      </GlassCard>
      <GlassCard>
        <h2>AI preferences</h2>
        <label><input type="checkbox" defaultChecked /> Generate role-specific interview questions</label>
        <label><input type="checkbox" defaultChecked /> Show ATS keyword suggestions</label>
        <label><input type="checkbox" /> Enable voice interview mode</label>
      </GlassCard>
    </div>
  );
}

export default Settings;
