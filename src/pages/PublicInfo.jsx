import React from 'react';
import { Mail, Rocket, Shield, Sparkles } from 'lucide-react';
import { GlassCard, MagneticButton } from '../components/ui.jsx';

const content = {
  about: {
    title: 'A career copilot for placement-ready students.',
    text: 'HireReady AI combines resume intelligence, ATS scoring, mock interviews, and readiness analytics into one premium career workspace.',
    cards: ['Built for college placements', 'Backend-ready AI workflows', 'Recruiter-friendly project story'],
  },
  features: {
    title: 'AI workflows that feel practical, not gimmicky.',
    text: 'Every feature is designed around a real interview question: what did you build, why does it matter, and how will you improve it?',
    cards: ['Resume Analyzer', 'ATS Match', 'Mock Interview', 'Feedback Radar'],
  },
  pricing: {
    title: 'Simple pricing for a startup-style demo.',
    text: 'Use this as a product-ready pricing page with free student access and premium institutional plans.',
    cards: ['Student Free', 'Pro Prep - ₹299/mo', 'Campus Suite - Custom'],
  },
  contact: {
    title: 'Bring AI career readiness to your placement workflow.',
    text: 'Contact the HireReady AI team for demos, campus rollout ideas, or integration planning.',
    cards: ['hello@hireready.ai', 'Campus demo available', 'API-first roadmap'],
  },
};

function PublicInfo({ type }) {
  const page = content[type];
  const Icon = type === 'pricing' ? Rocket : type === 'contact' ? Mail : type === 'features' ? Sparkles : Shield;

  return (
    <section className="info-page">
      <div className="section-heading centered">
        <span>{type}</span>
        <h1>{page.title}</h1>
        <p>{page.text}</p>
      </div>
      <div className="feature-grid">
        {page.cards.map((card) => (
          <GlassCard key={card}>
            <Icon size={24} />
            <h3>{card}</h3>
            <p>Designed with premium UI, realistic data, and a believable startup product narrative.</p>
          </GlassCard>
        ))}
      </div>
      <div className="center-actions">
        <MagneticButton to="/signup">Start free</MagneticButton>
      </div>
    </section>
  );
}

export default PublicInfo;
