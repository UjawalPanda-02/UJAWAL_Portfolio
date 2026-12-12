import React from 'react';
import { Link } from 'react-router';
import PageIntro from '../components/PageIntro';
import CinematicTimeline from '../components/CinematicTimeline';
import { timelineEvents } from '../data/siteData';
import Icon from '../components/Icons';

export default function Experience() {
  return (
    <div className="page-shell page-shell--stealth">
      <PageIntro eyebrow="JOURNEY & RECOGNITION" title={<>The journey, <em>one milestone at a time.</em></>} description="Education, project recognition, competitions and leadership — revealed as you move through the timeline. Years are shown only where they are confirmed." />
      <CinematicTimeline items={timelineEvents} />
      <section className="about-cta journey-end-cta"><div><p className="eyebrow"><span className="eyebrow-dot"/> STILL BUILDING</p><h2>The next milestone starts <em>with the next project.</em></h2></div><Link to="/projects" className="button button--dark" data-magnetic>See projects <Icon name="arrow" size={16}/></Link></section>
    </div>
  );
}
