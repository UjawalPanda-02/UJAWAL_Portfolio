import React, { useMemo, useState } from 'react';
import Icon from './Icons';

function TiltGroupCard({ group, index }) {
  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 9}deg`);
  };
  const onPointerLeave = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };
  return (
    <article className="toolkit-group-card tilt-surface" style={{ '--card-index': index }} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="toolkit-card-top"><span className="toolkit-card-index">0{index + 1}</span><span>{group.group}</span><Icon name="arrow" size={15} /></div>
      <div className="toolkit-card-items">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
      <div className="toolkit-card-orbit" aria-hidden="true"><i /><i /><i /></div>
    </article>
  );
}

export default function ToolkitExperience({ skills }) {
  const [active, setActive] = useState('All');
  const categories = useMemo(() => ['All', ...skills.map((group) => group.group)], [skills]);
  const visibleGroups = useMemo(() => active === 'All' ? skills : skills.filter((group) => group.group === active), [active, skills]);
  const nodes = useMemo(() => skills.flatMap((group) => group.items.map((item) => ({ item, group: group.group }))).slice(0, 16), [skills]);

  return (
    <section className="toolkit-section chapter chapter--aurora" id="chapter-toolkit" aria-labelledby="toolkit-title">
      <div className="toolkit-shell">
        <div className="toolkit-heading">
          <div><p className="eyebrow"><span className="eyebrow-dot" /> THE TOOLKIT / 03D</p><h2 id="toolkit-title">The tools behind <em>the ideas.</em></h2><p>Technologies I use to explore, design and build. Select a discipline to bring its toolkit into focus.</p></div>
          <div className="toolkit-orbit-stamp"><span>BUILD</span><b>✳</b><span>LEARN</span></div>
        </div>
        <div className="toolkit-console">
          <div className="toolkit-constellation" aria-label="Technology constellation">
            <div className="constellation-ring constellation-ring--one" /><div className="constellation-ring constellation-ring--two" /><div className="constellation-ring constellation-ring--three" />
            <div className="constellation-core"><Icon name="code" size={33}/><span>UP / STACK</span></div>
            {nodes.map((node, index) => <div className="constellation-node" key={`${node.group}-${node.item}`} style={{ '--node-angle': `${(index / Math.max(1, nodes.length)) * 360}deg`, '--node-counter-angle': `${-(index / Math.max(1, nodes.length)) * 360}deg` }} title={`${node.item} · ${node.group}`}><span>{node.item}</span></div>)}
            <span className="constellation-caption">INTERACTIVE TECH CONSTELLATION</span>
          </div>
          <div className="toolkit-browser">
            <div className="toolkit-browser-head"><span>DISCIPLINES</span><span>{String(visibleGroups.reduce((total, group) => total + group.items.length, 0)).padStart(2, '0')} TOOLS IN VIEW</span></div>
            <div className="toolkit-filters" role="group" aria-label="Filter toolkit by discipline">
              {categories.map((category) => <button type="button" key={category} className={active === category ? 'toolkit-filter is-active' : 'toolkit-filter'} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>)}
            </div>
            <div className="toolkit-groups" aria-live="polite">{visibleGroups.map((group, index) => <TiltGroupCard group={group} index={index} key={group.group} />)}</div>
            <p className="toolkit-footnote"><span className="toolkit-live-dot" /> Skills are shown as areas of use and exploration — not self-assigned proficiency scores.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
