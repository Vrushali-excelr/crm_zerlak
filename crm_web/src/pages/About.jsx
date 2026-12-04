import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { IconArrowRight, IconCheck, IconZerlakLogo, IconBriefcase, IconSearch, IconUsers } from '../components/Icons';
import AnimatedSection from '../components/AnimatedSection';

/* ---------- Continuous Tabs Component (Inline CSS Version) ---------- */
const ContinuousTabs = ({ tabs, activeId, onChange }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsMounted(true));
  }, []);

  if (!isMounted) return null;

  return (
    <LayoutGroup>
      <div style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '6px',
        borderRadius: '100px',
        border: '1px solid #E2E8F0',
        background: 'linear-gradient(to bottom, #FFFFFF, #F1F5F9)',
        boxShadow: 'inset 0 -2px 4px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.9), 0 4px 12px rgba(0,0,0,0.05)',
        width: 'fit-content',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        {tabs.map((tab) => {
          const isActive = activeId === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              style={{
                position: 'relative',
                padding: '10px 24px',
                borderRadius: '100px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill-about"
                  transition={{ type: 'spring', stiffness: 380, damping: 30, mass: 0.9 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '100px',
                    backgroundColor: '#422755',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                  }}
                />
              )}
              <motion.span
                layout="position"
                style={{
                  position: 'relative',
                  zIndex: 10,
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: isActive ? '#FFFFFF' : '#64748B',
                  transition: 'color 0.2s',
                }}
              >
                {tab.label}
              </motion.span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
};

/* ---------- Main About Component ---------- */
const About = () => {
  const [activeTab, setActiveTab] = useState('clarity');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const tabs = [
    { id: 'clarity', label: 'Clarity' },
    { id: 'efficiency', label: 'Efficiency' },
    { id: 'insight', label: 'Insight' },
  ];

  const tabContent = {
    clarity: {
      title: 'Clear Visibility',
      desc: 'Clear visibility into every recruitment activity. Track jobs, candidates, and recruiter progress without the clutter.',
      icon: <IconCheck />,
    },
    efficiency: {
      title: 'Streamlined Workflows',
      desc: 'Streamlined workflows that save time and reduce errors. Automate repetitive tasks and focus on connecting with candidates.',
      icon: <IconCheck />,
    },
    insight: {
      title: 'Data-Driven Decisions',
      desc: 'Data-driven decisions with powerful reporting tools. Access real-time analytics to improve your recruitment strategy.',
      icon: <IconCheck />,
    },
  };

  return (
    <div className="about-page" style={{ width: '100%', overflowX: 'hidden' }}>
      <section className="page-header">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="hero-badge animate-item">About Zerlak</div>
            <h1 className="section-title animate-item">We Build Tools for Better Recruitment</h1>
            <p className="section-subtitle animate-item">
              Zerlak Technology Private Limited is dedicated to helping recruitment consultancies and HR teams manage their workflows with greater clarity and efficiency.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* GAP REDUCED: 80px -> 40px top, 20px bottom */}
      <section className="about-content" style={{ padding: '40px 0 20px 0', backgroundColor: '#F8FAFC' }}>
        <div className="container">

          {/* Tabs Section */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '40px' }}>
            <ContinuousTabs
              tabs={tabs}
              activeId={activeTab}
              onChange={setActiveTab}
            />

            <div style={{ marginTop: '28px', width: '100%', maxWidth: '600px', textAlign: 'center', minHeight: '120px' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: '#ECFDF5',
                    color: '#10B981',
                    marginBottom: '16px'
                  }}>
                    {tabContent[activeTab].icon}
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1E293B', marginBottom: '12px' }}>
                    {tabContent[activeTab].title}
                  </h3>
                  <p style={{ fontSize: '1.05rem', color: '#64748B', lineHeight: 1.6 }}>
                    {tabContent[activeTab].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Job Opening Management Visual */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '40px',
            alignItems: 'center',
            marginBottom: '40px',
            backgroundColor: 'white',
            padding: isMobile ? '24px 20px' : '40px',
            borderRadius: '32px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.05)'
          }}>
            <div style={{ flex: '1 1 400px', position: 'relative' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#1E293B', marginBottom: '16px', lineHeight: 1.2 }}>
                Keep Job Requirements Organized and Accessible.
              </h2>
              <p style={{ fontSize: '1rem', color: '#64748B', marginBottom: '40px' }}>
                Use Job Opening Management to maintain and review recruitment requirement records.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                {[
                  { letter: 'J', title: 'JOB', sub: 'Requirement', color: '#3B82F6', bg: '#EFF6FF' },
                  { letter: 'O', title: 'OPENING', sub: 'Record', color: '#7C3AED', bg: '#F5F3FF' },
                  { letter: 'S', title: 'SEARCH', sub: 'Candidates', color: '#10B981', bg: '#ECFDF5' },
                  { letter: 'F', title: 'FOLLOW-UP', sub: 'Activity', color: '#EF4444', bg: '#FEF2F2' },
                ].map((step, idx, arr) => (
                  <React.Fragment key={idx}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '56px', height: '56px', borderRadius: '50%',
                        backgroundColor: step.bg, color: step.color,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.5rem', fontWeight: 800
                      }}>
                        {step.letter}
                      </div>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1E293B' }}>{step.title}</span>
                      <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{step.sub}</span>
                    </div>
                    {idx < arr.length - 1 && (
                      <div style={{ color: '#F59E0B', fontSize: '1.5rem', fontWeight: 800 }}>&gt;</div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { title: 'Maintain job records', desc: 'Keep job-related information in a structured place.', color: '#3B82F6', icon: <IconBriefcase /> },
                { title: 'Review openings', desc: 'Access the job opening information available in the CRM.', color: '#7C3AED', icon: <IconSearch /> },
                { title: 'Support recruitment work', desc: 'Use job records as part of the broader recruitment workflow.', color: '#10B981', icon: <IconUsers /> },
              ].map((box, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '16px',
                  padding: '20px', borderRadius: '16px', backgroundColor: '#F8FAFC',
                  borderLeft: `4px solid ${box.color}`,
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)'
                }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    backgroundColor: box.color, color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {box.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1E293B', marginBottom: '4px' }}>{box.title}</h4>
                    <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5 }}>{box.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MISSION SECTION - GRID OPPOSITE - IMAGE LEFT, TEXT RIGHT */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: '32px',
            alignItems: 'center',
            marginBottom: '32px',
          }}>

            {/* LEFT - IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                height: '100%',
                minHeight: '320px',
                position: 'relative'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Zerlak Team collaborating"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', minHeight: '320px' }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)',
                pointerEvents: 'none'
              }} />
              <div style={{
                position: 'absolute', bottom: '16px', left: '16px',
                background: '#fff', padding: '10px 16px', borderRadius: '12px',
                display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
              }}>
                <span style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#7C3AED', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>Z</span>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1E293B' }}>Zerlak Team</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Building Better Recruitment</div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT - TEXT - OPPOSITE TO IMAGE */}
            <AnimatedSection animation="slide-left" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <span style={{ color: '#7C3AED', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '2px' }}>OUR MISSION</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#1E293B', margin: 0, lineHeight: 1.2 }}>Our Mission</h2>
              <p style={{ fontSize: '1.05rem', color: '#64748B', lineHeight: 1.7, margin: 0 }}>
                Recruitment involves more than finding the right candidate. Job consultancies coordinate openings, candidate records, recruiter work, appointments and activity history. We built Zerlak Recruitment CRM to bring all these moving parts into a single, organized workflow.
              </p>
              <p style={{ fontSize: '1.05rem', color: '#64748B', lineHeight: 1.7, margin: 0 }}>
                Our mission is to empower recruitment teams with the tools they need to stay organized, make informed decisions, and deliver better results for their clients.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '8px' }}>
                <span style={{ background: '#F3E8FF', color: '#7C3AED', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700 }}>✓ Clarity</span>
                <span style={{ background: '#EFF6FF', color: '#3B82F6', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700 }}>✓ Efficiency</span>
                <span style={{ background: '#ECFDF5', color: '#10B981', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700 }}>✓ Insight</span>
              </div>
            </AnimatedSection>
          </div>
          

          {/* Metrics Card - Gap Reduced */}
          <div style={{ marginTop: '0', marginBottom: '0', display: 'flex', justifyContent: 'center' }}>
            <AnimatedSection animation="fade-up" className="about-visual" style={{ width: '100%', maxWidth: '800px' }}>
              <div className="about-card-main scale-item" style={{ backgroundColor: 'white', borderRadius: '24px', padding: '2px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
                <div className="about-card-header" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', justifyContent: 'center' }}>
                  <IconZerlakLogo />
                  <span style={{ fontWeight: 800, fontSize: '1.2rem', color: '#1E293B' }}>ZERLAK TECHNOLOGY</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '2.2rem', fontWeight: 800, color: '#7C3AED' }}>24+</span>
                    <span style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>Job Openings Managed</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '2.2rem', fontWeight: 800, color: '#3B82F6' }}>150+</span>
                    <span style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>Candidates Tracked</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '2.2rem', fontWeight: 800, color: '#10B981' }}>85+</span>
                    <span style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>Appointments Scheduled</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '2.2rem', fontWeight: 800, color: '#F59E0B' }}>320+</span>
                    <span style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>Reports Generated</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

        </div>
      </section>

      {/* CTA - GAP REDUCED */}
      <section className="cta-section" style={{ paddingTop: '20px', marginTop: '0' }}>
        <div className="container">
          <AnimatedSection animation="scale" className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">Let's Talk Recruitment</h2>
              <p className="cta-subtitle">
                Ready to organize your recruitment workflow? Get in touch with our team to see how Zerlak Recruitment CRM can help.
              </p>
              <div className="cta-actions">
                <a href="mailto:business@zerlak.com" className="btn btn-primary btn-large">
                  Contact Us <IconArrowRight />
                </a>
              </div>
              <div className="cta-contact">
                <span>www.zerlak.com</span>
                <span>business@zerlak.com</span>
                <span>+91 70286 85806</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default About;