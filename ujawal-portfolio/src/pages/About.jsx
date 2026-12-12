import React from 'react';
import { Link } from 'react-router';
import PageIntro from '../components/PageIntro';
import { profile, skills } from '../data/siteData';
import Icon from '../components/Icons';

export default function About() {
  return (
    <div className="page-shell chapter chapter--aurora">
      <PageIntro eyebrow="ABOUT ME" title={<>A builder’s mindset, <em>a learning-first approach.</em></>} description="I’m Ujawal — a curious builder exploring AI/ML, software engineering and products that solve practical problems." />
      <section className="about-layout">
        <div className="about-photo-card"><img src="/images/profile-placeholder.svg" alt="Portrait placeholder — add your own photograph"/><div className="photo-card-caption"><span>UJAWAL PANDA</span><small>AI/ML · SOFTWARE · PRODUCT</small></div></div>
        <div className="about-story">
          <p className="eyebrow"><span className="eyebrow-dot" />THE SHORT VERSION</p>
          <h2>I like working where <em>technology meets real problems.</em></h2>
          <p>I’m interested in AI/ML, software engineering and the process of turning a clearly understood problem into a useful product. Alongside learning new technologies, I’ve explored student ventures, ideathons, hackathons and campus initiatives.</p>
          <p>My approach is to understand the user and the problem first, then bring together the right mix of engineering, design and teamwork. I’m especially interested in AI/ML, backend engineering, distributed systems and fintech architecture.</p>
          <div className="about-facts about-facts--interests"><div><span>FOCUS</span><strong>AI / ML & software engineering</strong></div><div><span>INTERESTS</span><strong>Backend · Distributed systems</strong></div><div><span>APPROACH</span><strong>Learn by building</strong></div><div><span>BASED IN</span><strong>{profile.location}</strong></div></div>
          <a href={profile.resume} download className="text-link">Download my resume <Icon name="download" size={16}/></a>
        </div>
      </section>
      <section className="page-section skills-page-section">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-dot"/>MY TOOLKIT</p><h2>Skills & technologies</h2></div></div>
        <div className="skills-page-grid">{skills.map((group) => <div className="skills-page-card" key={group.group}><span>{group.group}</span><div>{group.items.map((skill) => <b key={skill}>{skill}</b>)}</div></div>)}</div>
      </section>
      <section className="about-cta"><div><p className="eyebrow"><span className="eyebrow-dot"/>NEXT UP</p><h2>Take a look at what I’m <em>working on.</em></h2></div><Link to="/projects" className="button button--dark">Explore projects <Icon name="arrow" size={16}/></Link></section>
    </div>
  );
}
