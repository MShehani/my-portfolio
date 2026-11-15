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
              marginBottom: '0.75rem',
              letterSpacing: '-0.03em'
            }}>
              Hi, I'm <br />
              <span className="gradient-text">{personal.fullName}</span>
            </h1>

            {/* Tagline & Subtagline */}
            <div style={{
              fontSize: '1.15rem',
              fontWeight: 600,
              color: '#38bdf8',
              marginBottom: '0.5rem'
            }}>
              {personal.tagline}
            </div>

            <div style={{
              fontSize: '0.98rem',
              fontStyle: 'italic',
              color: '#94a3b8',
              marginBottom: '1.5rem'
            }}>
              "{personal.subTagline}"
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

          {/* Right Column: Profile Picture & Interactive Tech Highlights */}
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

              {/* Profile Avatar Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                paddingBottom: '1.5rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src={personal.avatarUrl}
                    alt={personal.fullName}
                    style={{
                      width: '76px',
                      height: '76px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--accent-cyan)',
                      boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)'
                    }}
                    onError={(e) => {
                      // Fallback if network is offline
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <span style={{
                    position: 'absolute',
                    bottom: 2,
                    right: 2,
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: '#10b981',
                    border: '2px solid var(--bg-primary)'
                  }} />
                </div>

                <div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff' }}>
                    {personal.fullName}
                  </div>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.85rem',
                      color: 'var(--accent-cyan)',
                      textDecoration: 'none',
                      fontFamily: 'JetBrains Mono, monospace'
                    }}
                  >
                    <GithubIcon size={14} />
                    <span>@{personal.githubUsername}</span>
                  </a>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                    UWU • Final-Year IIT
                  </div>
                </div>
              </div>

              {/* Profile Feature Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                
                {/* Metric 1: Data Analytics */}
                <div style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  padding: '0.9rem 1rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: 'rgba(6, 182, 212, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#06b6d4',
                    flexShrink: 0
                  }}>
                    <BarChart3 size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 600 }}>
                      Data Analytics & BI
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>
                      Power BI, SQL, Python & Excel
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#38bdf8' }}>
                      EDA, Data Cleaning & KPI Modeling
                    </div>
                  </div>
                </div>

                {/* Metric 2: Smart Systems & Software */}
                <div style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  padding: '0.9rem 1rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10b981',
                    flexShrink: 0
                  }}>
                    <Code2 size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 600 }}>
                      Systems Engineering
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>
                      Nethmini Opticals & User Portals
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#34d399' }}>
                      Python Backend & React Frontend
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Quick Snippet */}
              <div style={{
                marginTop: '1.25rem',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  <Sparkles size={15} color="var(--accent-cyan)" />
                  <span>"Turning data into meaningful insights."</span>
                </div>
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
