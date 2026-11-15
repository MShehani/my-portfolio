import React from 'react';
import { 
  FileDown, 
  Mail, 
  ArrowRight, 
  BarChart3, 
  Database, 
  Code2, 
  Sparkles,
  MapPin,
  GraduationCap
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  const handleDownloadCV = () => {
    if (personal.cvUrl && personal.cvUrl !== '#') {
      window.open(personal.cvUrl, '_blank');
    } else {
      alert("Note: Place your resume PDF in the 'public/' folder as 'resume.pdf' and set cvUrl: '/resume.pdf' in src/data/portfolioData.js!");
    }
  };

  return (
    <section id="hero" style={{ paddingTop: '8.5rem', paddingBottom: '5rem' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '3.5rem',
          alignItems: 'center',
        }} className="hero-grid">
          
          {/* Left Column: Bio & Intro */}
          <div>
            {/* Status Pill */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.4rem 1rem',
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              color: '#34d399',
              fontWeight: 600,
              marginBottom: '1.5rem',
            }}>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 10px #10b981',
                animation: 'pulse 2s infinite'
              }} />
              {personal.statusBadge}
            </div>

            {/* Main Heading */}
            <h1 style={{
              fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: '1rem',
              letterSpacing: '-0.03em'
            }}>
              Hi, I'm <br />
              <span className="gradient-text">{personal.fullName}</span>
            </h1>

            {/* Tagline */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              flexWrap: 'wrap',
              fontSize: '1.15rem',
              fontWeight: 600,
              color: '#38bdf8',
              marginBottom: '1.5rem'
            }}>
              <span>{personal.tagline}</span>
            </div>

            {/* University & Location Badges */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '1.75rem',
              fontSize: '0.88rem',
              color: 'var(--text-muted)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <GraduationCap size={17} color="var(--accent-cyan)" />
                <span>{personal.university}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={16} color="var(--accent-teal)" />
                <span>{personal.location}</span>
              </div>
            </div>

            {/* Bio paragraph */}
            <p style={{
              fontSize: '1.05rem',
              color: 'var(--text-muted)',
              lineHeight: 1.7,
              marginBottom: '2.25rem',
              maxWidth: '580px'
            }}>
              {personal.bio}
            </p>

            {/* Call to Actions */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              alignItems: 'center',
              marginBottom: '2.5rem'
            }}>
              <button onClick={handleDownloadCV} className="btn btn-primary">
                <FileDown size={19} />
                <span>Download Resume (CV)</span>
              </button>
              
              <a href="#projects" className="btn btn-secondary">
                <span>View Projects</span>
                <ArrowRight size={17} />
              </a>

              <a href="#contact" className="btn btn-outline">
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-subtle)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Connect with me:
              </span>
              
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  transition: 'all 0.25s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-cyan)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <GithubIcon size={19} />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#38bdf8',
                  transition: 'all 0.25s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#38bdf8'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <LinkedinIcon size={19} />
              </a>

              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#34d399',
                  transition: 'all 0.25s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#34d399'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <Mail size={19} />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Tech & Analytics Preview Card */}
          <div className="hero-card-col">
            <div className="glass-card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
              
              {/* Background gradient orb */}
              <div style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '180px',
                height: '180px',
                background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)',
                filter: 'blur(30px)',
                pointerEvents: 'none'
              }} />

              {/* Header inside card */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                paddingBottom: '1.25rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#ef4444'
                  }} />
                  <div style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#f59e0b'
                  }} />
                  <div style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#10b981'
                  }} />
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', fontFamily: 'JetBrains Mono, monospace' }}>
                  analyst_profile.json
                </span>
              </div>

              {/* Profile Feature Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                
                {/* Metric 1: Data Analytics */}
                <div style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  padding: '1rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: 'rgba(6, 182, 212, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#06b6d4'
                  }}>
                    <BarChart3 size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 600 }}>
                      Business Intelligence
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
                      Power BI & DAX Dashboards
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#38bdf8' }}>
                      KPI Tracking & Visual Insights
                    </div>
                  </div>
                </div>

                {/* Metric 2: SQL & Databases */}
                <div style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  padding: '1rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10b981'
                  }}>
                    <Database size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 600 }}>
                      Data Querying
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
                      SQL & Relational Databases
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#34d399' }}>
                      Extraction, Modeling & Schema
                    </div>
                  </div>
                </div>

                {/* Metric 3: React & Frontend */}
                <div style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  padding: '1rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: 'rgba(99, 102, 241, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#818cf8'
                  }}>
                    <Code2 size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 600 }}>
                      Frontend Development
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
                      React User Portal Components
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#a5b4fc' }}>
                      Interactive UI & Data Displays
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Quick Snippet */}
              <div style={{
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                  <Sparkles size={16} color="var(--accent-cyan)" />
                  <span>Driven by Curiosity & Data</span>
                </div>
                <span className="tag tag-accent">UWU • IIT</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.95); }
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
