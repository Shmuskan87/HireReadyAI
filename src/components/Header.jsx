import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Sparkles, X } from 'lucide-react';
import { motion } from 'framer-motion';

const links = [
  ['/', 'Home'],
  ['/features', 'Features'],
  ['/pricing', 'Pricing'],
  ['/contact', 'Contact'],
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`public-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <Link className="brand-lockup" to="/" onClick={() => setOpen(false)}>
        <span className="brand-icon">
          <Sparkles size={20} />
        </span>
        <strong>HireReady AI</strong>
      </Link>

      <nav className="desktop-nav">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-actions desktop-actions">
        <Link to="/login">Login</Link>
        <Link className="nav-pill" to="/signup">
          Sign Up
        </Link>
      </div>

      <button className="mobile-menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
              {label}
            </NavLink>
          ))}
          <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
          <Link className="nav-pill" to="/signup" onClick={() => setOpen(false)}>Sign Up</Link>
        </motion.div>
      )}
    </header>
  );
}

export default Header;

