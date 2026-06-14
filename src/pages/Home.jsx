import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { GlassCard, MagneticButton } from '../components/ui.jsx';
import { features, testimonials } from '../data/platformData.js';

const OrbScene = lazy(() => import('../components/OrbScene.jsx'));

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <motion.span className="hero-badge" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Sparkles size={15} /> AI career operating system
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            HireReady AI
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Analyze your resume against ATS systems, match job descriptions, rehearse interviews, and discover what to
            improve before placement season.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <MagneticButton to="/signup">Get Started</MagneticButton>
            <Link className="btn btn-ghost" to="/features">
              <Play size={17} /> Watch Demo
            </Link>
          </motion.div>
        </div>
        <div className="orb-wrap">
          <Suspense fallback={<div className="orb-fallback" />}>
            <OrbScene />
          </Suspense>
        </div>
      </section>

      <section className="stats-strip">
        {[
          ['94%', 'average resume clarity lift'],
          ['10k+', 'mock answers reviewed'],
          ['85%', 'students improved ATS score'],
          ['2 min', 'demo-ready analysis'],
        ].map(([value, label]) => (
          <GlassCard key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </GlassCard>
        ))}
      </section>

      <section className="trusted-row">
        <span>Trusted demo narrative for</span>
        {['10,000+ student workflows', '85% ATS score lift', 'Top university placements', 'Recruiter-ready demos'].map((item) => (
          <strong key={item}>{item}</strong>
        ))}
      </section>

      <section className="section-block">
        <div className="section-heading">
          <span>Product intelligence</span>
          <h2>Everything a student needs to look hiring-ready.</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature, index) => (
            <GlassCard key={feature.title} delay={index * 0.08}>
              <ShieldCheck size={22} />
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="dashboard-preview">
        <GlassCard className="preview-card">
          <div>
            <span className="hero-badge">Live AI dashboard</span>
            <h2>Premium analytics for resume, ATS, and interview readiness.</h2>
            <p>Show recruiters a real product demo with scoring, keyword gaps, weekly progress, and specific next actions.</p>
            <MagneticButton to="/dashboard">Open Dashboard</MagneticButton>
          </div>
          <div className="preview-panel">
            <div className="mini-chart" />
            <div className="floating-note">Interview readiness +22%</div>
            <div className="floating-note second">ATS match 78%</div>
          </div>
        </GlassCard>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <span>AI workflow</span>
          <h2>From rough resume to interview-ready story.</h2>
        </div>
        <div className="workflow-grid">
          {[
            ['Upload resume', 'Parse your resume and identify role-specific strengths, gaps, and weak bullets.'],
            ['Match a job', 'Compare your profile against ATS keywords, required skills, and job description signals.'],
            ['Practice answers', 'Generate project and HR questions that match your resume and target role.'],
            ['Track progress', 'Watch readiness improve through charts, feedback scores, and weekly analytics.'],
          ].map(([title, text], index) => (
            <GlassCard key={title} delay={index * 0.06}>
              <span className="step-number">{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <span>Student success</span>
          <h2>Built to impress panels, mentors, and recruiters.</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <GlassCard key={item.name}>
              <p>"{item.quote}"</p>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="section-block pricing-strip">
        <div className="section-heading centered">
          <span>Pricing</span>
          <h2>Simple plans for students and campuses.</h2>
        </div>
        <div className="feature-grid pricing-grid">
          {[
            ['Student', 'Free', false, ['3 ATS resume scans', 'Basic AI interview practice', 'Resume improvement checklist', 'Weekly readiness snapshot']],
            ['Pro Prep', 'Rs. 299/mo', true, ['Unlimited ATS resume scans', 'AI interview practice studio', 'Job match analysis', 'Skill recommendations', 'Priority improvement plan']],
            ['Campus', 'Custom', false, ['Placement cell dashboard', 'Batch readiness analytics', 'Admin reports', 'Campus skill gap insights']],
          ].map(([name, price, popular, bullets]) => (
            <GlassCard key={name} className={`pricing-card ${popular ? 'is-popular' : ''}`}>
              {popular && <span className="popular-badge"><Star size={14} /> Most Popular</span>}
              <h3>{name}</h3>
              <strong>{price}</strong>
              {bullets.map((bullet) => (
                <p className="check-line" key={bullet}>
                  <CheckCircle2 size={16} /> {bullet}
                </p>
              ))}
              <MagneticButton to="/signup" variant={popular ? 'primary' : 'ghost'}>
                Start plan
              </MagneticButton>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="section-block faq-section">
        <div className="section-heading">
          <span>FAQ</span>
          <h2>Built like a real AI product demo.</h2>
        </div>
        {[
          ['Is the analysis real?', 'The frontend uses realistic mock responses now and is structured to connect to Firebase and future AI APIs.'],
          ['Can recruiters click through it?', 'Yes. Public routes, protected dashboard routes, charts, forms, and loading states are all demo-ready.'],
          ['Can this become a startup MVP?', 'Yes. The route, auth, and API structure are prepared for real backend and AI integrations.'],
        ].map(([question, answer]) => (
          <GlassCard key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </GlassCard>
        ))}
      </section>

      <section className="cta-banner">
        <h2>Build a stronger hiring story before your next interview.</h2>
        <p>Start with resume intelligence, then practice answers that sound specific, confident, and role-ready.</p>
        <MagneticButton to="/signup">Create workspace</MagneticButton>
      </section>
    </>
  );
}

export default Home;
