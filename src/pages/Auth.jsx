import React, { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Github, Mail, Sparkles } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import { Toast } from '../components/ui.jsx';

function Auth({ mode }) {
  const isSignup = mode === 'signup';
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signup, login, loginWithGoogle, isFirebaseConfigured } = useAuth();
  const [form, setForm] = useState({ displayName: 'Muskan Sharma', email: '', password: '' });
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const redirectTo = location.state?.from || '/dashboard';

  useEffect(() => {
    setError('');
  }, [mode]);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const update = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!form.email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setSubmitting(true);
    setError('');
    setToast('');
    try {
      if (isSignup) {
        await signup(form);
      } else {
        await login(form);
      }
      setToast(isSignup ? 'Workspace created. Opening dashboard...' : 'Signed in. Opening dashboard...');
      window.setTimeout(() => navigate(redirectTo, { replace: true }), 450);
    } catch (authError) {
      setError(authError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const google = async () => {
    setSubmitting(true);
    setError('');
    setToast('');
    try {
      await loginWithGoogle();
      setToast('Google session connected. Opening dashboard...');
      window.setTimeout(() => navigate(redirectTo, { replace: true }), 450);
    } catch (authError) {
      setError(authError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <form className="auth-panel" onSubmit={submit}>
        <span className="brand-icon">
          <Sparkles size={21} />
        </span>
        <AnimatePresence>
          {toast && <Toast>{toast}</Toast>}
        </AnimatePresence>
        <h1>{isSignup ? 'Create your HireReady workspace' : 'Welcome back to HireReady AI'}</h1>
        <p>
          {isSignup
            ? 'Create a secure workspace to analyze resumes, track ATS readiness, and practice interviews.'
            : 'Sign in to continue your resume optimization and interview readiness workflow.'}
        </p>
        {!isFirebaseConfigured && (
          <div className="auth-alert">
            Firebase is not configured yet. Add your keys to `.env` using `.env.example`, then restart the server.
          </div>
        )}
        <div className="social-row">
          <button type="button" onClick={() => setToast('GitHub login can be enabled later from Firebase providers.')}>
            <Github size={18} /> GitHub
          </button>
          <button type="button" onClick={google} disabled={submitting}>
            <Mail size={18} /> Google
          </button>
        </div>
        {isSignup && (
          <label>
            Name
            <input value={form.displayName} onChange={update('displayName')} placeholder="Muskan Sharma" />
          </label>
        )}
        <label>
          Email
          <input value={form.email} onChange={update('email')} placeholder="muskan@example.com" type="email" required />
        </label>
        <label>
          Password
          <input value={form.password} onChange={update('password')} placeholder="Minimum 6 characters" type="password" required />
        </label>
        {error && <div className="auth-error">{error}</div>}
        <button className="auth-submit" type="submit" disabled={submitting}>
          {submitting ? 'Please wait...' : isSignup ? 'Create account' : 'Sign in'}
        </button>
        <span className="auth-switch">
          {isSignup ? 'Already have an account?' : 'New here?'}{' '}
          <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Login' : 'Sign up'}</Link>
        </span>
      </form>
    </section>
  );
}

export default Auth;
