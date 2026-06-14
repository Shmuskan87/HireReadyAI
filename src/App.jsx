import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';
import PublicLayout from './layouts/PublicLayout.jsx';
import AppLayout from './layouts/AppLayout.jsx';
import Home from './pages/Home.jsx';
import PublicInfo from './pages/PublicInfo.jsx';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/app/Dashboard.jsx';
import ResumeAnalyzer from './pages/app/ResumeAnalyzer.jsx';
import AtsMatch from './pages/app/AtsMatch.jsx';
import MockInterview from './pages/app/MockInterview.jsx';
import Feedback from './pages/app/Feedback.jsx';
import Reports from './pages/app/Reports.jsx';
import Settings from './pages/app/Settings.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let frame = 0;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <AuthProvider>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<PublicInfo type="about" />} />
            <Route path="/features" element={<PublicInfo type="features" />} />
            <Route path="/pricing" element={<PublicInfo type="pricing" />} />
            <Route path="/contact" element={<PublicInfo type="contact" />} />
            <Route path="/login" element={<Auth mode="login" />} />
            <Route path="/signup" element={<Auth mode="signup" />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/resume-analysis" element={<ResumeAnalyzer />} />
              <Route path="/ats-match" element={<AtsMatch />} />
              <Route path="/interview-prep" element={<MockInterview />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Route>
          <Route path="/app" element={<Navigate to="/dashboard" replace />} />
          <Route path="/app/resume" element={<Navigate to="/resume-analysis" replace />} />
          <Route path="/app/ats" element={<Navigate to="/ats-match" replace />} />
          <Route path="/app/interview" element={<Navigate to="/interview-prep" replace />} />
          <Route path="/app/feedback" element={<Navigate to="/feedback" replace />} />
          <Route path="/app/reports" element={<Navigate to="/reports" replace />} />
          <Route path="/app/settings" element={<Navigate to="/settings" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </AuthProvider>
  );
}

export default App;
