import React, { useMemo, useState } from 'react';
import PageIntro from '../components/PageIntro';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/siteData';
import GitHubShowcase from '../components/GitHubShowcase';

const filters = ['All', 'AI / Security', 'Fintech', 'LegalTech', 'Full-stack'];

export default function Projects() {
  const [active, setActive] = useState('All');
  const visible = useMemo(() => active === 'All' ? projects : projects.filter((project) => project.category === active), [active]);
  return (
    <>
    <div className="page-shell chapter chapter--solar">
      <PageIntro eyebrow="PROJECTS & EXPERIMENTS" title={<>A collection of ideas <em>put into motion.</em></>} description="A mix of student ventures, prototypes and ongoing builds. Each project page explains the problem, my role and the approach — with status kept clear." />
      <section className="page-section projects-page-section">
        <div className="filter-row" aria-label="Filter projects">{filters.map((filter) => <button type="button" key={filter} onClick={() => setActive(filter)} className={active === filter ? 'filter-chip active' : 'filter-chip'} aria-pressed={active === filter}>{filter}</button>)}</div>
        <p className="results-count">SHOWING {visible.length.toString().padStart(2, '0')} PROJECT{visible.length === 1 ? '' : 'S'}</p>
        <div className="project-grid">{visible.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </section>
    </div>
    <GitHubShowcase />
    </>
  );
}
