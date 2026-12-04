import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ArrowLeft, Briefcase, Users, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';

const Demo = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', phone: '', date: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setIsSubmitted(true), 800);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="demo-page" style={{ paddingTop: '100px', minHeight: '100vh', backgroundColor: '#F8FAFC' }}>
      <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px', paddingBottom: '80px' }}>
        
        {/* Back Button */}
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#64748B', fontWeight: 600, marginBottom: '32px', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#7C3AED'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}>
          <ArrowLeft size={20} /> Back to Home
        </Link>

        <div style={{ 
          display: 'flex', 
          flexDirection: 'row', 
          flexWrap: 'wrap', 
          backgroundColor: 'white', 
          borderRadius: '32px', 
          overflow: 'hidden', 
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
          border: '1px solid #E2E8F0'
        }}>
          
          {/* Left Side - Information Panel */}
          <div style={{ 
            flex: '1 1 400px', 
            background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)', 
            padding: '48px', 
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Background decorative circles */}
            <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(124, 58, 237, 0.4) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <AnimatedSection animation="fade-up">
              <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px', lineHeight: 1.2, position: 'relative', zIndex: 1 }}>
                Book Your Free Demo
              </h1>
              <p style={{ fontSize: '1.05rem', color: '#C7D2FE', marginBottom: '40px', lineHeight: 1.6, position: 'relative', zIndex: 1 }}>
                See how Zerlak Recruitment CRM can help your consultancy manage job openings, candidate information, and recruiter activities in one organized workflow.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34D399', flexShrink: 0 }}>
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>Organize Job Openings</h4>
                    <p style={{ fontSize: '0.85rem', color: '#A5B4FC', margin: 0 }}>Keep requirements and records structured.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60A5FA', flexShrink: 0 }}>
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>Track Candidate Activity</h4>
                    <p style={{ fontSize: '0.85rem', color: '#A5B4FC', margin: 0 }}>Review appointments and past history.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(124, 58, 237, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#A78BFA', flexShrink: 0 }}>
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>Secure & Reliable</h4>
                    <p style={{ fontSize: '0.85rem', color: '#A5B4FC', margin: 0 }}>Role-based access for your team.</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Side - Form */}
          <div style={{ flex: '1.2 1 500px', padding: '48px', backgroundColor: 'white' }}>
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                style={{ textAlign: 'center', padding: '40px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}
              >
                <div style={{ width: '80px', height: '80px', backgroundColor: '#ECFDF5', color: '#10B981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  <Check size={40} strokeWidth={3} />
                </div>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1E293B', marginBottom: '12px' }}>Request Received!</h2>
                <p style={{ fontSize: '1rem', color: '#64748B', maxWidth: '400px', margin: '0 auto 32px', lineHeight: 1.6 }}>
                  Thank you for your interest. Our team will review your request and contact you within 24 hours to schedule your personalized demo.
                </p>
                <Link to="/" style={{ padding: '14px 32px', backgroundColor: '#7C3AED', color: 'white', borderRadius: '100px', fontWeight: 700, textDecoration: 'none', display: 'inline-block', boxShadow: '0 4px 15px rgba(124, 58, 237, 0.3)' }}>
                  Return to Home
                </Link>
              </motion.div>
            ) : (
              <AnimatedSection animation="fade-up">
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1E293B', marginBottom: '8px' }}>Schedule Your Demo</h3>
                <p style={{ fontSize: '0.95rem', color: '#64748B', marginBottom: '32px' }}>Fill out the form below and we will get back to you shortly.</p>
                
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#1E293B', marginBottom: '8px' }}>Full Name *</label>
                      <input required name="name" value={formData.name} onChange={handleChange} type="text" placeholder="John Doe" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#7C3AED'} onBlur={(e) => e.target.style.borderColor = '#E2E8F0'} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#1E293B', marginBottom: '8px' }}>Work Email *</label>
                      <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="john@company.com" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#7C3AED'} onBlur={(e) => e.target.style.borderColor = '#E2E8F0'} />
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#1E293B', marginBottom: '8px' }}>Company</label>
                      <input name="company" value={formData.company} onChange={handleChange} type="text" placeholder="Acme Inc." style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#7C3AED'} onBlur={(e) => e.target.style.borderColor = '#E2E8F0'} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#1E293B', marginBottom: '8px' }}>Phone</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+91 98765 43210" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = '#7C3AED'} onBlur={(e) => e.target.style.borderColor = '#E2E8F0'} />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#1E293B', marginBottom: '8px' }}>Preferred Date</label>
                    <input name="date" value={formData.date} onChange={handleChange} type="date" style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '0.95rem', outline: 'none', transition: 'border-color 0.2s', color: '#64748B' }} onFocus={(e) => e.target.style.borderColor = '#7C3AED'} onBlur={(e) => e.target.style.borderColor = '#E2E8F0'} />
                  </div>

                  <button type="submit" style={{ marginTop: '12px', padding: '16px', backgroundColor: '#7C3AED', color: 'white', border: 'none', borderRadius: '100px', fontWeight: 700, fontSize: '1.05rem', cursor: 'pointer', boxShadow: '0 4px 15px rgba(124, 58, 237, 0.3)', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    Request Demo
                  </button>
                </form>
              </AnimatedSection>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demo;