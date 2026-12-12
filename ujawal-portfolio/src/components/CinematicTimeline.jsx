import React, { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icons';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export default function CinematicTimeline({ items }) {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)');
    const updateMedia = () => setIsMobile(media.matches);
    updateMedia();
    media.addEventListener?.('change', updateMedia);
    return () => media.removeEventListener?.('change', updateMedia);
  }, []);

  useEffect(() => {
    if (isMobile) return undefined;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const element = trackRef.current;
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const sticky = element.querySelector('.timeline-sticky');
        const stickyHeight = sticky?.getBoundingClientRect().height || window.innerHeight;
        const total = Math.max(1, element.offsetHeight - stickyHeight);
        const moved = clamp(-rect.top, 0, total);
        setProgress(clamp(moved / total));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [isMobile, items.length]);

  const revealStart = 0.34;
  const journeyProgress = clamp((progress - revealStart) / (1 - revealStart));
  const activeIndex = Math.min(items.length - 1, Math.floor(journeyProgress * items.length));
  const activeItem = items[activeIndex];
  const lineProgress = clamp((progress - 0.08) / 0.24);
  const visible = progress > revealStart;
  const counter = useMemo(() => `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`, [activeIndex, items.length]);

  if (isMobile) {
    return (
      <section className="timeline-mobile chapter chapter--stealth">
        <div className="timeline-mobile-head"><p className="eyebrow"><span className="eyebrow-dot" /> THE JOURNEY / IN SEQUENCE</p><h2>Milestones, <em>not just moments.</em></h2><p>Dates appear where they are available in the source information. Other milestones are marked as not dated.</p></div>
        <div className="timeline-mobile-list">{items.map((item, index) => <article className="timeline-mobile-item" key={item.id}><span className="timeline-mobile-node">{String(index + 1).padStart(2, '0')}</span><div><span className="timeline-event-date">{item.dateLabel}</span><span className="timeline-event-kind">{item.kindLabel}</span><h3>{item.title}</h3><p className="timeline-event-place">{item.place}</p><p>{item.detail}</p></div></article>)}</div>
      </section>
    );
  }

  return (
    <section className="cinematic-timeline chapter chapter--stealth" ref={trackRef} style={{ height: `${items.length * 82 + 175}vh` }} aria-label="Scroll-driven personal timeline">
      <div className="timeline-sticky">
        <div className="timeline-scene-top"><p className="eyebrow"><span className="eyebrow-dot" /> THE JOURNEY / A WORK IN PROGRESS</p><span className="timeline-chapter-number">CHAPTER 04 — STEALTH TITANIUM</span></div>
        <div className={`timeline-blank-prompt ${visible ? 'is-hidden' : ''}`}><span>SCROLL TO REVEAL</span><Icon name="arrow" size={16}/></div>
        <div className={`timeline-horizontal-track ${progress > 0.035 ? 'is-drawing' : ''}`} style={{ '--line-progress': lineProgress }}>
          <div className="timeline-line-base" /><div className="timeline-line-fill" />
          {items.map((item, index) => <span className={`timeline-track-node ${index <= activeIndex && visible ? 'is-active' : ''}`} key={item.id} style={{ left: `${items.length === 1 ? 50 : (index / (items.length - 1)) * 100}%` }} aria-hidden="true"><i /></span>)}
        </div>
        <div className={`timeline-active-card ${visible ? 'is-visible' : ''} ${activeIndex % 2 ? 'event-below' : 'event-above'}`} key={activeItem.id}>
          <div className="timeline-card-accent"><span>{activeItem.kindLabel}</span><span>{counter}</span></div>
          <span className="timeline-event-date">{activeItem.dateLabel}</span>
          <h2>{activeItem.title}</h2>
          <p className="timeline-event-place">{activeItem.place}</p>
          <p className="timeline-event-detail">{activeItem.detail}</p>
          <span className="timeline-card-bottom"><i /> KEEP SCROLLING TO CONTINUE</span>
        </div>
        <div className="timeline-scene-bottom"><span>EDUCATION <i>·</i> RECOGNITION <i>·</i> LEADERSHIP</span><span>{counter}</span></div>
        <div className="timeline-scroll-progress" style={{ transform: `scaleX(${journeyProgress})` }} />
        <ol className="timeline-accessible-list">{items.map((item) => <li key={item.id}>{item.dateLabel}. {item.title}. {item.place}. {item.detail}</li>)}</ol>
      </div>
    </section>
  );
}
