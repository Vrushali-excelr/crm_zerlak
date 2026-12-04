import React from 'react';
import { Link } from 'react-router-dom';
import { IconZerlakLogo } from './Icons';

const Footer = () => {
  const year = new Date().getFullYear();

  const styles = {
    footer: {
      background: '#020617',
      color: '#94A3B8',
      padding: '64px 0 28px',
      marginTop: 0,
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr',
      gap: '48px',
      paddingBottom: '40px',
      borderBottom: '1px solid rgba(148, 163, 184, 0.15)',
    },
    brandBlock: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    brandRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      color: '#FFFFFF',
      fontWeight: 800,
      fontSize: '1.05rem',
      letterSpacing: '0.06em',
      flexWrap: 'wrap',
    },
    brandDesc: {
      fontSize: '0.88rem',
      lineHeight: 1.7,
      color: '#94A3B8',
      maxWidth: '320px',
    },
    tagline: {
      fontSize: '0.72rem',
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: '#475569',
      fontWeight: 600,
    },
    socialRow: {
      display: 'flex',
      gap: '10px',
      marginTop: '8px',
      flexWrap: 'wrap',
    },
    socialIcon: {
      width: '38px',
      height: '38px',
      borderRadius: '50%',
      background: 'rgba(148, 163, 184, 0.08)',
      border: '1px solid rgba(148, 163, 184, 0.18)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#CBD5E1',
      textDecoration: 'none',
      transition: 'all 0.25s ease',
      flexShrink: 0,
    },
    colTitle: {
      fontSize: '0.78rem',
      fontWeight: 700,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: '#FFFFFF',
      marginBottom: '18px',
    },
    linkList: {
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      padding: 0,
      margin: 0,
    },
    link: {
      color: '#94A3B8',
      fontSize: '0.88rem',
      textDecoration: 'none',
      transition: 'color 0.2s ease, transform 0.2s ease',
      display: 'inline-block',
    },
    contactStrip: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '16px',
      padding: '28px 0',
      borderBottom: '1px solid rgba(148, 163, 184, 0.15)',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '10px',
      fontSize: '0.88rem',
      color: '#94A3B8',
      textDecoration: 'none',
      lineHeight: 1.6,
      wordBreak: 'break-word',
    },
    contactIcon: {
      color: '#7C3AED',
      flexShrink: 0,
      marginTop: '2px',
    },
    bottomBar: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '12px',
      paddingTop: '24px',
      fontSize: '0.8rem',
      color: '#475569',
      textAlign: 'center',
    },
    bottomLinks: {
      display: 'flex',
      gap: '20px',
      flexWrap: 'wrap',
      justifyContent: 'center',
    },
    bottomLink: {
      color: '#475569',
      textDecoration: 'none',
      transition: 'color 0.2s ease',
    },
  };

  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'Features', to: '/features' },
    { label: 'Services', to: '/services' },
    { label: 'About Us', to: '/about' },
    { label: 'Book a Demo', to: '/#cta' },
  ];

  const serviceLinks = [
    { label: 'Job Opening Management', to: '/services' },
    { label: 'Candidate Management', to: '/services' },
    { label: 'HR / Recruiter Management', to: '/services' },
    { label: 'Appointments & History', to: '/services' },
    { label: 'Reports & Analytics', to: '/services' },
  ];

  const socialIcons = [
    {
      name: 'Facebook',
      href: 'https://facebook.com',
      svg: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      ),
    },
    {
      name: 'X',
      href: 'https://x.com',
      svg: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/917028685806',
      svg: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com',
      svg: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
    },
  ];

  return (
    <footer style={styles.footer} className="footer-inline">
      {/* Mobile responsive rules — inline <style> keeps everything in this file */}
      <style>{`
        @media (max-width: 768px) {
          .footer-inline { padding: 48px 0 24px !important; }
          .footer-inline .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            padding-bottom: 32px !important;
          }
          .footer-inline .footer-brand-desc { max-width: 100% !important; }
          .footer-inline .footer-bottom-bar {
            flex-direction: column !important;
            text-align: center !important;
            padding-top: 20px !important;
          }
          .footer-inline .footer-bottom-links {
            gap: 16px !important;
            justify-content: center !important;
          }
          .footer-inline .footer-container {
            padding: 0 18px !important;
          }
          .footer-inline .footer-contact-strip {
            padding: 24px 0 !important;
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .footer-inline { padding: 40px 0 20px !important; }
          .footer-inline .footer-container { padding: 0 16px !important; }
          .footer-inline .footer-grid { gap: 28px !important; }
          .footer-inline .footer-social-row { gap: 8px !important; }
          .footer-inline .footer-bottom-links {
            flex-direction: column !important;
            gap: 10px !important;
            align-items: center !important;
          }
          .footer-inline .footer-brand-row { font-size: 0.95rem !important; }
        }
      `}</style>

      <div style={styles.container} className="footer-container">
        {/* Top grid */}
        <div style={styles.grid} className="footer-grid">
          {/* Brand Column */}
          <div style={styles.brandBlock}>
            <div style={styles.brandRow} className="footer-brand-row">
              <IconZerlakLogo />
              <span>ZERLAK TECHNOLOGY</span>
            </div>
            <p style={styles.brandDesc} className="footer-brand-desc">
              Zerlak Recruitment CRM helps consultancies manage job openings, candidate records,
              recruiter activity and appointments in one organized workspace.
            </p>
            <div style={styles.tagline}>Jobs · Candidates · Recruiters</div>

            <div style={styles.socialRow} className="footer-social-row">
              {socialIcons.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  style={styles.socialIcon}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(124, 58, 237, 0.18)';
                    e.currentTarget.style.color = '#A78BFA';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(148, 163, 184, 0.08)';
                    e.currentTarget.style.color = '#CBD5E1';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.18)';
                  }}
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={styles.colTitle}>Quick Links</div>
            <ul style={styles.linkList}>
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    style={styles.link}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#A78BFA';
                      e.currentTarget.style.transform = 'translateX(3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#94A3B8';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Modules */}
          <div>
            <div style={styles.colTitle}>Our Modules</div>
            <ul style={styles.linkList}>
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    style={styles.link}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#A78BFA';
                      e.currentTarget.style.transform = 'translateX(3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#94A3B8';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact strip */}
        <div style={styles.contactStrip} className="footer-contact-strip">
          <a href="mailto:business@zerlak.com" style={styles.contactItem}>
            <span style={styles.contactIcon}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            business@zerlak.com
          </a>
          <a href="tel:+917028685806" style={styles.contactItem}>
            <span style={styles.contactIcon}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            +91 70286 85806
          </a>
          <a href="https://www.zerlak.com" target="_blank" rel="noopener noreferrer" style={styles.contactItem}>
            <span style={styles.contactIcon}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </span>
            www.zerlak.com
          </a>
        </div>

        {/* Bottom bar */}
        <div style={styles.bottomBar} className="footer-bottom-bar">
          <div>© {year} Zerlak Technology Private Limited. All rights reserved.</div>
          <div style={styles.bottomLinks} className="footer-bottom-links">
            <Link
              to="/"
              style={styles.bottomLink}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#A78BFA')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
            >
              Privacy Policy
            </Link>
            <Link
              to="/"
              style={styles.bottomLink}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#A78BFA')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
            >
              Terms of Service
            </Link>
            <Link
              to="/#cta"
              style={styles.bottomLink}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#A78BFA')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;