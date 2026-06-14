import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';
import { Link } from 'react-router-dom';

const MotionLink = motion(Link);

export function GlassCard({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      className={clsx('glass-card', className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MagneticButton({ children, variant = 'primary', className = '', to, onClick }) {
  const content = (
    <>
      <span>{children}</span>
      <ArrowRight size={17} />
    </>
  );

  if (to) {
    return (
      <MotionLink whileHover={{ y: -2, scale: 1.01 }} className={clsx('btn', `btn-${variant}`, className)} to={to}>
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.01 }}
      className={clsx('btn', `btn-${variant}`, className)}
      onClick={onClick}
      type="button"
    >
      {content}
    </motion.button>
  );
}

export function ScoreRing({ value, label, tone = 'blue' }) {
  return (
    <div className={`score-orb ${tone}`} style={{ '--score': `${value * 3.6}deg` }}>
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

export function SkeletonBlock({ lines = 3 }) {
  return (
    <div className="skeleton-wrap">
      {Array.from({ length: lines }).map((_, index) => (
        <span key={index} className="skeleton-line" />
      ))}
    </div>
  );
}

export function Toast({ tone = 'success', children }) {
  if (!children) return null;
  return (
    <motion.div
      className={clsx('toast-message', tone)}
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.24 }}
      role="status"
    >
      {children}
    </motion.div>
  );
}
