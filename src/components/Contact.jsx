import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const hasValidWhatsapp = personal.whatsapp && !personal.whatsapp.includes('X');
  const cleanWhatsapp = personal.whatsapp ? personal.whatsapp.replace(/\D/g, '') : '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    if (!hasValidWhatsapp) {
      alert("Please add your real WhatsApp number (e.g., 94771234567) in src/data/portfolioData.js!");
      return;
    }

    const text = [
      `Hello Madhushika!`,
      `Name: ${formData.name}`,
      formData.email ? `Email: ${formData.email}` : null,
      ``,
      `Message: ${formData.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Get In <span className="accent-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Open for Data Analyst internships, academic collaborations, and entry-level opportunities.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.85fr 1.15fr',
            gap: '2rem',
            maxWidth: '960px',
            margin: '0 auto',
            alignItems: 'start',
          }}
          className="contact-grid"
        >
          {/* Left: Clean Direct Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <a
              href={hasValidWhatsapp ? `https://wa.me/${cleanWhatsapp}` : '#contact'}
              target={hasValidWhatsapp ? '_blank' : undefined}
              rel="noreferrer"
              className="clean-card contact-link"
            >
              <div className="contact-icon">
                <WhatsappIcon size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 600 }}>WhatsApp</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  {hasValidWhatsapp ? `+${cleanWhatsapp}` : 'Chat on WhatsApp'}
                </div>
              </div>
            </a>

            <a href={`mailto:${personal.email}`} className="clean-card contact-link">
              <div className="contact-icon">
                <Mail size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 600 }}>Email</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  {personal.email}
                </div>
              </div>
            </a>

            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="clean-card contact-link">
              <div className="contact-icon">
                <LinkedinIcon size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 600 }}>LinkedIn</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  Madhushika Shehani
                </div>
              </div>
            </a>

            <a href={personal.github} target="_blank" rel="noreferrer" className="clean-card contact-link">
              <div className="contact-icon">
                <GithubIcon size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 600 }}>GitHub</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  @{personal.githubUsername}
                </div>
              </div>
            </a>
          </div>

          {/* Right: Clean WhatsApp Message Form */}
          <div className="clean-card" style={{ padding: '2rem' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <CheckCircle2 size={38} color="var(--accent-light)" style={{ margin: '0 auto 0.75rem auto' }} />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  WhatsApp Opened!
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                  Your message has been prepared in WhatsApp. Just hit send to chat directly!
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="btn btn-outline"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="clean-input"
                />
                <input
                  type="email"
                  placeholder="Your Email (Optional)"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="clean-input"
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="clean-input"
                  style={{ resize: 'vertical' }}
                />
                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  <WhatsappIcon size={17} />
                  <span>Send via WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.05rem 1.3rem;
          text-decoration: none;
        }
        .contact-icon {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: var(--accent-soft);
          color: var(--accent-light);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .clean-input {
          width: 100%;
          padding: 0.8rem 1rem;
          border-radius: 10px;
          background: var(--bg-input);
          border: 1px solid var(--border-subtle);
          color: var(--text-main);
          font-size: 0.92rem;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s ease;
        }
        .clean-input:focus {
          border-color: var(--accent-light);
        }
        @media (max-width: 800px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
