import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  BarChart3,
  FileText,
  Gauge,
  LayoutDashboard,
  MessageSquareText,
  Settings,
  Target,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const appLinks = [
  ['/dashboard', 'Dashboard', LayoutDashboard],
  ['/resume-analysis', 'Resume Analyzer', FileText],
  ['/ats-match', 'ATS Match', Target],
  ['/interview-prep', 'Mock Interview', MessageSquareText],
  ['/feedback', 'Feedback', ClipboardCheck],
  ['/reports', 'Reports', BarChart3],
  ['/settings', 'Settings', Settings],
];

function AppLayout() {
  const { user, logout, isFirebaseConfigured } = useAuth();
  const displayName = user?.displayName || 'Muskan Sharma';
  const initials = displayName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="app-product-shell">
      <aside className="product-sidebar">
        <div className="brand-lockup">
          <span className="brand-icon">
            <Sparkles size={20} />
          </span>
          <strong>HireReady AI</strong>
        </div>
        <nav>
          {appLinks.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end={to === '/dashboard'} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-insight">
          <span>AI Insight</span>
          <p>Your project explanation improved 18% after adding measurable impact.</p>
        </div>
      </aside>
      <section className="product-main">
        <header className="product-topbar">
          <div>
            <span>{displayName}</span>
            <h1>Career Intelligence Workspace</h1>
          </div>
          <div className="topbar-actions">
            {!isFirebaseConfigured && <span className="config-warning">Firebase config needed</span>}
            <button type="button" className="logout-button" onClick={logout}>Logout</button>
            <div className="user-pill">{initials}</div>
          </div>
        </header>
        <Outlet />
      </section>
    </div>
  );
}

export default AppLayout;
