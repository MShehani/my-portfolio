import React from 'react';
import { ArrowRight, Mail, FileDown, BarChart3, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  const handleDownloadCV = () => {
    if (personal.cvUrl && personal.cvUrl !== '#') {
      window.open(personal.cvUrl, '_blank');
    } else {
      alert("Tip: Place your CV as 'resume.pdf' inside the 'public/' folder and set cvUrl: '/resume.pdf' in src/data/portfolioData.js.");
    }
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: '6.5rem',
        paddingBottom: '2.5rem',
      }}
    >
      <div className="container" style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: '3.5rem',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left: Clean Introduction */}
          <div>
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                marginBottom: '1rem',
                color: 'var(--text-main)',
              }}
            >
              Hi, I&apos;m <span className="accent-text">{personal.firstName}</span>{' '}
              {personal.lastName}
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.8vw, 1.28rem)',
                fontWeight: 600,
                color: 'var(--text-main)',
                opacity: 0.9,
                marginBottom: '1.15rem',
              }}
            >
              {personal.tagline}
            </p>

            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                maxWidth: '520px',
                marginBottom: '2.25rem',
              }}
            >
              {personal.bio}
            </p>

            {/* Primary CTA Row */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBottom: '2.25rem' }}>
              <a href="#projects" className="btn btn-primary">
                <span>View My Work</span>
                <ArrowRight size={17} />
              </a>

              <a href="#contact" className="btn btn-outline">
                <span>Get In Touch</span>
              </a>

              <button
                onClick={handleDownloadCV}
                className="btn btn-outline"
                style={{ padding: '0.78rem 1.25rem' }}
                title="Download Resume (CV)"
              >
                <FileDown size={17} />
                <span>Resume</span>
              </button>
            </div>

            {/* Clean Circular Social Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="social-circle"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="social-circle"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="social-circle"
              >
                <Mail size={18} />
              </a>
              <a
                href={
                  personal.whatsapp && !personal.whatsapp.includes('X')
                    ? `https://wa.me/${personal.whatsapp}`
                    : '#contact'
                }
                target={personal.whatsapp && !personal.whatsapp.includes('X') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label="WhatsApp"
                className="social-circle"
              >
                <WhatsappIcon size={18} />
              </a>
            </div>
          </div>

          {/* Right: Clean Circular Portrait with Teal Radial Glow */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
            <div className="portrait-wrapper" style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {/* Ambient Glow */}
              <div
                style={{
                  position: 'absolute',
                  width: '380px',
                  height: '380px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(20, 184, 166, 0.28) 0%, rgba(6, 182, 212, 0.08) 48%, transparent 72%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Subtle Ring */}
              <div
                style={{
                  position: 'relative',
                  width: '300px',
                  height: '300px',
                  borderRadius: '50%',
                  padding: '6px',
                  background: 'linear-gradient(135deg, rgba(45, 212, 191, 0.7), rgba(6, 182, 212, 0.15))',
                  boxShadow: '0 0 45px rgba(20, 184, 166, 0.22)',
                }}
                className="portrait-frame"
              >
                <img
                  src={personal.avatarUrl}
                  alt={personal.fullName}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    display: 'block',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                />
              </div>

              {/* Minimal Floating Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '6px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'var(--bg-card-solid)',
                  border: '1px solid var(--border-hover)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-light)',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.35)',
                }}
              >
                <BarChart3 size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Hint */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <a
          href="#about"
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.25rem',
            color: 'var(--text-subtle)',
            textDecoration: 'none',
            fontSize: '0.82rem',
            fontWeight: 500,
          }}
        >
          <span>Scroll</span>
          <ChevronDown size={16} style={{ animation: 'bounce 2s infinite' }} />
        </a>
      </div>

      <style>{`
        .social-circle {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: var(--bg-pill);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .social-circle:hover {
          color: var(--accent-light);
          border-color: var(--accent-light);
          background: var(--accent-soft);
          transform: translateY(-2px);
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 3rem !important;
          }
          .hero-grid p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-grid > div:first-child > div {
            justify-content: center;
          }
          .portrait-frame {
            width: 240px !important;
            height: 240px !important;
          }
        }
      `}</style>
    </section>
  );
}
