import React, { useState } from 'react';
import { BarChart3, GraduationCap, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

function ProjectCard({ project }) {
  return (
    <article
      className="clean-card project-card"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Preview Image */}
      <div
        style={{
          width: '100%',
          aspectRatio: '16 / 10',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-secondary)',
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          className="project-thumb"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.4s ease',
          }}
        />
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div>
          {/* Tech Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.85rem' }}>
            {project.tags.map((tag, i) => (
              <span key={i} className="tag">
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h4
            style={{
              fontSize: '1.12rem',
              fontWeight: 700,
              color: 'var(--text-main)',
              marginBottom: '0.5rem',
              lineHeight: 1.35,
            }}
          >
            {project.title}
          </h4>

          {/* Concise Description */}
          <p
            style={{
              fontSize: '0.88rem',
              color: 'var(--text-muted)',
              lineHeight: 1.6,
            }}
          >
            {project.description}
          </p>
        </div>

        {/* Clean Action Links */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              <GithubIcon size={15} />
              <span>View on GitHub</span>
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { dataProjects, academicProjects } = portfolioData;
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'data', label: 'Data Analysis' },
    { id: 'academic', label: 'Academic Projects' },
  ];

  const showData = activeTab === 'all' || activeTab === 'data';
  const showAcademic = activeTab === 'all' || activeTab === 'academic';

  return (
    <section id="projects">
      <div className="container">
        {/* Clean Centered Header */}
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <h2 className="section-title">
            Featured <span className="accent-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Explore my Data Analysis work and Academic Software Systems separately below.
          </p>
        </div>

        {/* Clean Filter Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.65rem',
            flexWrap: 'wrap',
            marginBottom: '3rem',
          }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.55rem 1.35rem',
                  borderRadius: '9999px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: isActive ? '1px solid var(--accent-light)' : '1px solid var(--border-subtle)',
                  background: isActive ? 'var(--accent-soft)' : 'var(--bg-pill)',
                  color: isActive ? 'var(--accent-light)' : 'var(--text-muted)',
                  transition: 'all 0.2s ease',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 1. Data Analysis Projects Section */}
        {showData && (
          <div style={{ marginBottom: showAcademic ? '4rem' : '0' }}>
            <div className="group-header">
              <div className="group-icon">
                <BarChart3 size={18} />
              </div>
              <h3 className="group-title">Data Analysis Projects</h3>
              <span className="tag">{dataProjects.length}</span>
            </div>

            <div className="projects-grid">
              {dataProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* 2. Academic Projects Section */}
        {showAcademic && (
          <div>
            <div className="group-header">
              <div className="group-icon">
                <GraduationCap size={18} />
              </div>
              <h3 className="group-title">Academic Projects</h3>
              <span className="tag">{academicProjects.length}</span>
            </div>

            {academicProjects.length > 0 ? (
              <div className="projects-grid">
                {academicProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div
                className="clean-card"
                style={{
                  padding: '2.5rem',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                }}
              >
                <p style={{ fontSize: '0.95rem', marginBottom: '0.35rem', color: 'var(--text-main)', fontWeight: 600 }}>
                  Academic Projects Ready to Add
                </p>
                <p style={{ fontSize: '0.88rem' }}>
                  Your selected university &amp; software development projects will appear right here.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .group-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-subtle);
        }
        .group-icon {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: var(--accent-soft);
          color: var(--accent-light);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .group-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-main);
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }
        .project-card:hover .project-thumb {
          transform: scale(1.04);
        }
        .project-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .project-link:hover {
          color: var(--accent-light);
        }
        @media (max-width: 992px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
