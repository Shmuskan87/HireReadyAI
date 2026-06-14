import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Sparkles, Twitter } from 'lucide-react';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link className="brand-lockup" to="/">
            <span className="brand-icon">
              <Sparkles size={20} />
            </span>
            <strong>HireReady AI</strong>
          </Link>
          <p>AI resume scoring, ATS matching, and interview coaching for placement-ready students.</p>
        </div>
        <div>
          <strong>Product</strong>
          <Link to="/features">Features</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <strong>Company</strong>
          <Link to="/">Home</Link>
          <Link to="/signup">Signup</Link>
          <Link to="/login">Login</Link>
        </div>
        <div>
          <strong>Stay updated</strong>
          <p>Get resume and interview readiness tips.</p>
          <label className="newsletter">
            <Mail size={16} />
            <input placeholder="you@example.com" />
          </label>
          <div className="socials">
            <Github size={18} />
            <Twitter size={18} />
            <Linkedin size={18} />
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 HireReady AI. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
