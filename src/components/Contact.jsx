import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, Loader2, MapPin } from 'lucide-react';
import { LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState('direct');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personal.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Message from ${formData.name}`,
          _captcha: 'false',
        }),
      });

      const result = await response.json();
      if (response.ok && (result.success === 'true' || result.success === true)) {
        setDeliveryMode('direct');
        setSubmitted(true);
      } else {
        throw new Error(result.message || 'Direct submission unavailable');
      }
    } catch {
      const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(
        `Portfolio Contact from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;
      window.location.href = mailtoUrl;
      setDeliveryMode('mailto');
      setSubmitted(true);
    } finally {
      setSending(false);
    }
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
          {/* Left: Professional & Privacy-Safe Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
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

            <div className="clean-card contact-link" style={{ cursor: 'default' }}>
              <div className="contact-icon">
                <MapPin size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 600 }}>Location</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  {personal.location}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Direct Email Message Form */}
          <div className="clean-card" style={{ padding: '2rem' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <CheckCircle2 size={38} color="var(--accent-light)" style={{ margin: '0 auto 0.75rem auto' }} />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  {deliveryMode === 'direct' ? 'Message Sent!' : 'Email App Opened!'}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                  {deliveryMode === 'direct'
                    ? `Your message has been sent directly to ${personal.email}.`
                    : 'Your email client has been opened to finish sending your message.'}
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
                  disabled={sending}
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="clean-input"
                  disabled={sending}
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="clean-input"
                  style={{ resize: 'vertical' }}
                  disabled={sending}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ alignSelf: 'flex-start', opacity: sending ? 0.75 : 1 }}
                  disabled={sending}
                >
                  {sending ? <Loader2 size={16} className="spin-icon" /> : <Send size={16} />}
                  <span>{sending ? 'Sending...' : 'Send Message'}</span>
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
          padding: 1.15rem 1.35rem;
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
        .spin-icon {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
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
