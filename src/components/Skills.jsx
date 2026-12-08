import React from 'react';
import { BarChart2, Code } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Skills &amp; <span className="accent-text">Tools</span>
          </h2>
          <p className="section-subtitle">
            Technologies I use for data analytics, business intelligence, and academic software systems.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1.75rem',
            maxWidth: '980px',
            margin: '0 auto',
          }}
          className="skills-grid"
        >
          {skills.map((group, idx) => (
            <div key={idx} className="clean-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.35rem' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'var(--accent-soft)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-light)',
                  }}
                >
                  {idx === 0 ? <BarChart2 size={20} /> : <Code size={20} />}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-main)' }}>
                  {group.category}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {group.items.map((item, i) => (
                  <span
                    key={i}
                    className="tag"
                    style={{
                      padding: '0.45rem 0.95rem',
                      fontSize: '0.86rem',
                      color: 'var(--text-main)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
