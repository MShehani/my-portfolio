import React from 'react';
import { GraduationCap, BarChart3, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about } = portfolioData;
  const icons = [GraduationCap, BarChart3, Code2];

  return (
    <section id="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            About <span className="accent-text">Me</span>
          </h2>
          <p className="section-subtitle">{about.summary}</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            maxWidth: '980px',
            margin: '0 auto',
          }}
          className="about-cards-grid"
        >
          {about.cards.map((card, index) => {
            const Icon = icons[index];
            return (
            <div
              key={index}
              className="clean-card"
              style={{
                padding: '1.75rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.65rem',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'var(--accent-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '0.25rem',
                }}
              >
                <Icon size={22} color="var(--accent-light)" />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                {card.title}
              </h3>
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-light)' }}>
                {card.subtitle}
              </p>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {card.detail}
              </span>
            </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .about-cards-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
