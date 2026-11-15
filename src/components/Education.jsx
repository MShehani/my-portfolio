import React from 'react';
import { GraduationCap, BookOpen, Award, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  const coursework = [
    "Business Intelligence & Data Mining",
    "Database Management Systems (DBMS)",
    "Applied Statistics & Probability",
    "Object-Oriented Programming (Java)",
    "Web Application Development",
    "Industrial Information Systems",
    "Data Structures & Algorithms",
    "Software Engineering Principles"
  ];

  return (
    <section id="education" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <BookOpen size={15} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">Education & Foundation</h2>
          <p className="section-subtitle">
            Strong analytical and technical foundation built through rigorous academic coursework and practical projects.
          </p>
        </div>

        {/* Education Timeline / Card */}
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {education.map((item, index) => (
            <div key={index} className="glass-card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.25rem'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                    <GraduationCap size={20} />
                    <span>{item.institution}</span>
                  </div>
                  <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>
                    {item.degree}
                  </h3>
                </div>
                <span className="tag tag-accent" style={{ padding: '0.35rem 0.9rem', fontSize: '0.85rem' }}>
                  {item.period}
                </span>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                {item.details}
              </p>

              {/* Coursework pill list */}
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1.5rem' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '0.85rem' }}>
                  Relevant Academic Modules & Disciplines:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {coursework.map((course, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '0.35rem 0.75rem',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '8px',
                        fontSize: '0.82rem',
                        color: '#cbd5e1'
                      }}
                    >
                      <CheckCircle size={13} color="var(--accent-cyan)" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
