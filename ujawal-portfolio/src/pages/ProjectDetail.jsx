import React from 'react';
import { Link, useParams } from 'react-router';
import { projects } from '../data/siteData';
import Icon from '../components/Icons';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <div className="page-shell"><section className="not-found"><p className="eyebrow">PROJECT NOT FOUND</p><h1>This page isn’t in the build yet.</h1><Link to="/projects" className="button button--dark">Back to projects</Link></section></div>;
  return (
    <div className="page-shell project-detail-page chapter chapter--solar">
      <div className="breadcrumb"><Link to="/projects">Projects</Link><span>/</span><span>{project.name}</span></div>
      <nav className="case-study-nav" aria-label="Case study sections"><a href="#case-challenge">01 / Challenge</a><a href="#case-approach">02 / Approach</a><a href="#case-highlights">03 / Highlights</a><span>SCROLL TO EXPLORE ↓</span></nav>
      <section className={`project-detail-hero project-card--${project.accent}`}>
        <div><p className="eyebrow"><span className="eyebrow-dot"/>{project.category} · {project.status}</p><h1>{project.name}<em>.</em></h1><p className="project-detail-summary">{project.summary}</p><div className="project-detail-tags">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
        <div className="detail-art"><div className="art-orbit art-orbit--one"/><div className="art-orbit art-orbit--two"/><div className="art-core"><span>{project.name.slice(0, 2).toUpperCase()}</span></div><span className="art-node art-node--one"/><span className="art-node art-node--two"/></div>
      </section>
      <section className="detail-content-grid">
        <div className="detail-main">
          <div className="detail-section" id="case-challenge"><p className="eyebrow">01 / THE CHALLENGE</p><h2>What problem are we <em>looking at?</em></h2><p>{project.challenge}</p></div>
          <div className="detail-section" id="case-approach"><p className="eyebrow">02 / THE APPROACH</p><h2>Turning the problem into <em>a product direction.</em></h2><p>{project.approach}</p></div>
          <div className="detail-section" id="case-highlights"><p className="eyebrow">03 / HIGHLIGHTS</p><ul className="highlight-list">{project.highlights.map((item) => <li key={item}><Icon name="check" size={17}/>{item}</li>)}</ul></div>
        </div>
        <aside className="detail-sidebar"><div><span>MY ROLE</span><strong>{project.role}</strong></div><div><span>STATUS</span><strong>{project.status}</strong></div><div><span>CONTEXT</span><strong>{project.year}</strong></div><div><span>TOOLS / FOCUS</span><div className="sidebar-tags">{project.tools.map((tool) => <b key={tool}>{tool}</b>)}</div></div><div className="detail-links">{project.github ? <a href={project.github} target="_blank" rel="noreferrer" className="button button--dark" data-magnetic>View GitHub <Icon name="github" size={17}/></a> : <span className="repo-note">Repository link not added yet.</span>}{project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="text-link">Live demo <Icon name="external" size={16}/></a>}</div></aside>
      </section>
      <div className="detail-back"><Link to="/projects" className="text-link">← Back to all projects</Link><Link to="/contact" className="text-link">Discuss a project <Icon name="arrow" size={16}/></Link></div>
    </div>
  );
}
