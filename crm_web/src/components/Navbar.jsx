import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { animate, stagger } from 'animejs';
import { IconZerlakLogo, IconArrowRight, IconBriefcase, IconUsers, IconDashboard, IconCalendar } from './Icons';

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const dropdownTimeout = useRef(null);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuRef.current) return;
    if (mobileOpen) {
      animate(mobileMenuRef.current, { translateX: ['100%', '0%'], opacity: [0, 1], duration: 400, ease: 'outExpo' });
      animate('.mobile-nav-link', { translateX: [30, 0], opacity: [0, 1], duration: 400, ease: 'outExpo', delay: stagger(60, { start: 150 }) });
    } else {
      animate(mobileMenuRef.current, { translateX: '100%', opacity: 0, duration: 300, ease: 'inExpo' });
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (dropdownOpen && dropdownRef.current) {
      animate(dropdownRef.current, { translateY: [-10, 0], opacity: [0, 1], duration: 300, ease: 'outExpo' });
      animate('.dropdown-item', { translateY: [-8, 0], opacity: [0, 1], duration: 300, ease: 'outExpo', delay: stagger(50) });
    }
  }, [dropdownOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleDropdownEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setDropdownOpen(true);
  };
  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  const featureLinks = [
    { to: '/features', icon: <IconBriefcase />, title: 'Job Openings', desc: 'Organized requirement records', color: '#3B82F6' },
    { to: '/features', icon: <IconUsers />, title: 'Candidate Management', desc: 'Records, profiles & search', color: '#F97316' },
    { to: '/features', icon: <IconDashboard />, title: 'HR / Recruiter', desc: 'Team & performance views', color: '#10B981' },
    { to: '/features', icon: <IconCalendar />, title: 'Appointments', desc: 'Interviews & history', color: '#EF4444' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <IconZerlakLogo />
          <div className="nav-brand-block">
            <span className="nav-brand">ZERLAK TECHNOLOGY</span>
            <span className="nav-brand-sub">Recruitment CRM</span>
          </div>
        </Link>

        <div className="nav-links nav-links-desktop">
          <Link to="/" className={isActive('/')}>Home</Link>
          <div className="nav-dropdown-wrapper" onMouseEnter={handleDropdownEnter} onMouseLeave={handleDropdownLeave}>
            <Link to="/features" className={`nav-dropdown-trigger ${isActive('/features') ? 'active' : ''}`}>
              Features
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s ease' }}>
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            {dropdownOpen && (
              <div className="nav-dropdown" ref={dropdownRef}>
                {featureLinks.map((f, i) => (
                  <Link key={i} to={f.to} className="dropdown-item">
                    <div className="dropdown-item-icon" style={{ backgroundColor: f.color + '15', color: f.color }}>{f.icon}</div>
                    <div className="dropdown-item-text">
                      <span className="dropdown-item-title">{f.title}</span>
                      <span className="dropdown-item-desc">{f.desc}</span>
                    </div>
                  </Link>
                ))}
                <Link to="/features" className="dropdown-footer">View All Features <IconArrowRight /></Link>
              </div>
            )}
          </div>
          <Link to="/services" className={isActive('/services')}>Services</Link>
          <Link to="/about" className={isActive('/about')}>About Us</Link>
          
          {/* Changed to Link pointing to /demo */}
          <Link to="/demo" className="nav-cta" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            Book a Demo
          </Link>
        </div>

        <button className={`nav-hamburger ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>

      <div className={`nav-mobile-menu ${mobileOpen ? 'open' : ''}`} ref={mobileMenuRef}>
        <div className="nav-mobile-header">
          <Link to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
            <IconZerlakLogo />
            <div className="nav-brand-block">
              <span className="nav-brand">ZERLAK TECHNOLOGY</span>
              <span className="nav-brand-sub">Recruitment CRM</span>
            </div>
          </Link>
          <button className="nav-mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="nav-mobile-links">
          <Link to="/" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Home</Link>
          <div className="mobile-nav-group">
            <div className="mobile-nav-group-title">Features</div>
            {featureLinks.map((f, i) => (
              <Link key={i} to={f.to} className="mobile-nav-sublink" onClick={() => setMobileOpen(false)}>
                <div className="mobile-nav-sublink-icon" style={{ backgroundColor: f.color + '15', color: f.color }}>{f.icon}</div>
                <div>
                  <div className="mobile-nav-sublink-title">{f.title}</div>
                  <div className="mobile-nav-sublink-desc">{f.desc}</div>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/services" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Services</Link>
          <Link to="/about" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>About Us</Link>
          
          {/* Mobile Demo Link */}
          <Link to="/demo" className="mobile-nav-link mobile-nav-cta" onClick={() => setMobileOpen(false)}>
            Book a Demo <IconArrowRight />
          </Link>
        </div>
      </div>

      {mobileOpen && <div className="nav-mobile-overlay" onClick={() => setMobileOpen(false)} />}
    </nav>
  );
};

export default Navbar;