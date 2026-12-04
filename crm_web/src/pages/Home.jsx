import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, stagger, utils, svg } from 'animejs';
import {
  IconArrowRight, IconBriefcase, IconUsers, IconDashboard,
  IconCalendar, IconCheck, IconSearch, IconChart, IconZerlakLogo,
} from '../components/Icons';
import AnimatedSection from '../components/AnimatedSection';

const Home = () => {
  const heroRef = useRef(null);
  const dashboardRef = useRef(null);
  const statsRef = useRef(null);
  const servicesRef = useRef(null);
  const starRef = useRef(null);
  const reviewsRef = useRef(null);
  const realityRef = useRef(null);
  const galleryRef = useRef(null);

  const reviews = [
    {
      name: 'Priya Sharma',
      role: 'Senior Recruiter, TalentBridge',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
      quote: 'Zerlak CRM turned our chaotic spreadsheet workflow into a clean, trackable pipeline. We now see every candidate and opening in one place.',
      rating: 5,
    },
    {
      name: 'Arjun Mehta',
      role: 'Founder, HireRight Consultancy',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      quote: 'The dashboard and reports give me a daily snapshot of my recruiters’ performance. It saves me at least an hour every morning.',
      rating: 5,
    },
    {
      name: 'Neha Kapoor',
      role: 'HR Manager, NovaTech',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80',
      quote: 'Appointment tracking and candidate history are exactly what our team was missing. Zerlak made the switch painless.',
      rating: 4,
    },
  ];

  useEffect(() => {
    // Hero Entrance
    animate('.hero-content > *', {
      translateY: [50, 0], opacity: [0, 1], duration: 1000,
      ease: 'outExpo', delay: stagger(150),
    });
    animate('.floating-element', {
      translateY: [-12, 12], rotate: [-2, 2], alternate: true, loop: true,
      duration: 3500, ease: 'inOutSine', delay: stagger(400),
    });
    animate('.pulse-glow', {
      scale: [1, 1.25], opacity: [0.6, 1], alternate: true, loop: true,
      duration: 1600, ease: 'inOutSine', delay: stagger(200),
    });

    // Reality Modules
    const realityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate('.reality-module', {
            translateY: [60, 0], opacity: [0, 1], scale: [0.92, 1],
            duration: 900, ease: 'outExpo', delay: stagger(120),
          });
          realityObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    if (realityRef.current) realityObserver.observe(realityRef.current);

    // Gallery
    const galleryObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate('.gallery-item', {
            scale: [0.8, 1], opacity: [0, 1], rotate: [4, 0],
            duration: 800, ease: 'outExpo', delay: stagger(100),
          });
          galleryObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    if (galleryRef.current) galleryObserver.observe(galleryRef.current);

    // Dashboard
    const dashboardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate('.chart-bar', {
            height: (el) => el.getAttribute('data-height') + '%',
            duration: 1200, ease: 'outElastic(1, .5)', delay: stagger(100),
          });
          const drawables = svg.createDrawable('.chart-donut-segment');
          animate(drawables, {
            draw: ['0 0', '0 1'], duration: 1500, ease: 'inOutSine', delay: stagger(200),
          });
          animate('.mockup-stat-value', {
            textContent: (el) => Number(el.getAttribute('data-value')),
            modifier: utils.round(0), duration: 1500, ease: 'outExpo', delay: stagger(80),
          });
          dashboardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    if (dashboardRef.current) dashboardObserver.observe(dashboardRef.current);

    // Services
    const servicesObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate('.service-card', {
            translateY: [60, 0], opacity: [0, 1], filter: ['blur(8px)', 'blur(0px)'],
            duration: 900, ease: 'outExpo', delay: stagger(120),
          });
          servicesObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    if (servicesRef.current) servicesObserver.observe(servicesRef.current);

    // Stats
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate('.stat-number', {
            textContent: (el) => Number(el.getAttribute('data-target')),
            modifier: utils.round(0), duration: 2000, ease: 'outExpo', delay: stagger(150),
          });
          animate('.stat-card', {
            scale: [0.85, 1], opacity: [0, 1],
            duration: 800, ease: 'outElastic(1, .6)', delay: stagger(100),
          });
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    if (statsRef.current) statsObserver.observe(statsRef.current);

    // Star Diagram
    const starObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const lineDrawables = svg.createDrawable('.star-line');
          animate(lineDrawables, {
            draw: ['0 0', '0 1'], duration: 1200, ease: 'inOutSine', delay: stagger(80),
          });
          animate('.star-node', {
            scale: [0, 1], opacity: [0, 1], duration: 700,
            ease: 'outElastic(1, .6)', delay: stagger(100, { start: 400 }),
          });
          animate('.star-center', {
            scale: [0.6, 1], opacity: [0, 1], duration: 800, ease: 'outExpo', delay: 200,
          });
          animate('.star-info-box', {
            translateX: [40, 0], opacity: [0, 1], duration: 800, ease: 'outExpo', delay: 600,
          });
          starObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    if (starRef.current) starObserver.observe(starRef.current);

    // Reviews
    const reviewsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate('.review-card', {
            translateY: [50, 0], opacity: [0, 1], scale: [0.9, 1],
            duration: 800, ease: 'outExpo', delay: stagger(150),
          });
          animate('.review-star', {
            scale: [0, 1], opacity: [0, 1], duration: 500,
            ease: 'outElastic(1, .5)', delay: stagger(60, { start: 400 }),
          });
          reviewsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    if (reviewsRef.current) reviewsObserver.observe(reviewsRef.current);

    return () => {
      realityObserver.disconnect();
      galleryObserver.disconnect();
      dashboardObserver.disconnect();
      servicesObserver.disconnect();
      statsObserver.disconnect();
      starObserver.disconnect();
      reviewsObserver.disconnect();
    };
  }, []);

  const starNodes = [
    { icon: <IconBriefcase />, label: 'Job Openings', angle: 0, color: '#3B82F6' },
    { icon: <IconUsers />, label: 'HR / Recruiters', angle: 60, color: '#F97316' },
    { icon: <IconCalendar />, label: 'Appointments & History', angle: 120, color: '#F59E0B' },
    { icon: <IconChart />, label: 'Reports & Analytics', angle: 180, color: '#7C3AED' },
    { icon: <IconSearch />, label: 'Advanced Search', angle: 240, color: '#10B981' },
    { icon: <IconDashboard />, label: 'Candidate Management', angle: 300, color: '#EF4444' },
  ];

  // Modules from PDF (Module 01 → 04)
  const realityModules = [
    {
      num: '01',
      title: 'Job Opening Management',
      desc: 'Keep job requirements organized and accessible. Use Job Opening Management to maintain and review recruitment requirement records.',
      points: ['Maintain job records', 'Review openings', 'Support recruitment work'],
      icon: <IconBriefcase />,
      color: '#3B82F6',
      bg: '#EFF6FF',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80',
    },
    {
      num: '02',
      title: 'Candidate Management',
      desc: 'Organize candidate records and find relevant profiles more easily using candidate management and available search capabilities.',
      points: ['Candidate records', 'Advanced search', 'Recruitment context'],
      icon: <IconUsers />,
      color: '#F97316',
      bg: '#FFF7ED',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80',
    },
    {
      num: '03',
      title: 'HR / Recruiter Management',
      desc: 'Give your recruitment team a more organized way to work. Bring HR/recruiter information and available performance views into the management workflow.',
      points: ['HR/recruiter records', 'Performance information', 'Relevant recruitment context'],
      icon: <IconDashboard />,
      color: '#10B981',
      bg: '#ECFDF5',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    },
    {
      num: '04',
      title: 'Appointments & History',
      desc: 'Keep recruitment activities easier to review. Use the available appointment and history features to review recruitment-related records.',
      points: ['Appointment history', 'Interview scheduling', 'Follow-up tracking'],
      icon: <IconCalendar />,
      color: '#EF4444',
      bg: '#FEF2F2',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80', label: 'Team Collaboration' },
    { src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80', label: 'Strategy Meeting' },
    { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80', label: 'Recruitment Team' },
    { src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&q=80', label: 'Candidate Interviews' },
    { src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80', label: 'Scheduling & Planning' },
    { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80', label: 'HR Professionals' },
  ];

  const compactSectionStyle = { padding: '56px 0', margin: 0 };
  const sectionHeaderStyle = { marginBottom: '32px' };
  const eyebrowStyle = {
    display: 'inline-block',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: '#7C3AED',
    marginBottom: '10px',
    padding: '4px 12px',
    background: 'rgba(124, 58, 237, 0.08)',
    borderRadius: '100px',
  };

  return (
    <div className="home-page">
      {/* ================= HERO ================= */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg-image" />
        <div className="hero-bg-shapes">
          <div className="floating-element shape-1"></div>
          <div className="floating-element shape-2"></div>
          <div className="floating-element shape-3"></div>
          <div className="floating-element shape-4"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">Recruitment CRM</div>
            <h1 className="hero-title">
              Manage Every <span className="gradient-text">Recruitment Opportunity</span> with Greater Clarity.
            </h1>
            <p className="hero-subtitle">
              Bring job openings, candidate information, recruiter activities and recruitment records into a more organized workflow.
            </p>
            <div className="hero-actions">
              <Link to="/demo" className="btn btn-primary">Book a Free Demo <IconArrowRight /></Link>
              <Link to="/features" className="btn btn-secondary">Explore Features</Link>
            </div>
            <div className="hero-visual">
              <div className="hero-card hero-card-float card-main">
                <div className="card-header">
                  <div className="card-dot red pulse-glow"></div>
                  <div className="card-dot yellow pulse-glow"></div>
                  <div className="card-dot green pulse-glow"></div>
                </div>
                <div className="card-body">
                  <div className="card-row">
                    <div className="card-avatar blue">J</div>
                    <div className="card-lines"><div className="line long"></div><div className="line short"></div></div>
                  </div>
                  <div className="card-progress blue"></div>
                </div>
              </div>
              <div className="hero-card hero-card-float card-secondary">
                <div className="card-body">
                  <div className="card-row">
                    <div className="card-avatar green">C</div>
                    <div className="card-lines"><div className="line long"></div><div className="line short"></div></div>
                  </div>
                  <div className="card-progress green"></div>
                </div>
              </div>
              <div className="hero-card hero-card-float card-tertiary">
                <div className="card-body">
                  <div className="card-row">
                    <div className="card-avatar orange">R</div>
                    <div className="card-lines"><div className="line long"></div><div className="line short"></div></div>
                  </div>
                  <div className="card-progress orange"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= THE RECRUITMENT REALITY + MODULES 01–04 ================= */}
      <section className="compact-section reality-section" ref={realityRef} style={compactSectionStyle}>
        <div className="container">
          <AnimatedSection animation="fade-up" className="section-header" style={sectionHeaderStyle}>
            <div style={eyebrowStyle}>Recruitment Reality</div>
            <h2 className="section-title animate-item">More Than Finding the Right Candidate</h2>
            <p className="section-subtitle animate-item">
              Job consultancies coordinate openings, candidate records, recruiter work, appointments and activity history. Zerlak brings every moving part into one workflow.
            </p>
          </AnimatedSection>

          <div className="reality-modules-grid">
            {realityModules.map((m, i) => (
              <div key={i} className="reality-module">
                <div className="reality-module-image">
                  <img src={m.image} alt={m.title} />
                  <div className="reality-module-number" style={{ backgroundColor: m.color }}>{m.num}</div>
                </div>
                <div className="reality-module-body">
                  <div className="reality-module-icon" style={{ backgroundColor: m.bg, color: m.color }}>
                    {m.icon}
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                  <ul className="reality-module-points">
                    {m.points.map((p, j) => (
                      <li key={j}><IconCheck /> {p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= IMAGE GALLERY ================= */}
      <section className="compact-section gallery-section" ref={galleryRef} style={compactSectionStyle}>
        <div className="container">
          <div className="section-header" style={sectionHeaderStyle}>
            <div style={eyebrowStyle}>Gallery</div>
            <h2 className="section-title">Inside Zerlak Recruitment CRM</h2>
            <p className="section-subtitle">
              A closer look at the teams, workflows and people that make recruitment happen every day.
            </p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((img, i) => (
              <div key={i} className={`gallery-item gallery-item-${i + 1}`}>
                <img src={img.src} alt={img.label} />
                <div className="gallery-item-overlay">
                  <span>{img.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DASHBOARD ================= */}
      <section className="compact-section dashboard-section" ref={dashboardRef} style={compactSectionStyle}>
        <div className="container">
          <AnimatedSection animation="fade-up" className="section-header" style={sectionHeaderStyle}>
            <div style={eyebrowStyle}>Dashboard</div>
            <h2 className="section-title animate-item">The Admin Dashboard</h2>
            <p className="section-subtitle animate-item">
              Get a clearer view of your recruitment operations with real-time indicators and reports.
            </p>
          </AnimatedSection>

          <div className="dashboard-mockup">
            <div className="mockup-sidebar">
              <div className="mockup-logo"><IconZerlakLogo /><span>Zerlak CRM</span></div>
              <div className="mockup-nav">
                {['Dashboard', 'Appointments', 'Advanced Search', 'Candidates', 'Job Openings', 'HR Management', 'Reports'].map((item, i) => (
                  <div key={i} className={`mockup-nav-item ${i === 0 ? 'active' : ''}`}>
                    <div className="mockup-nav-dot"></div><span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mockup-content">
              <div className="mockup-header">
                <h3>Dashboard</h3>
                <div className="mockup-search"><IconSearch /><span>Search candidates, openings...</span></div>
              </div>
              <div className="mockup-stats">
                {[
                  { label: 'Interested', value: 3, color: '#10B981', bg: '#ECFDF5' },
                  { label: 'Not Interested', value: 0, color: '#EF4444', bg: '#FEF2F2' },
                  { label: 'Pending', value: 2, color: '#F59E0B', bg: '#FFFBEB' },
                  { label: 'Total Candidates', value: 5, color: '#3B82F6', bg: '#EFF6FF' },
                ].map((stat, i) => (
                  <div key={i} className="mockup-stat-card">
                    <div className="mockup-stat-indicator" style={{ backgroundColor: stat.bg, color: stat.color }}>
                      <IconCheck />
                    </div>
                    <div className="mockup-stat-info">
                      <span className="mockup-stat-label">{stat.label}</span>
                      <span className="mockup-stat-value" data-value={stat.value} style={{ color: stat.color }}>0</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mockup-charts">
                <div className="mockup-chart-card">
                  <div className="mockup-chart-header">Candidate Status Distribution</div>
                  <div className="mockup-donut">
                    <svg viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#E5E7EB" strokeWidth="3" />
                      <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#10B981" strokeWidth="3"
                        strokeDasharray="60 40" strokeDashoffset="25" className="chart-donut-segment" />
                      <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#F59E0B" strokeWidth="3"
                        strokeDasharray="40 60" strokeDashoffset="85" className="chart-donut-segment" />
                    </svg>
                    <div className="mockup-donut-label">5 total</div>
                  </div>
                </div>
                <div className="mockup-chart-card">
                  <div className="mockup-chart-header">Experience Level Distribution</div>
                  <div className="mockup-bars">
                    {[{ label: '0-2', h: 40 }, { label: '3-5', h: 70 }, { label: '6-10', h: 50 }, { label: '10+', h: 30 }].map((bar, i) => (
                      <div key={i} className="chart-bar-wrapper">
                        <div className="chart-bar" data-height={bar.h} style={{ backgroundColor: '#F59E0B' }}></div>
                        <span className="chart-bar-label">{bar.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STAR DIAGRAM + INFO BOX ================= */}
      <section className="compact-section star-section" ref={starRef} style={compactSectionStyle}>
        <div className="container">
          <AnimatedSection animation="fade-up" className="section-header" style={sectionHeaderStyle}>
            <div style={eyebrowStyle}>Workflow</div>
            <h2 className="section-title animate-item">One Recruitment Workflow</h2>
            <p className="section-subtitle animate-item">
              Zerlak Recruitment CRM helps organize key records and activities across the consultancy workflow.
            </p>
          </AnimatedSection>

          <div className="star-layout">
            <div className="star-diagram-wrap">
              <div className="star-diagram">
                <svg className="star-svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet">
                  {starNodes.map((node, i) => {
                    const angleRad = (node.angle - 90) * (Math.PI / 180);
                    const cx = 400, cy = 250, rx = 300, ry = 180;
                    const x = cx + rx * Math.cos(angleRad);
                    const y = cy + ry * Math.sin(angleRad);
                    return (
                      <line key={`line-${i}`} x1={cx} y1={cy} x2={x} y2={y}
                        stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" className="star-line" />
                    );
                  })}
                </svg>
                <div className="star-center">
                  <IconZerlakLogo />
                  <span>Zerlak<br />Recruitment<br />CRM</span>
                </div>
                {starNodes.map((node, i) => {
                  const angleRad = (node.angle - 90) * (Math.PI / 180);
                  const cx = 400, cy = 250, rx = 300, ry = 180;
                  const xPercent = ((cx + rx * Math.cos(angleRad)) / 800) * 100;
                  const yPercent = ((cy + ry * Math.sin(angleRad)) / 500) * 100;
                  return (
                    <div key={i} className="star-node" style={{ left: `${xPercent}%`, top: `${yPercent}%`, '--node-color': node.color }}>
                      <div className="star-node-icon" style={{ backgroundColor: node.color + '15', color: node.color }}>
                        {node.icon}
                      </div>
                      <span className="star-node-label">{node.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="star-info-box">
              <h3>Everything Connected</h3>
              <p>
                From the first job opening to the final placement, every module in Zerlak CRM talks to the others. Candidate records, recruiter assignments, appointments, and reports all live in a single connected workspace.
              </p>
              <ul className="star-info-list">
                {[
                  'Central hub for jobs, candidates and recruiters',
                  'Real-time activity history and follow-ups',
                  'Advanced search across all records',
                  'Reports and performance dashboards',
                  'Appointment scheduling and reminders',
                  'Role-based access for admin and HR teams',
                ].map((item, i) => (
                  <li key={i}><IconCheck /> {item}</li>
                ))}
              </ul>
              <Link to="/features" className="btn btn-primary">See All Features <IconArrowRight /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="compact-section services-summary" ref={servicesRef} style={compactSectionStyle}>
        <div className="container">
          <div className="section-header" style={sectionHeaderStyle}>
            <div style={eyebrowStyle}>Services</div>
            <h2 className="section-title">Everything You Need, In One CRM</h2>
            <p className="section-subtitle">
              Six connected modules that cover the full recruitment lifecycle — from job opening to placement.
            </p>
          </div>
          <div className="services-summary-grid">
            {[
              { icon: <IconBriefcase />, title: 'Job Opening Management', desc: 'Maintain and review recruitment requirement records.', color: '#3B82F6', bg: '#EFF6FF' },
              { icon: <IconUsers />, title: 'Candidate Management', desc: 'Organize candidate records with advanced search capabilities.', color: '#F97316', bg: '#FFF7ED' },
              { icon: <IconDashboard />, title: 'HR / Recruiter Management', desc: 'Keep team and performance information in one place.', color: '#10B981', bg: '#ECFDF5' },
              { icon: <IconCalendar />, title: 'Appointments & History', desc: 'Track interviews and past recruitment activity.', color: '#EF4444', bg: '#FEF2F2' },
              { icon: <IconChart />, title: 'Reports & Analytics', desc: 'Review candidate distribution and HR performance.', color: '#7C3AED', bg: '#F5F3FF' },
              { icon: <IconSearch />, title: 'Advanced Search', desc: 'Find relevant profiles quickly with powerful filters.', color: '#F59E0B', bg: '#FFFBEB' },
            ].map((s, i) => (
              <div
  key={i}
  style={{
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.12)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
  }}
>
  <div
    style={{
      backgroundColor: s.bg,
      color: s.color,
      width: '52px',
      height: '52px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '22px',
    }}
  >
    {s.icon}
  </div>

  <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', margin: 0 }}>
    {s.title}
  </h3>

  <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6', margin: 0 }}>
    {s.desc}
  </p>

  <Link
    to="/services"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      color: '#4f46e5',
      fontWeight: '600',
      fontSize: '14px',
      textDecoration: 'none',
      marginTop: '8px',
    }}
  >
    Learn more <IconArrowRight />
  </Link>
</div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="compact-section stats-section" ref={statsRef} style={compactSectionStyle}>
        <div className="container">
          <div className="stats-grid">
            {[
              { label: 'Job Openings', value: 24, suffix: '+' },
              { label: 'Candidates', value: 150, suffix: '+' },
              { label: 'Appointments', value: 85, suffix: '+' },
              { label: 'Reports Generated', value: 320, suffix: '+' },
            ].map((stat, i) => (
              <div key={i} className="stat-card">
                <div className="stat-number" data-target={stat.value}>0</div>
                <div className="stat-suffix">{stat.suffix}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="compact-section reviews-section" ref={reviewsRef} style={compactSectionStyle}>
        <div className="container">
          <div className="section-header" style={sectionHeaderStyle}>
            <div style={eyebrowStyle}>Reviews</div>
            <h2 className="section-title">Loved by Recruitment Teams</h2>
            <p className="section-subtitle">
              Here's what recruiters and HR managers say about working with Zerlak CRM.
            </p>
          </div>
          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-stars">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} className={`review-star ${j < r.rating ? 'filled' : 'empty'}`}>★</span>
                  ))}
                </div>
                <p className="review-quote">"{r.quote}"</p>
                <div className="review-author">
                  <img src={r.avatar} alt={r.name} className="review-avatar" />
                  <div>
                    <div className="review-name">{r.name}</div>
                    <div className="review-role">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="compact-section about-summary" style={compactSectionStyle}>
        <div className="container">
          <div className="about-summary-grid">
            <div className="about-summary-image">
              <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80" alt="Team collaborating" />
              <div className="about-image-badge">
                <span className="about-image-badge-value">3+</span>
                <span className="about-image-badge-label">Years helping<br />recruiters</span>
              </div>
            </div>
            <div className="about-summary-text">
              <div style={eyebrowStyle}>About Zerlak</div>
              <h2 className="section-title">We Build Tools for Better Recruitment</h2>
              <p>Zerlak Technology Private Limited is dedicated to helping recruitment consultancies and HR teams manage their workflows with greater clarity and efficiency.</p>
              <p>Our mission is to bring every moving part of recruitment — job openings, candidate records, recruiter activity, appointments and history — into a single, organized workspace.</p>
              <Link to="/about" className="btn btn-primary">Learn More About Us <IconArrowRight /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="compact-section cta-section" id="cta" style={compactSectionStyle}>
        <div className="container">
          <AnimatedSection animation="scale" className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">Ready to Organize Your Recruitment Workflow?</h2>
              <p className="cta-subtitle">
                Discover how Zerlak Recruitment CRM can help your consultancy manage job openings, candidate information, recruiter activities and recruitment records.
              </p>
             <Link to="/demo" className="btn btn-primary btn-large">
                Book a Free Demo Today <IconArrowRight />
              </Link>
              <div className="cta-contact">
                <span>www.zerlak.com</span>
                <span>business@zerlak.com</span>
                <span>+91 70286 85806</span>
              </div>
            </div>
            <div className="cta-visual">
              <div className="cta-card floating-element">
                <div className="card-row"><div className="card-avatar blue">U</div>
                  <div className="card-lines"><div className="line long"></div><div className="line short"></div></div>
                </div>
                <div className="card-progress blue"></div>
              </div>
              <div className="cta-card floating-element">
                <div className="card-row"><div className="card-avatar orange">U</div>
                  <div className="card-lines"><div className="line long"></div><div className="line short"></div></div>
                </div>
                <div className="card-progress orange"></div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;