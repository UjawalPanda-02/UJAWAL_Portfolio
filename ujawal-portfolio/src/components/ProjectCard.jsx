import React from 'react';
import { Link } from 'react-router';
import Icon from './Icons';

export default function ProjectCard({ project, index = 0 }) {
  const tilt = (event) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 10}deg`);
  };
  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };
  return (
    <article className={`project-card project-card--${project.accent} tilt-surface`} style={{ '--card-index': index, '--reveal-index': index % 8 }} onPointerMove={tilt} onPointerLeave={resetTilt}>
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-category">{project.category}</span>
      </div>
      <div className="project-art" aria-hidden="true">
        <div className="art-orbit art-orbit--one" /><div className="art-orbit art-orbit--two" />
        <div className="art-core"><span>{project.name.slice(0, 2).toUpperCase()}</span></div>
        <span className="art-node art-node--one" /><span className="art-node art-node--two" /><span className="art-node art-node--three" />
      </div>
      <div className="project-card-body">
        <div className="project-meta"><span>{project.status}</span><span>{project.year}</span></div>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className="project-card-bottom">
          <Link to={`/projects/${project.slug}`} className="text-link" data-magnetic>Explore case study <Icon name="arrow" size={16} /></Link>
          {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="icon-link" aria-label={`${project.name} GitHub repository`}><Icon name="github" size={18} /></a>}
        </div>
      </div>
    </article>
  );
}
