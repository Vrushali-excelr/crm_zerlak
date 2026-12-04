import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import AnimatedSection from '../components/AnimatedSection';
import {
  IconArrowRight,
  IconCheck,
  IconUsers,
  IconBriefcase,
  IconSearch,
  IconCalendar,
  IconDashboard,
  IconChart
} from '../components/Icons';

/* ---------- useMeasure Hook - MUST BE BEFORE USE ---------- */
const useMeasure = () => {
  const ref = useRef(null);
  const [bounds, setBounds] = useState({ width: 0, height: 0 });
  useEffect(() => {
    if (!ref.current) return;
    const update = () => {
      if (ref.current) setBounds(ref.current.getBoundingClientRect());
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return [ref, bounds];
};

/* ---------- Expandable Analytics Component ---------- */
const springConfig = { type: 'spring', bounce: 0, duration: 0.6 };
const opacityConfig = { duration: 0.4, ease: [0.19, 1, 0.22, 1] };

const ExpandableAnalytics = () => {
  const [open, setOpen] = useState(null);
  const [ref, bounds] = useMeasure();

  const reports = [
    {
      id: '1',
      title: 'Candidate Status Distribution',
      category: 'Overview',
      value: '5 Total',
      icon: <IconUsers />,
      color: '#10B981',
      bg: '#ECFDF5',
      details: ['Interested: 3', 'Pending: 2', 'Not Interested: 0'],
      desc: 'A breakdown of all candidates currently in the pipeline.'
    },
    {
      id: '2',
      title: 'Opening Status Distribution',
      category: 'Overview',
      value: '4 Openings',
      icon: <IconBriefcase />,
      color: '#3B82F6',
      bg: '#EFF6FF',
      details: ['Active: 3', 'Closed: 1', 'Draft: 0'],
      desc: 'Real-time status of all active job openings.'
    },
    {
      id: '3',
      title: 'HR Performance Overview',
      category: 'Performance',
      value: '94%',
      icon: <IconChart />,
      color: '#7C3AED',
      bg: '#F5F3FF',
      details: ['Hires: 12', 'Interviews: 45', 'Offers: 15'],
      desc: 'Success rate of the HR and recruitment team.'
    }
  ];

  const selected = reports.find((r) => r.id === open) || null;

  return (
    <MotionConfig transition={springConfig}>
      <motion.div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          borderRadius: '24px',
          border: '1px solid #E2E8F0',
          backgroundColor: '#F8FAFC',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
          width: '100%',
          maxWidth: '400px',
        }}
        animate={{ height: bounds.height > 0 ? bounds.height : 'auto' }}
      >
        <div style={{ padding: '20px', width: '100%' }} ref={ref}>
          <AnimatePresence mode="popLayout">
            {!open ? (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={opacityConfig}
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#64748B', marginBottom: '4px' }}>
                  Select a report to view
                </span>
                {reports.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setOpen(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      cursor: 'pointer',
                      padding: '12px',
                      backgroundColor: 'white',
                      borderRadius: '12px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                      border: '1px solid #F1F5F9',
                      transition: 'transform 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                  >
                    <motion.div
                      layoutId={`icon-${item.id}`}
                      style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        backgroundColor: item.bg, color: item.color,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </motion.div>
                    <div style={{ flex: 1 }}>
                      <motion.p layoutId={`title-${item.id}`} style={{ margin: 0, fontSize: '0.9rem', fontWeight: 700, color: '#1E293B' }}>
                        {item.title}
                      </motion.p>
                      <motion.p layoutId={`category-${item.id}`} style={{ margin: 0, fontSize: '0.8rem', color: '#64748B' }}>
                        {item.category}
                      </motion.p>
                    </div>
                    <motion.p layoutId={`value-${item.id}`} style={{ margin: 0, fontSize: '0.9rem', fontWeight: 700, color: item.color }}>
                      {item.value}
                    </motion.p>
                  </div>
                ))}
              </motion.div>
            ) : (
              selected && (
                <motion.div exit={{ opacity: 0 }} style={{ width: '100%' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <motion.div
                        layoutId={`icon-${selected.id}`}
                        style={{
                          width: '48px', height: '48px', borderRadius: '50%',
                          backgroundColor: selected.bg, color: selected.color,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        {selected.icon}
                      </motion.div>
                      <div
                        onClick={() => setOpen(null)}
                        style={{
                          width: '32px', height: '32px', borderRadius: '50%',
                          backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center',
                          justifyContent: 'center', cursor: 'pointer', color: '#64748B'
                        }}
                      >
                        <span style={{ fontSize: '20px', fontWeight: 800, lineHeight: 1 }}>✕</span>
                      </div>
                    </div>
                    <div>
                      <motion.p layoutId={`title-${selected.id}`} style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#1E293B' }}>
                        {selected.title}
                      </motion.p>
                      <motion.p layoutId={`category-${selected.id}`} style={{ margin: 0, fontSize: '0.85rem', color: '#64748B' }}>
                        {selected.category}
                      </motion.p>
                    </div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ ...opacityConfig, delay: 0.1 }}
                      style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                    >
                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748B' }}>{selected.desc}</p>
                      <div style={{ height: '1px', borderTop: '1px dashed #CBD5E1', margin: '4px 0' }} />
                      {selected.details.map((detail, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#1E293B', fontWeight: 600 }}>
                          <span>{detail.split(':')[0]}</span>
                          <span style={{ color: selected.color }}>{detail.split(':')[1]}</span>
                        </div>
                      ))}
                    </motion.div>
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </MotionConfig>
  );
};

/* ---------- Main Services Component ---------- */
const Services = () => {
  return (
    <div className="services-page" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <section className="page-header">
        <div className="container">
          <AnimatedSection animation="fade-up">
            <div className="hero-badge animate-item">Our Services</div>
            <h1 className="section-title animate-item">End-to-End Recruitment Management</h1>
            <p className="section-subtitle animate-item">
              Zerlak Recruitment CRM provides a structured workflow for every stage of the recruitment lifecycle.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* FIXED: Replaced AnimatedSection with a standard div to prevent massive grid stretching */}
      <section style={{ padding: '60px 0 40px 0', margin: 0, backgroundColor: '#F1F5F9' }}>
        <div className="container">
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            
            {/* Card 1 */}
            <div className="service-card scale-item" style={{ background: 'white', padding: '32px', borderRadius: '24px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column' }}>
              <div className="service-icon" style={{ backgroundColor: '#EFF6FF', color: '#3B82F6', width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <IconBriefcase />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px', color: '#1E293B' }}>Job Opening Management</h3>
              <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.7, marginBottom: '24px', flex: 1 }}>Keep job requirements organized and accessible. Maintain and review recruitment requirement records with ease.</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Maintain job records</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Review openings</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Support recruitment work</li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="service-card scale-item" style={{ background: 'white', padding: '32px', borderRadius: '24px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column' }}>
              <div className="service-icon" style={{ backgroundColor: '#FFF7ED', color: '#F97316', width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <IconUsers />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px', color: '#1E293B' }}>Candidate Management</h3>
              <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.7, marginBottom: '24px', flex: 1 }}>Organize candidate records and find relevant profiles more easily using advanced search capabilities.</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Candidate records</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Advanced search</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Recruitment context</li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="service-card scale-item" style={{ background: 'white', padding: '32px', borderRadius: '24px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column' }}>
              <div className="service-icon" style={{ backgroundColor: '#ECFDF5', color: '#10B981', width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <IconDashboard />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px', color: '#1E293B' }}>HR / Recruiter Management</h3>
              <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.7, marginBottom: '24px', flex: 1 }}>Give your recruitment team a more organized way to work with clear visibility into performance and records.</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> HR/recruiter records</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Performance information</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Relevant recruitment context</li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="service-card scale-item" style={{ background: 'white', padding: '32px', borderRadius: '24px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column' }}>
              <div className="service-icon" style={{ backgroundColor: '#FEF2F2', color: '#EF4444', width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <IconCalendar />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px', color: '#1E293B' }}>Appointments & Scheduling</h3>
              <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.7, marginBottom: '24px', flex: 1 }}>Keep track of interviews, follow-ups and candidate appointments in a single, organized calendar.</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Appointment history</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Interview scheduling</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Follow-up tracking</li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="service-card scale-item" style={{ background: 'white', padding: '32px', borderRadius: '24px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column' }}>
              <div className="service-icon" style={{ backgroundColor: '#F5F3FF', color: '#7C3AED', width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <IconChart />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px', color: '#1E293B' }}>Reports & Analytics</h3>
              <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.7, marginBottom: '24px', flex: 1 }}>Gain insights into your recruitment performance with comprehensive reports and real-time analytics.</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Candidate distribution</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Opening status reports</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> HR performance overview</li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="service-card scale-item" style={{ background: 'white', padding: '32px', borderRadius: '24px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column' }}>
              <div className="service-icon" style={{ backgroundColor: '#FFFBEB', color: '#F59E0B', width: '56px', height: '56px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                <IconSearch />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px', color: '#1E293B' }}>Advanced Search & Filters</h3>
              <p style={{ fontSize: '0.95rem', color: '#64748B', lineHeight: 1.7, marginBottom: '24px', flex: 1 }}>Find the right candidates quickly with powerful search and filtering capabilities.</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Multi-criteria search</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Quick profile lookup</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#1E293B' }}><IconCheck /> Smart filtering</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* FIXED: Reduced top padding to 20px to pull it up tightly against the section above */}
      <section style={{ padding: '20px 0 80px 0', backgroundColor: '#F8FAFC' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#1E293B', marginBottom: '16px', lineHeight: 1.2 }}>
              Review Reports, Analytics and HR Performance.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#64748B' }}>
              Explore the reporting and performance information available in the application.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ flex: '1 1 500px', position: 'relative' }}>
              <div style={{
                width: '100%',
                borderRadius: '24px',
                backgroundColor: '#FFFFFF',
                padding: '24px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                border: '1px solid #E2E8F0'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #F1F5F9', paddingBottom: '16px' }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1E293B' }}>Analytics Dashboard</div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ fontSize: '0.7rem', padding: '4px 10px', backgroundColor: '#EFF6FF', color: '#3B82F6', borderRadius: '100px', fontWeight: 600 }}>All time</span>
                    <span style={{ fontSize: '0.7rem', padding: '4px 10px', backgroundColor: '#1E293B', color: 'white', borderRadius: '100px', fontWeight: 600 }}>Refresh</span>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
                  {[1, 2, 3].map(i => (
                    <div key={i} style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                      <div style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 600 }}>Conversion Rate</div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1E293B', marginTop: '4px' }}>{(i * 1.5).toFixed(1)}%</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '24px', height: '150px', alignItems: 'flex-end', padding: '0 10px' }}>
                  <div style={{ flex: 1, backgroundColor: '#F59E0B', borderRadius: '8px 8px 0 0', height: '60%' }}></div>
                  <div style={{ flex: 1, backgroundColor: '#F59E0B', borderRadius: '8px 8px 0 0', height: '85%' }}></div>
                  <div style={{ flex: 1, backgroundColor: '#F59E0B', borderRadius: '8px 8px 0 0', height: '45%' }}></div>
                  <div style={{ flex: 1, backgroundColor: '#F59E0B', borderRadius: '8px 8px 0 0', height: '70%' }}></div>
                </div>
              </div>
            </div>

            <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <ExpandableAnalytics />
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', backgroundColor: '#0F172A', color: 'white' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.2 }}>
              Give Your Recruitment Team a More Organized Way to Work.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#94A3B8' }}>
              Bring HR/recruiter information and available performance views into the management workflow.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center', justifyContent: 'space-between' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{
                flex: '1 1 250px',
                backgroundColor: '#3B82F6',
                borderRadius: '24px',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px'
              }}
            >
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#FCD34D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IconUsers size={40} color="#1E293B" />
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, letterSpacing: '0.05em' }}>ADMIN / CONSULTANCY</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: 'spring' }}
            >
              <IconArrowRight size={48} color="#F59E0B" strokeWidth={3} />
            </motion.div>

            <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { label: 'HR / RECRUITER', color: '#7C3AED', letter: 'H' },
                { label: 'CANDIDATE RECORDS', color: '#10B981', letter: 'C' },
                { label: 'JOB OPENINGS', color: '#EF4444', letter: 'J' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (i * 0.1), duration: 0.4 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    backgroundColor: 'white',
                    padding: '16px 24px',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                >
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    backgroundColor: item.color, color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 800, fontSize: '1rem'
                  }}>
                    {item.letter}
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1E293B', letterSpacing: '0.05em' }}>{item.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              style={{
                flex: '1 1 300px',
                backgroundColor: '#1E293B',
                borderRadius: '24px',
                padding: '32px',
                border: '1px solid #334155'
              }}
            >
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '16px' }}>A clearer team view</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {['HR/recruiter records', 'Available performance information', 'Access to relevant recruitment context'].map((text, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                    <span style={{ color: '#38BDF8', marginTop: '2px' }}>•</span> {text}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: '24px', fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>
                Use only the team and performance capabilities confirmed by the application.
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <AnimatedSection animation="scale" className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">Ready to Streamline Your Recruitment?</h2>
              <p className="cta-subtitle">
                Discover how Zerlak Recruitment CRM can help your consultancy manage job openings, candidate information, recruiter activities and recruitment records.
              </p>
              <div className="cta-actions">
                <a href="mailto:business@zerlak.com" className="btn btn-primary btn-large">
                  Book a Free Demo Today <IconArrowRight />
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Services;