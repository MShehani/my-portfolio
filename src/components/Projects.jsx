import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Layers, 
  BarChart3, 
  Database, 
  Code2, 
  ArrowUpRight 
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Data Analytics', 'Data Science & Python', 'Web Development', 'Database & SQL'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Data Analytics': return <BarChart3 size={15} color="#06b6d4" />;
      case 'Data Science & Python': return <Database size={15} color="#f59e0b" />;
      case 'Web Development': return <Code2 size={15} color="#38bdf8" />;
      case 'Database & SQL': return <Database size={15} color="#10b981" />;
      default: return <Layers size={15} color="#a855f7" />;
    }
  };

  return (
    <section id="projects" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <FolderGit2 size={15} />
            <span>Portfolio Work</span>
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A curated showcase of Data Analytics dashboards, statistical investigations, and responsive web portals.
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.6rem',
          flexWrap: 'wrap',
          marginBottom: '3rem'
        }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '0.5rem 1.1rem',
                borderRadius: '9999px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: filter === cat ? '1px solid var(--accent-cyan)' : '1px solid rgba(255, 255, 255, 0.1)',
                background: filter === cat ? 'rgba(6, 182, 212, 0.18)' : 'rgba(255, 255, 255, 0.03)',
                color: filter === cat ? '#38bdf8' : 'var(--text-muted)',
                transition: 'all 0.2s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
          gap: '2rem'
        }} className="projects-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              <div>
                {/* Category & Badge */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                    {getCategoryIcon(project.category)}
                    <span>{project.category}</span>
                  </div>

                  {project.featured && (
                    <span className="tag tag-accent" style={{ fontSize: '0.72rem' }}>
                      Featured
                    </span>
                  )}
                </div>

                {/* Project Title */}
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.4,
                  marginBottom: '0.85rem'
                }}>
                  {project.title}
                </h3>

                {/* Description */}
                <p style={{
                  fontSize: '0.92rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.65,
                  marginBottom: '1.25rem'
                }}>
                  {project.description}
                </p>

                {/* Key stats or highlight badge */}
                {project.stats && (
                  <div style={{
                    padding: '0.45rem 0.75rem',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    color: '#94a3b8',
                    fontFamily: 'JetBrains Mono, monospace',
                    marginBottom: '1.25rem'
                  }}>
                    {project.stats}
                  </div>
                )}

                {/* Tech tags */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                  marginBottom: '1.75rem'
                }}>
                  {project.technologies.map((t, idx) => (
                    <span key={idx} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                paddingTop: '1.25rem'
              }}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{
                    flex: 1,
                    padding: '0.6rem 1rem',
                    fontSize: '0.85rem',
                    justifyContent: 'center'
                  }}
                >
                  <GithubIcon size={16} />
                  <span>GitHub Repository</span>
                </a>

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{
                      padding: '0.6rem 1rem',
                      fontSize: '0.85rem'
                    }}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={15} />
                  </a>
                ) : null}
              </div>

            </div>
          ))}
        </div>

        {/* GitHub profile banner */}
        <div style={{
          marginTop: '3.5rem',
          textAlign: 'center'
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            Looking for more repositories, lab exercises, and data models?
          </p>
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <GithubIcon size={18} />
            <span>Visit Full GitHub Profile</span>
            <ExternalLink size={15} />
          </a>
        </div>

      </div>

      <style>{`
        @media (max-width: 600px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
