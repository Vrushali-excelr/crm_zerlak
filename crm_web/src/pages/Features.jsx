import React, { useEffect, useRef,useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, stagger, utils, svg } from 'animejs';
import { IconArrowRight, IconBriefcase, IconUsers, IconDashboard, IconCalendar, IconCheck, IconSearch, IconChart, IconZerlakLogo } from '../components/Icons';
import AnimatedSection from '../components/AnimatedSection';
import { RadialCarousel } from '../components/RadialCarousel';

const Features = () => {
  const dashboardRef = useRef(null);
  const statsRef = useRef(null);
  const infoRef = useRef(null);
  // ADD THIS - Mobile Responsive Hooks
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);
  const [isSmall, setIsSmall] = useState(window.innerWidth <= 520);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 900);
      setIsSmall(window.innerWidth <= 520);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  // Added 'description' to each item for the info box
  const carouselImages = [
    { 
      id: 1, 
      url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', 
      title: 'Job Openings', 
      description: 'Keep job requirement information organized and accessible. Maintain and review recruitment requirement records.'
    },
    { 
      id: 2, 
      url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80', 
      title: 'Candidate Records', 
      description: 'Review and locate relevant candidate information with ease using advanced search capabilities.'
    },
    { 
      id: 3, 
      url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80', 
      title: 'Recruiter Activity', 
      description: 'Maintain visibility into HR/recruiter information and coordination across the team.'
    },
    { 
      id: 4, 
      url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80', 
      title: 'Appointments', 
      description: 'Review appointments and past recruitment activity in one centralized place.'
    },
    { 
      id: 5, 
      url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80', 
      title: 'Team Coordination', 
      description: 'Bring recruitment activities into a more structured and collaborative management experience.'
    },
    { 
      id: 6, 
      url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80', 
      title: 'Reports & Analytics', 
      description: 'Review available report views and explore indicators provided by the CRM.'
    },
  ];

 

  useEffect(() => {
    window.scrollTo(0, 0);

    // Admin Dashboard Bar Chart Animations
    const dashboardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate('.chart-bar', {
            height: (el) => el.getAttribute('data-height') + '%',
            duration: 1200,
            ease: 'outElastic(1, .5)',
            delay: stagger(100),
          });
          const drawables = svg.createDrawable('.chart-donut-segment');
          animate(drawables, {
            draw: ['0 0', '0 1'],
            duration: 1500,
            ease: 'inOutSine',
            delay: stagger(200),
          });
          dashboardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    if (dashboardRef.current) dashboardObserver.observe(dashboardRef.current);

    // Right Side Info List Animation
    const infoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate('.info-list-item', {
            translateX: [30, 0],
            opacity: [0, 1],
            duration: 800,
            ease: 'outExpo',
            delay: stagger(150),
          });
          infoObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    if (infoRef.current) infoObserver.observe(infoRef.current);
    // Procedure Cards Animation
const procObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animate('.procedure-card', {
        translateY: [40, 0],
        opacity: [0, 1],
        scale: [0.95, 1],
        duration: 800,
        ease: 'outExpo',
        delay: stagger(150),
      });
      animate('.procedure-bar', {
        width: (el) => el.getAttribute('data-width') + '%',
        duration: 1200,
        ease: 'outExpo',
        delay: stagger(200),
      });
      procObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
const procSection = document.querySelector('.procedure-card')?.parentElement?.parentElement?.parentElement;
if (procSection) procObserver.observe(procSection);

    // Stats Counters
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate('.stat-number', {
            textContent: (el) => Number(el.getAttribute('data-target')),
            modifier: utils.round(0),
            duration: 2000,
            ease: 'outExpo',
            delay: stagger(150),
          });
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    if (statsRef.current) statsObserver.observe(statsRef.current);

    return () => {
      dashboardObserver.disconnect();
      infoObserver.disconnect();
      statsObserver.disconnect();
    };
  }, []);

  return (
    <div className="features-page">
      <section className="page-header">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="hero-badge animate-item">Features</div>
            <h1 className="section-title animate-item">Powerful Modules for Every Recruitment Need</h1>
            <p className="section-subtitle animate-item">
              One recruitment workflow for jobs, candidates and recruiters. Explore the complete feature set of Zerlak Recruitment CRM.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="modules-section">
        <div className="container">
          
          {/* Radial Carousel */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', marginBottom: '40px', marginTop: '20px' }}>
            <div style={{ width: '100%', maxWidth: '800px' }}>
              <RadialCarousel
                items={carouselImages}
                radius={220}
                thumbnailSize={100}
                centerSize={320}
              />
            </div>
          </div>

          <div className="modules-grid">
            <AnimatedSection animation="slide-left" className="module-card">
              <div className="module-number">01</div>
              <div className="module-icon-wrapper" style={{ backgroundColor: '#EFF6FF', color: '#3B82F6' }}>
                <IconBriefcase />
              </div>
              <h3 className="module-title">Job Opening Management</h3>
              <p className="module-desc">Keep job requirements organized and accessible. Maintain and review recruitment requirement records.</p>
              <ul className="module-list">
                <li className="animate-item"><IconCheck /> Maintain job records</li>
                <li className="animate-item"><IconCheck /> Review openings</li>
                <li className="animate-item"><IconCheck /> Support recruitment work</li>
              </ul>
            </AnimatedSection>

            <AnimatedSection animation="slide-left" className="module-card">
              <div className="module-number">02</div>
              <div className="module-icon-wrapper" style={{ backgroundColor: '#FFF7ED', color: '#F97316' }}>
                <IconUsers />
              </div>
              <h3 className="module-title">Candidate Management</h3>
              <p className="module-desc">Organize candidate records and find relevant profiles more easily using advanced search capabilities.</p>
              <ul className="module-list">
                <li className="animate-item"><IconCheck /> Candidate records</li>
                <li className="animate-item"><IconCheck /> Advanced search</li>
                <li className="animate-item"><IconCheck /> Recruitment context</li>
              </ul>
            </AnimatedSection>

            <AnimatedSection animation="slide-left" className="module-card">
              <div className="module-number">03</div>
              <div className="module-icon-wrapper" style={{ backgroundColor: '#ECFDF5', color: '#10B981' }}>
                <IconDashboard />
              </div>
              <h3 className="module-title">HR / Recruiter Management</h3>
              <p className="module-desc">Give your recruitment team a more organized way to work with clear visibility into performance and records.</p>
              <ul className="module-list">
                <li className="animate-item"><IconCheck /> HR/recruiter records</li>
                <li className="animate-item"><IconCheck /> Performance information</li>
                <li className="animate-item"><IconCheck /> Relevant recruitment context</li>
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CREATIVE ADMIN DASHBOARD SECTION (Matches Image 1) */}
      <section className="dashboard-section" ref={dashboardRef} style={{ padding: '80px 0', background: '#F8FAFC' }}>
        <div className="container">
          <div style={{ textAlign: 'left', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '0.85rem', fontWeight: 800, letterSpacing: '0.15em', color: '#7C3AED', textTransform: 'uppercase', marginBottom: '8px' }}>The Admin Dashboard</h2>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1E293B', marginBottom: '16px', lineHeight: 1.2 }}>Get a Clearer View of Your Recruitment Operations.</h3>
            <p style={{ fontSize: '1.1rem', color: '#64748B', maxWidth: '600px' }}>Review the information and indicators available within your recruitment workspace.</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center', justifyContent: 'space-between' }}>
            
            {/* Left Side: Custom Dashboard Image Container */}
            <div style={{ flex: '1 1 550px', position: 'relative' }}>
              <div style={{ 
                position: 'relative', 
                width: '100%', 
                borderRadius: '32px', 
                backgroundColor: '#EBF0FA', 
                padding: '24px 24px 0 24px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                overflow: 'hidden'
              }}>
                {/* Fake Browser Window Top */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                </div>
                
                {/* Dashboard Mockup Image (Using a real screenshot style) */}
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" 
                  alt="Admin Dashboard UI"
                  style={{ 
                    width: '100%', 
                    borderRadius: '16px 16px 0 0', 
                    display: 'block',
                    boxShadow: '0 -10px 20px rgba(0,0,0,0.05)'
                  }} 
                />
                
                {/* Floating Animation Element overlay */}
                <div style={{ position: 'absolute', top: '40px', right: '40px', background: 'white', padding: '12px 20px', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}><IconCheck /></div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: 600 }}>TOTAL CANDIDATES</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1E293B' }}>5</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Info List */}
            <div style={{ flex: '1 1 400px' }} ref={infoRef}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1E293B', marginBottom: '32px' }}>A practical starting point for reviewing recruitment information.</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div className="info-list-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', opacity: 0 }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#3B82F6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>D</div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1E293B', marginBottom: '4px' }}>Dashboard overview</h4>
                    <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.6 }}>Review available information in one workspace.</p>
                  </div>
                </div>

                <div className="info-list-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', opacity: 0 }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#7C3AED', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>J</div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1E293B', marginBottom: '4px' }}>Job and candidate records</h4>
                    <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.6 }}>Navigate to relevant recruitment modules.</p>
                  </div>
                </div>

                <div className="info-list-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', opacity: 0 }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#10B981', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>H</div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1E293B', marginBottom: '4px' }}>HR/recruiter visibility</h4>
                    <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.6 }}>Access the team information provided by the CRM.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CRM PROCEDURE - HOW IT WORKS - CARD STYLE + ANIMATION */}
<section style={{ padding: isMobile ? '40px 0' : '60px 0', backgroundColor: '#FFFFFF', width: '100%', overflow: 'hidden' }}>
  <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>

    {/* Header */}
    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
      <span style={{ color: '#7C3AED', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '2px', backgroundColor: '#F3E8FF', padding: '6px 16px', borderRadius: '20px' }}>HOW CRM WORKS</span>
      <h2 style={{ fontSize: isMobile ? '1.6rem' : '2.2rem', fontWeight: 800, color: '#1E293B', margin: '16px 0 8px 0', lineHeight: 1.2 }}>Procedure Of Zerlak CRM - Step By Step</h2>
      <p style={{ color: '#64748B', fontSize: '1rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>From Job Opening to Final Report - Complete recruitment process in 6 simple steps.</p>
    </div>

    {/* Procedure Cards Grid */}
    <div style={{ display: 'grid', gridTemplateColumns: isSmall ? '1fr' : isMobile ? '1fr 1fr' : 'repeat(3, 1fr)', gap: '24px' }}>
      {[
        { step: '01', icon: 'J', title: 'Create Job Opening', desc: 'Recruiter creates a new job requirement with skills, experience & location.', color: '#3B82F6', bg: '#EFF6FF' },
        { step: '02', icon: 'S', title: 'Search Candidates', desc: 'Advanced search finds matching candidates from the database instantly.', color: '#7C3AED', bg: '#F3E8FF' },
        { step: '03', icon: '✓', title: 'Shortlist Profiles', desc: 'Review profiles, mark Interested / Not Interested / Pending status.', color: '#10B981', bg: '#ECFDF5' },
        { step: '04', icon: '◷', title: 'Schedule Appointment', desc: 'Book interview / call appointment with shortlisted candidates.', color: '#F59E0B', bg: '#FFFBEB' },
        { step: '05', icon: '★', title: 'Follow-Up & Selection', desc: 'Track follow-ups, update status and select final candidate.', color: '#EF4444', bg: '#FEF2F2' },
        { step: '06', icon: '▦', title: 'Generate Report', desc: 'Auto-generate reports of openings, candidates & recruiter performance.', color: '#06B6D4', bg: '#ECFEFF' },
      ].map((item, i) => (
        <div key={i} className="procedure-card"
          style={{
            backgroundColor: '#fff',
            borderRadius: '20px',
            padding: '24px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            borderTop: `4px solid ${item.color}`,
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 16px 32px rgba(0,0,0,0.12)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.06)'; }}
        >
          {/* Step Number Watermark */}
          <span style={{ position: 'absolute', top: '10px', right: '16px', fontSize: '2.5rem', fontWeight: 800, color: item.bg, lineHeight: 1 }}>{item.step}</span>

          {/* Icon */}
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: item.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', fontWeight: 800, boxShadow: `0 8px 16px ${item.color}40`, marginBottom: '16px' }}>
            {item.icon}
          </div>

          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1E293B', margin: '0 0 8px 0' }}>{item.title}</h3>
          <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.6, margin: '0 0 16px 0' }}>{item.desc}</p>

          {/* Progress Bar + Arrow */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: 1, height: '6px', backgroundColor: '#F1F5F9', borderRadius: '10px', overflow: 'hidden', marginRight: '12px' }}>
              <div className="procedure-bar" data-width={(i + 1) * 16} style={{ height: '100%', width: '0%', backgroundColor: item.color, borderRadius: '10px', transition: 'width 1s ease' }}></div>
            </div>
            <span style={{ color: item.color, fontWeight: 800, fontSize: '1.2rem' }}>→</span>
          </div>

          <span style={{ display: 'inline-block', marginTop: '12px', fontSize: '0.75rem', fontWeight: 700, color: item.color, backgroundColor: item.bg, padding: '4px 10px', borderRadius: '20px' }}>STEP {item.step}</span>
        </div>
      ))}
    </div>

    {/* Bottom Flow Line - Desktop Only */}
    {!isMobile && (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '32px', gap: '8px', color: '#94A3B8', fontSize: '0.9rem', fontWeight: 600 }}>
        <span>Job Opening</span><span style={{ color: '#F59E0B' }}>❯</span>
        <span>Search</span><span style={{ color: '#F59E0B' }}>❯</span>
        <span>Shortlist</span><span style={{ color: '#F59E0B' }}>❯</span>
        <span>Appointment</span><span style={{ color: '#F59E0B' }}>❯</span>
        <span>Selection</span><span style={{ color: '#F59E0B' }}>❯</span>
        <span style={{ color: '#10B981' }}>Report Done ✓</span>
      </div>
    )}

    {/* Keep Your Old Stats Below - Small Version */}
    <div style={{ display: 'grid', gridTemplateColumns: isSmall ? '1fr 1fr' : 'repeat(4, 1fr)', gap: '16px', marginTop: '36px' }}>
      {[
        { label: 'Job Openings', value: 24 },
        { label: 'Candidates', value: 150 },
        { label: 'Appointments', value: 85 },
        { label: 'Reports Generated', value: 320 },
      ].map((stat, i) => (
        <div key={i} style={{ backgroundColor: '#F8FAFC', borderRadius: '16px', padding: '18px', textAlign: 'center', border: '1px solid #E2E8F0' }}>
          <div className="stat-number" data-target={stat.value} style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1E293B' }}>0</div>
          <div style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '4px' }}>{stat.label} +</div>
        </div>
      ))}
    </div>

  </div>
</section>
    </div>
  );
};

export default Features;