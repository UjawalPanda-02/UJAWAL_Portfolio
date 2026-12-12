import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { profile, projects, skills } from '../data/siteData';
import Icon from '../components/Icons';
import SectionHeading from '../components/SectionHeading';
import SocialLinks from '../components/SocialLinks';
import GitHubShowcase from '../components/GitHubShowcase';
import ToolkitExperience from '../components/ToolkitExperience';

const heroSlides = [
  {
    role: 'AI/ML STUDENT · PRODUCT BUILDER',
    before: 'Building ideas into', accent: 'intelligent', after: 'products.',
    description: 'I explore AI, software engineering and product thinking to solve real-world problems — one thoughtful build at a time.',
  },
  {
    role: 'CSE (AI/ML) · SOFTWARE DEVELOPER',
    before: 'Turning complex problems into', accent: 'useful', after: 'solutions.',
    description: 'I enjoy connecting engineering fundamentals with practical interfaces and thoughtful product decisions.',
  },
  {
    role: 'PROJECT LEAD · PROBLEM SOLVER',
    before: 'From product thinking to', accent: 'working', after: 'prototypes.',
    description: 'I bring people, ideas and technology together to explore solutions to real-world challenges.',
  },
  {
    role: 'HACKATHON BUILDER · PRODUCT THINKER',
    before: 'Engineering with curiosity.', accent: 'Building', after: 'with purpose.',
    description: 'I learn by experimenting, collaborating and turning a clear problem statement into a considered build.',
  },
];

function HeroGraphic() {
  return (
    <div className="hero-visual" data-parallax="0.12" role="img" aria-label="Abstract orbital AI network illustration">
      <div className="visual-grid" />
      <div className="visual-orbit visual-orbit--a" /><div className="visual-orbit visual-orbit--b" />
      <div className="visual-globe"><div className="globe-latitudes" /><div className="globe-longitudes" /><div className="globe-core">AI<span>×</span>BUILD</div></div>
      <div className="orbiting-label orbiting-label--thinking"><span>PROJECT THINKING</span></div>
      <div className="orbiting-label orbiting-label--impact"><span>{'{ idea → impact }'}</span></div>
      <div className="visual-caption"><span>01 / SYSTEMS & IDEAS</span><span>CURIOUS BY DEFAULT</span></div>
    </div>
  );
}

function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [seconds, setSeconds] = useState(5);
  const [paused, setPaused] = useState(false);
  const secondsRef = useRef(5);
  const slide = heroSlides[slideIndex];

  useEffect(() => {
    if (paused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      secondsRef.current -= 1;
      if (secondsRef.current <= 0) {
        secondsRef.current = 5;
        setSlideIndex((current) => (current + 1) % heroSlides.length);
      }
      setSeconds(secondsRef.current);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section className="hero-section chapter chapter--midnight" id="chapter-midnight" data-chapter="midnight">
      <div className="hero-inner">
        <div className="hero-copy" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
          <div className="hero-identity-row">
            <p className="hero-kicker"><span className="status-pulse" /> <span key={slide.role} className="hero-role-text">{slide.role}</span></p>
            <span className="hero-cycle-timer" aria-label={`Next introduction in ${seconds} seconds`}><i style={{ '--timer-progress': `${((5 - seconds) / 5) * 100}%` }} />{String(seconds).padStart(2, '0')}s <span>/ 05</span></span>
          </div>
          <h1 key={slideIndex} className="hero-rotating-headline"><span>{slide.before} </span><em>{slide.accent}</em><span> {slide.after}</span></h1>
          <p className="hero-description" key={`desc-${slideIndex}`}>{slide.description}</p>
          <div className="hero-actions"><Link to="/projects" className="button button--lime" data-magnetic>Explore projects <Icon name="arrow" size={17} /></Link><a href={profile.resume} download className="button button--outline-light" data-magnetic>Download resume <Icon name="download" size={16} /></a></div>
          <div className="hero-social-row"><span>FIND ME ELSEWHERE</span><SocialLinks compact /></div>
        </div>
        <div className="hero-side">
          <div className="portrait-frame tilt-surface" data-portrait-frame><img src="/images/profile-placeholder.svg" alt="Portrait placeholder — replace with Ujawal's own photo" /><div className="portrait-label"><span className="label-dot" /> PORTRAIT SLOT <small>replace with your photo</small></div></div>
          <HeroGraphic />
        </div>
      </div>
      <div className="hero-bottomline"><span>SCROLL TO EXPLORE</span><span className="scroll-mark">↓</span><span>HYDERABAD, INDIA</span></div>
    </section>
  );
}

function AboutSpotlight() {
  return (
    <section className="content-section intro-section intro-section--aurora chapter chapter--aurora" id="chapter-aurora" data-chapter="aurora">
      <div className="intro-label"><p className="eyebrow"><span className="eyebrow-dot" /> A LITTLE ABOUT ME</p><span className="mono muted">01 — 04 / AURORA</span></div>
      <div className="intro-feature-grid">
        <div className="intro-portrait-wrap tilt-surface" onPointerMove={(event) => {
          if (event.pointerType !== 'mouse') return;
          const rect = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`);
          event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 10}deg`);
        }} onPointerLeave={(event) => { event.currentTarget.style.setProperty('--tilt-x', '0deg'); event.currentTarget.style.setProperty('--tilt-y', '0deg'); }}>
          <div className="intro-portrait-aura" /><img src="/images/profile-placeholder.svg" alt="Large portrait placeholder — add your own photograph" />
          <div className="intro-portrait-caption"><span>UJAWAL PANDA</span><small>AI/ML · SOFTWARE · PRODUCT</small></div>
          <span className="intro-photo-corner intro-photo-corner--tl" /><span className="intro-photo-corner intro-photo-corner--br" />
        </div>
        <div className="intro-content">
          <p className="eyebrow"><span className="eyebrow-dot" /> CURIOUS BY DEFAULT</p>
          <h2>Curiosity is the starting point. <em>Building is how I learn.</em></h2>
          <p>I’m a Computer Science student focused on AI/ML. I enjoy moving between technical exploration and product thinking — understanding a problem, shaping an approach, and working with people to build something useful.</p>
          <p>My current interests include AI/ML, backend engineering, distributed systems and fintech architecture. I like learning by making, testing assumptions and improving the details.</p>
          <Link to="/about" className="text-link" data-magnetic>More about me <Icon name="arrow" size={16}/></Link>
        </div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const featured = projects.filter((project) => project.homeFeatured);
  return (
    <div className="project-story-layout">
      <aside className="project-story-aside">
        <p className="eyebrow"><span className="eyebrow-dot" /> SCROLL THROUGH THE WORK</p>
        <h3>From a rough idea to <em>something real.</em></h3>
        <p>Each build starts with a problem worth understanding. Explore the thinking, product direction and technology behind selected work.</p>
        <Link to="/projects" className="button button--dark" data-magnetic>All projects <Icon name="arrow" size={16} /></Link>
        <span className="story-scroll-hint"><i /> KEEP SCROLLING TO EXPLORE</span>
      </aside>
      <div className="project-story-list">
        {featured.map((project, index) => (
          <article className={`spotlight-card spotlight-card--${project.accent} reveal`} key={project.slug} style={{ '--stack-index': index, '--stack-top': `${105 + index * 18}px`, '--reveal-index': index, '--reveal-delay': `${index * 80}ms`, zIndex: 10 + index }}>
            <div className="spotlight-copy">
              <span className="spotlight-index">SELECTED BUILD / 0{index + 1}</span>
              <span className="spotlight-category">{project.category} <i /> {project.status}</span>
              <h3>{project.name}<em>.</em></h3>
              <p>{project.summary}</p>
              <div className="spotlight-tags">{project.tools.slice(0, 3).map((tool) => <span key={tool}>{tool}</span>)}</div>
              <Link to={`/projects/${project.slug}`} className="spotlight-link">Explore project <Icon name="arrow" size={16} /></Link>
            </div>
            <div className="spotlight-art" aria-hidden="true"><div className="spotlight-halo" /><div className="spotlight-ring spotlight-ring--one" /><div className="spotlight-ring spotlight-ring--two" /><div className="spotlight-object"><span>{project.name.slice(0, 2).toUpperCase()}</span></div><span className="spotlight-node spotlight-node--one" /><span className="spotlight-node spotlight-node--two" /><span className="spotlight-coordinate">0{index + 1} / 03</span></div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSpotlight />
      <section className="content-section projects-section product-story-section chapter chapter--solar" id="chapter-solar" data-chapter="solar">
        <SectionHeading eyebrow="SOLAR AMBER / SELECTED WORK" title={<>Ideas, experiments <em>& builds.</em></>} link="View all projects" to="/projects" />
        <FeaturedProjects />
      </section>
      <div className="chapter chapter--aurora" data-chapter="aurora"><GitHubShowcase /></div>
      <ToolkitExperience skills={skills} />
      <section className="contact-banner chapter chapter--stealth" id="chapter-stealth" data-chapter="stealth">
        <div><p className="eyebrow"><span className="eyebrow-dot" /> THE JOURNEY CONTINUES</p><h2>Every milestone starts <em>with a first step.</em></h2><p>Explore the education, achievements and professional recognition that shape my journey.</p><Link to="/experience" className="text-link" data-magnetic>Open the cinematic timeline <Icon name="arrow" size={16}/></Link></div>
        <Link to="/contact" className="button button--dark" data-magnetic>Get in touch <Icon name="arrow" size={17}/></Link>
      </section>
    </>
  );
}
