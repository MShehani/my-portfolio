import React, { useState } from 'react';
import { 
  BarChart2, 
  Code, 
  Wrench, 
  CheckCircle, 
  Sparkles,
  Database,
  FileSpreadsheet,
  Terminal,
  Cpu
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState(0);

  const getCategoryIcon = (id) => {
    switch (id) {
      case 'data-analytics':
        return <BarChart2 size={19} />;
      case 'programming-web':
        return <Code size={19} />;
      case 'tools-workflow':
        return <Wrench size={19} />;
      default:
        return <Cpu size={19} />;
    }
  };

  const getSkillIcon = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('power bi') || lower.includes('excel')) return <BarChart2 size={18} color="#06b6d4" />;
    if (lower.includes('sql') || lower.includes('database')) return <Database size={18} color="#10b981" />;
    if (lower.includes('python')) return <Terminal size={18} color="#f59e0b" />;
    if (lower.includes('react') || lower.includes('javascript') || lower.includes('html')) return <Code size={18} color="#38bdf8" />;
    if (lower.includes('java')) return <Cpu size={18} color="#f43f5e" />;
    return <Sparkles size={18} color="#a855f7" />;
  };

  return (
    <section id="skills" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Sparkles size={15} />
            <span>Core Competencies</span>
          </div>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            A comprehensive toolkit across Business Intelligence, Data Engineering, and Full-Stack Web Development.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '2.5rem'
        }}>
          {skills.categories.map((cat, idx) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(idx)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.65rem 1.4rem',
                borderRadius: '12px',
                fontSize: '0.92rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: activeTab === idx ? '1px solid var(--accent-cyan)' : '1px solid rgba(255, 255, 255, 0.1)',
                background: activeTab === idx ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                color: activeTab === idx ? '#38bdf8' : 'var(--text-muted)',
                transition: 'all 0.25s ease'
              }}
            >
              {getCategoryIcon(cat.id)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Active Category Skills Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {skills.categories[activeTab].skills.map((skill, index) => (
            <div
              key={index}
              className="glass-card"
              style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.75rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{
                      padding: '0.4rem',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {getSkillIcon(skill.name)}
                    </div>
                    <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
                      {skill.name}
                    </span>
                  </div>

                  <span className="tag tag-accent">
                    {skill.level}
                  </span>
                </div>

                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  {skill.desc}
                </p>
              </div>

              {skill.highlight && (
                <div style={{
                  marginTop: '1rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.78rem',
                  color: '#34d399'
                }}>
                  <CheckCircle size={14} />
                  <span>Key Analytical / Technical Asset</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Tech Badge Cloud */}
        <div style={{
          marginTop: '3.5rem',
          padding: '2rem',
          background: 'rgba(15, 23, 42, 0.5)',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '1rem' }}>
            Frequently Used Technologies & Frameworks
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.6rem' }}>
            {["Power BI", "SQL (PostgreSQL / MySQL)", "Microsoft Excel", "Python", "Pandas", "NumPy", "Seaborn", "React.js", "Java", "Git & GitHub", "Jupyter", "REST APIs", "Tailwind CSS"].map((tech, i) => (
              <span key={i} className="tag" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
